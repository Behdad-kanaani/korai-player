package com.korai.player

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.util.Log
import java.io.File
import androidx.media3.common.AudioAttributes
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.MediaMetadata
import androidx.media3.common.PlaybackException
import androidx.media3.common.PlaybackParameters
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.session.MediaSession
import androidx.media3.session.MediaSessionService
import org.json.JSONArray
import org.json.JSONObject

/** Owns playback while KORAI's activity is backgrounded or the screen is locked. */
class KoraiPlaybackService : MediaSessionService() {

    companion object {
        const val ACTION_PROMOTE = "com.korai.player.action.PROMOTE"
        const val ACTION_STOP = "com.korai.player.action.STOP"
        const val ACTION_PLAY = "com.korai.player.action.PLAY"
        const val ACTION_PAUSE = "com.korai.player.action.PAUSE"
        const val ACTION_NEXT = "com.korai.player.action.NEXT"
        const val ACTION_PREVIOUS = "com.korai.player.action.PREVIOUS"
        const val ACTION_SEEK = "com.korai.player.action.SEEK"
        const val EXTRA_POSITION_MS = "korai.playback.position"
        private const val EXTRA_INTERNAL_TOKEN = "korai.internal.command.token"
        private const val HANDOFF_FILE_NAME = "korai-playback-handoff.json"
        private const val MAX_HANDOFF_BYTES = 10L * 1024L * 1024L
        private const val PREFS = "korai.native.playback"
        private const val SAVE_INTERVAL_MS = 850L

        // The JavaScript bridge invokes this from WebView's dedicated JS thread.
        // Read the service's main-thread snapshots from SharedPreferences instead
        // of touching ExoPlayer across threads. Snapshots are refreshed every 850 ms.
        fun snapshot(context: Context): JSONObject {
            val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            return JSONObject()
                .put("active", prefs.getBoolean("active", false))
                .put("trackId", prefs.getLong("trackId", -1L))
                .put("queueIndex", prefs.getInt("queueIndex", 0))
                .put("position", prefs.getLong("position", 0L))
                .put("duration", prefs.getLong("duration", 0L))
                .put("isPlaying", prefs.getBoolean("isPlaying", false))
                .put("queueIds", try { JSONArray(prefs.getString("queueIds", "[]") ?: "[]") } catch (_: Exception) { JSONArray() })
        }

        fun clearSnapshot(context: Context) {
            context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putBoolean("active", false)
                .putLong("trackId", -1L)
                .putInt("queueIndex", 0)
                .putLong("position", 0L)
                .putLong("duration", 0L)
                .putBoolean("isPlaying", false)
                .putString("queueIds", "[]")
                .apply()
        }

        fun startPromotion(context: Context, payload: String) {
            // Remove stale process snapshots before attempting an asynchronous
            // foreground-service start. If Android rejects the start, the WebView
            // can reliably fall back to its still-loaded audio element.
            clearSnapshot(context)
            require(payload.toByteArray(Charsets.UTF_8).size <= MAX_HANDOFF_BYTES) {
                "The playback queue is too large to hand off to Android."
            }
            val handoffFile = File(context.cacheDir, HANDOFF_FILE_NAME)
            val temporaryFile = File(context.cacheDir, "$HANDOFF_FILE_NAME.tmp")
            temporaryFile.writeText(payload, Charsets.UTF_8)
            if (!temporaryFile.renameTo(handoffFile)) {
                temporaryFile.copyTo(handoffFile, overwrite = true)
                temporaryFile.delete()
            }
            val token = (context.applicationContext as? KoraiApplication)?.serviceCommandToken
                ?: throw IllegalStateException("KORAI application context is unavailable.")
            val intent = Intent(context, KoraiPlaybackService::class.java)
                .setAction(ACTION_PROMOTE)
                .putExtra(EXTRA_INTERNAL_TOKEN, token)
            androidx.core.content.ContextCompat.startForegroundService(context, intent)
        }

        fun command(context: Context, action: String, positionMs: Long? = null) {
            val token = (context.applicationContext as? KoraiApplication)?.serviceCommandToken
                ?: throw IllegalStateException("KORAI application context is unavailable.")
            val intent = Intent(context, KoraiPlaybackService::class.java)
                .setAction(action)
                .putExtra(EXTRA_INTERNAL_TOKEN, token)
            if (positionMs != null) intent.putExtra(EXTRA_POSITION_MS, positionMs)
            context.startService(intent)
        }
    }

    private lateinit var player: ExoPlayer
    private lateinit var mediaSession: MediaSession
    private val handler = Handler(Looper.getMainLooper())
    private val saveTask = object : Runnable {
        override fun run() {
            persistSnapshot()
            if (player.currentMediaItem != null) handler.postDelayed(this, SAVE_INTERVAL_MS)
        }
    }

    override fun onCreate() {
        super.onCreate()
        player = ExoPlayer.Builder(this).build().apply {
            val attributes = AudioAttributes.Builder()
                .setUsage(C.USAGE_MEDIA)
                .setContentType(C.AUDIO_CONTENT_TYPE_MUSIC)
                .build()
            setAudioAttributes(attributes, true)
            setWakeMode(C.WAKE_MODE_LOCAL)
            repeatMode = Player.REPEAT_MODE_OFF
            addListener(object : Player.Listener {
                override fun onIsPlayingChanged(isPlaying: Boolean) {
                    persistSnapshot()
                }

                override fun onMediaItemTransition(mediaItem: MediaItem?, reason: Int) {
                    persistSnapshot()
                }

                override fun onTimelineChanged(timeline: androidx.media3.common.Timeline, reason: Int) {
                    // Queue membership/order is relatively static; persist its IDs only
                    // when the timeline changes, not on every periodic position update.
                    persistSnapshot(includeQueueIds = true)
                }

                override fun onPlaybackStateChanged(playbackState: Int) {
                    persistSnapshot()
                }

                override fun onPlayerError(error: PlaybackException) {
                    Log.e("KORAI-Media", "Background playback failed", error)
                    persistSnapshot()
                }
            })
        }
        mediaSession = MediaSession.Builder(this, player).build()
    }

    override fun onGetSession(controllerInfo: MediaSession.ControllerInfo): MediaSession = mediaSession

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val action = intent?.action
        val internalActions = setOf(ACTION_PROMOTE, ACTION_STOP, ACTION_PLAY, ACTION_PAUSE, ACTION_NEXT, ACTION_PREVIOUS, ACTION_SEEK)
        if (action != null && action in internalActions) {
            val expectedToken = (application as? KoraiApplication)?.serviceCommandToken
            if (expectedToken.isNullOrBlank() || intent?.getStringExtra(EXTRA_INTERNAL_TOKEN) != expectedToken) {
                Log.w("KORAI-Media", "Ignored an unauthenticated internal playback command.")
                // If an outside app explicitly starts this exported media service
                // without the private token, shut down only an otherwise-idle
                // instance so Android does not report a foreground-start timeout.
                if (player.currentMediaItem == null) {
                    stopForeground(STOP_FOREGROUND_REMOVE)
                    stopSelfResult(startId)
                }
                return super.onStartCommand(intent, flags, startId)
            }
        }

        when (action) {
            ACTION_PROMOTE -> {
                val payload = consumeHandoffPayload()
                if (payload.isBlank() || !promote(payload)) {
                    // A foreground-service launch must either become a real media
                    // session or stop immediately. Clear any stale pre-start snapshot.
                    clearSnapshot(applicationContext)
                    stopForeground(STOP_FOREGROUND_REMOVE)
                    stopSelfResult(startId)
                }
            }
            ACTION_STOP -> stopNativePlayback()
            ACTION_PLAY -> player.play()
            ACTION_PAUSE -> player.pause()
            ACTION_NEXT -> if (player.hasNextMediaItem()) player.seekToNextMediaItem()
            ACTION_PREVIOUS -> if (player.hasPreviousMediaItem()) player.seekToPreviousMediaItem()
            ACTION_SEEK -> player.seekTo(intent?.getLongExtra(EXTRA_POSITION_MS, 0L)?.coerceAtLeast(0L) ?: 0L)
        }
        return super.onStartCommand(intent, flags, startId)
    }

    private fun consumeHandoffPayload(): String {
        val handoffFile = File(cacheDir, HANDOFF_FILE_NAME)
        return try {
            if (!handoffFile.isFile || handoffFile.length() <= 0L || handoffFile.length() > MAX_HANDOFF_BYTES) return ""
            handoffFile.readText(Charsets.UTF_8)
        } catch (exception: Exception) {
            Log.e("KORAI-Media", "Could not read the private playback handoff file", exception)
            ""
        } finally {
            handoffFile.delete()
        }
    }

    private fun promote(payload: String): Boolean {
        return try {
            val koraiApplication = application as? KoraiApplication ?: return false
            if (!koraiApplication.isReady()) return false
            val expectedPort = koraiApplication.apiServer.apiPort
            if (expectedPort !in 1..65535) return false

            val data = JSONObject(payload)
            val queue = data.optJSONArray("queue") ?: JSONArray()
            if (queue.length() == 0 || queue.length() > 5000) return false

            val mediaItems = ArrayList<MediaItem>(queue.length())
            for (index in 0 until queue.length()) {
                val item = queue.optJSONObject(index) ?: return false
                val url = Uri.parse(item.optString("url"))
                if (url.scheme != "http" || url.host != "127.0.0.1" || url.port != expectedPort ||
                    !url.path.orEmpty().matches(Regex("/api/tracks/\\d+/stream")) ||
                    url.getQueryParameter("token") != koraiApplication.apiServer.apiToken) return false
                val metadata = MediaMetadata.Builder()
                    .setTitle(item.optString("title", "Unknown track"))
                    .setArtist(item.optString("artist", "Unknown Artist"))
                    .setAlbumTitle(item.optString("album", "KORAI Library"))
                val art = item.optString("artwork")
                if (art.isNotBlank()) {
                    val artworkUri = Uri.parse(art)
                    if (artworkUri.scheme != "http" || artworkUri.host != "127.0.0.1" ||
                        artworkUri.port != expectedPort ||
                        !artworkUri.path.orEmpty().matches(Regex("/api/tracks/\\d+/cover")) ||
                        artworkUri.getQueryParameter("token") != koraiApplication.apiServer.apiToken) return false
                    metadata.setArtworkUri(artworkUri)
                }
                mediaItems.add(
                    MediaItem.Builder()
                        .setMediaId(item.optString("id", index.toString()))
                        .setUri(url)
                        .setMediaMetadata(metadata.build())
                        .build()
                )
            }
            if (mediaItems.isEmpty()) return false

            val selectedIndex = data.optInt("queueIndex", 0).coerceIn(0, mediaItems.lastIndex)
            val positionMs = (data.optDouble("position", 0.0) * 1000.0).toLong().coerceAtLeast(0L)
            player.shuffleModeEnabled = data.optBoolean("shuffle", false)
            player.repeatMode = when (data.optString("repeatMode", "off")) {
                "one" -> Player.REPEAT_MODE_ONE
                "all" -> Player.REPEAT_MODE_ALL
                else -> Player.REPEAT_MODE_OFF
            }
            val speed = data.optDouble("playbackSpeed", 1.0).toFloat().coerceIn(0.5f, 2.0f)
            player.setPlaybackParameters(PlaybackParameters(speed, 1.0f))
            player.volume = data.optDouble("volume", 1.0).toFloat().coerceIn(0f, 1f)
            player.setMediaItems(mediaItems, selectedIndex, positionMs)
            player.prepare()
            player.playWhenReady = data.optBoolean("isPlaying", true)
            handler.removeCallbacks(saveTask)
            handler.post(saveTask)
            persistSnapshot(includeQueueIds = true)
            true
        } catch (exception: Exception) {
            Log.e("KORAI-Media", "Could not promote the active WebView track to Media3", exception)
            false
        }
    }

    private fun currentSnapshot(includeQueueIds: Boolean = false): JSONObject {
        val mediaId = player.currentMediaItem?.mediaId?.toLongOrNull() ?: -1L
        val snapshot = JSONObject()
            .put("active", player.currentMediaItem != null)
            .put("trackId", mediaId)
            .put("queueIndex", player.currentMediaItemIndex.coerceAtLeast(0))
            .put("position", player.currentPosition.coerceAtLeast(0L))
            .put("duration", player.duration.takeIf { it > 0L } ?: 0L)
            // `playWhenReady` remains true while the decoder is preparing/buffering;
            // using `isPlaying` here would report a false pause during startup.
            .put("isPlaying", player.playWhenReady && player.playbackState != Player.STATE_ENDED)
        if (includeQueueIds) {
            snapshot.put("queueIds", JSONArray().apply {
                for (index in 0 until player.mediaItemCount) put(player.getMediaItemAt(index).mediaId)
            })
        }
        return snapshot
    }

    private fun persistSnapshot(includeQueueIds: Boolean = false) {
        if (!::player.isInitialized) return
        val snapshot = currentSnapshot(includeQueueIds)
        val editor = getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putBoolean("active", snapshot.optBoolean("active"))
            .putLong("trackId", snapshot.optLong("trackId", -1L))
            .putInt("queueIndex", snapshot.optInt("queueIndex", 0))
            .putLong("position", snapshot.optLong("position", 0L))
            .putLong("duration", snapshot.optLong("duration", 0L))
            .putBoolean("isPlaying", snapshot.optBoolean("isPlaying"))
        if (includeQueueIds) {
            editor.putString("queueIds", snapshot.optJSONArray("queueIds")?.toString() ?: "[]")
        }
        editor.apply()
    }

    private fun stopNativePlayback() {
        handler.removeCallbacks(saveTask)
        if (::player.isInitialized) {
            player.pause()
            player.clearMediaItems()
        }
        getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putBoolean("active", false)
            .putLong("trackId", -1L)
            .putLong("position", 0L)
            .putBoolean("isPlaying", false)
            .putString("queueIds", "[]")
            .apply()
        stopForeground(STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    override fun onTaskRemoved(rootIntent: Intent?) {
        // Buffering is not a pause. Keep the foreground media session alive while
        // playWhenReady is true; clear its persisted snapshot only for a real stop.
        if (!player.playWhenReady || player.playbackState == Player.STATE_ENDED || player.currentMediaItem == null) {
            stopNativePlayback()
        } else {
            persistSnapshot()
        }
        super.onTaskRemoved(rootIntent)
    }

    override fun onDestroy() {
        handler.removeCallbacks(saveTask)
        persistSnapshot()
        if (::mediaSession.isInitialized) mediaSession.release()
        if (::player.isInitialized) player.release()
        super.onDestroy()
    }
}
