package com.korai.player

import android.content.ContentValues
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import android.media.MediaMetadataRetriever
import android.net.Uri
import android.provider.OpenableColumns
import android.webkit.MimeTypeMap
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.util.Locale

/**
 * Android-owned, local-first library store.
 *
 * Media is referenced through persistable Storage Access Framework URIs. KORAI
 * never needs broad filesystem access and does not copy an entire music library
 * into private storage. Only extracted artwork and the SQLite index are stored
 * inside the app's private directory.
 */
class AndroidLibraryStore(private val appContext: Context) :
    SQLiteOpenHelper(appContext, DATABASE_NAME, null, DATABASE_VERSION) {

    companion object {
        private const val DATABASE_NAME = "korai-library.db"
        private const val DATABASE_VERSION = 2
        private const val TABLE_TRACKS = "tracks"
        private const val TABLE_PLAYLISTS = "playlists"
        private const val TABLE_PLAYLIST_TRACKS = "playlist_tracks"
        private const val TABLE_SETTINGS = "settings"

        private val AUDIO_EXTENSIONS = setOf("mp3", "wav", "flac", "ogg", "m4a", "aac", "opus")
    }

    override fun onConfigure(db: SQLiteDatabase) {
        super.onConfigure(db)
        db.setForeignKeyConstraintsEnabled(true)
    }

    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL(
            """CREATE TABLE tracks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                uri TEXT NOT NULL UNIQUE,
                title TEXT NOT NULL,
                artist TEXT NOT NULL DEFAULT '',
                album TEXT NOT NULL DEFAULT '',
                album_artist TEXT NOT NULL DEFAULT '',
                genre TEXT NOT NULL DEFAULT '',
                composer TEXT NOT NULL DEFAULT '',
                lyrics TEXT,
                year INTEGER,
                track_number INTEGER,
                duration REAL NOT NULL DEFAULT 0,
                file_size INTEGER NOT NULL DEFAULT 0,
                bitrate INTEGER NOT NULL DEFAULT 0,
                mime_type TEXT NOT NULL DEFAULT 'audio/*',
                cover_path TEXT,
                is_liked INTEGER NOT NULL DEFAULT 0,
                play_count INTEGER NOT NULL DEFAULT 0,
                created_at INTEGER NOT NULL,
                updated_at INTEGER NOT NULL
            )""".trimIndent()
        )
        db.execSQL("CREATE INDEX idx_tracks_title ON tracks(title COLLATE NOCASE)")
        db.execSQL("CREATE INDEX idx_tracks_artist ON tracks(artist COLLATE NOCASE)")
        db.execSQL(
            """CREATE TABLE playlists (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                created_at INTEGER NOT NULL
            )""".trimIndent()
        )
        db.execSQL(
            """CREATE TABLE playlist_tracks (
                playlist_id INTEGER NOT NULL,
                track_id INTEGER NOT NULL,
                position INTEGER NOT NULL DEFAULT 0,
                PRIMARY KEY (playlist_id, track_id),
                FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
                FOREIGN KEY (track_id) REFERENCES tracks(id) ON DELETE CASCADE
            )""".trimIndent()
        )
        db.execSQL("CREATE TABLE settings (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL)")
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        // Schema migrations are intentionally explicit. Never drop user music metadata.
        if (oldVersion < 2) {
            db.execSQL("ALTER TABLE tracks ADD COLUMN bitrate INTEGER NOT NULL DEFAULT 0")
        }
    }

    fun importUri(uriString: String): JSONObject {
        val uri = Uri.parse(uriString)
        require(uri.scheme == "content" || uri.scheme == "file") { "Unsupported media URI." }
        val resolver = appContext.contentResolver
        val displayName = queryDisplayName(uri) ?: uri.lastPathSegment?.substringAfterLast('/') ?: "Unknown track"
        val extension = displayName.substringAfterLast('.', "").lowercase(Locale.ROOT)
        val resolverMimeType = resolver.getType(uri)
        require(extension in AUDIO_EXTENSIONS || resolverMimeType?.startsWith("audio/") == true) {
            "This file does not appear to be a supported audio file."
        }

        val readable = resolver.openAssetFileDescriptor(uri, "r")
        val fileSize = readable?.use { descriptor -> descriptor.length.takeIf { it > 0 } } ?: 0L

        val retriever = MediaMetadataRetriever()
        val metadata = try {
            retriever.setDataSource(appContext, uri)
            Metadata(
                title = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_TITLE)?.trim().orEmpty(),
                artist = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_ARTIST)?.trim().orEmpty(),
                album = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_ALBUM)?.trim().orEmpty(),
                albumArtist = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_ALBUMARTIST)?.trim().orEmpty(),
                genre = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_GENRE)?.trim().orEmpty(),
                composer = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_COMPOSER)?.trim().orEmpty(),
                year = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_YEAR)?.take(4)?.toIntOrNull(),
                trackNumber = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_CD_TRACK_NUMBER)
                    ?.substringBefore('/')?.toIntOrNull(),
                durationSeconds = (retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)?.toLongOrNull() ?: 0L) / 1000.0,
                bitrate = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_BITRATE)?.toIntOrNull() ?: 0,
                artwork = retriever.embeddedPicture
            )
        } catch (_: Exception) {
            Metadata()
        } finally {
            try { retriever.release() } catch (_: Exception) { }
        }

        val safeTitle = metadata.title.ifBlank { displayName.substringBeforeLast('.', displayName) }
        val now = System.currentTimeMillis()
        val contentValues = ContentValues().apply {
            put("uri", uri.toString())
            put("title", safeTitle.ifBlank { "Unknown track" })
            put("artist", metadata.artist)
            put("album", metadata.album)
            put("album_artist", metadata.albumArtist)
            put("genre", metadata.genre)
            put("composer", metadata.composer)
            put("year", metadata.year)
            put("track_number", metadata.trackNumber)
            put("duration", metadata.durationSeconds)
            put("file_size", fileSize)
            put("bitrate", metadata.bitrate.coerceAtLeast(0))
            put(
                "mime_type",
                resolveAudioMimeType(resolverMimeType, null, displayName)
                    ?: resolverMimeType
                    ?: mimeFromExtension(extension)
            )
            put("updated_at", now)
            put("created_at", now)
        }

        val db = writableDatabase
        val existing = db.rawQuery("SELECT id, created_at FROM tracks WHERE uri = ? LIMIT 1", arrayOf(uri.toString())).use { cursor ->
            if (cursor.moveToFirst()) Pair(cursor.getLong(0), cursor.getLong(1)) else null
        }
        val isNew = existing == null
        val id = if (existing != null) {
            contentValues.remove("created_at")
            db.update(TABLE_TRACKS, contentValues, "id = ?", arrayOf(existing.first.toString()))
            existing.first
        } else {
            db.insertOrThrow(TABLE_TRACKS, null, contentValues)
        }

        metadata.artwork?.let { art -> saveArtwork(id, art) }
        return JSONObject()
            .put("id", id)
            .put("uri", uri.toString())
            .put("title", safeTitle)
            .put("isNew", isNew)
    }

    private fun saveArtwork(trackId: Long, bytes: ByteArray) {
        if (bytes.isEmpty() || bytes.size > 12 * 1024 * 1024) return
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeByteArray(bytes, 0, bytes.size, bounds)
        if (bounds.outWidth <= 0 || bounds.outHeight <= 0) return

        var sampleSize = 1
        while (bounds.outWidth / sampleSize > 1200 || bounds.outHeight / sampleSize > 1200) sampleSize *= 2
        val bitmap = BitmapFactory.decodeByteArray(
            bytes,
            0,
            bytes.size,
            BitmapFactory.Options().apply { inSampleSize = sampleSize }
        ) ?: return

        val directory = File(appContext.filesDir, "korai/covers")
        if (!directory.exists() && !directory.mkdirs()) {
            bitmap.recycle()
            return
        }
        val output = File(directory, "$trackId.jpg")
        try {
            FileOutputStream(output).use { stream ->
                if (!bitmap.compress(Bitmap.CompressFormat.JPEG, 88, stream)) {
                    throw IllegalStateException("Could not encode album artwork.")
                }
            }
            writableDatabase.update(
                TABLE_TRACKS,
                ContentValues().apply { put("cover_path", output.absolutePath) },
                "id = ?",
                arrayOf(trackId.toString())
            )
        } catch (_: Exception) {
            output.delete()
        } finally {
            bitmap.recycle()
        }
    }

    fun getTracks(): JSONArray {
        val result = JSONArray()
        readableDatabase.rawQuery("SELECT * FROM tracks ORDER BY title COLLATE NOCASE ASC, id ASC", null).use { cursor ->
            while (cursor.moveToNext()) result.put(trackJson(cursor))
        }
        return result
    }

    fun getTrack(id: Long): JSONObject? {
        readableDatabase.rawQuery("SELECT * FROM tracks WHERE id = ? LIMIT 1", arrayOf(id.toString())).use { cursor ->
            return if (cursor.moveToFirst()) trackJson(cursor) else null
        }
    }

    fun getTrackUri(id: Long): Uri? {
        readableDatabase.rawQuery("SELECT uri FROM tracks WHERE id = ? LIMIT 1", arrayOf(id.toString())).use { cursor ->
            return if (cursor.moveToFirst()) Uri.parse(cursor.getString(0)) else null
        }
    }

    fun getTrackMimeType(id: Long): String? {
        readableDatabase.rawQuery("SELECT mime_type FROM tracks WHERE id = ? LIMIT 1", arrayOf(id.toString())).use { cursor ->
            return if (cursor.moveToFirst()) cursor.getString(0) else null
        }
    }

    fun getCoverFile(id: Long): File? {
        readableDatabase.rawQuery("SELECT cover_path FROM tracks WHERE id = ? LIMIT 1", arrayOf(id.toString())).use { cursor ->
            if (!cursor.moveToFirst() || cursor.isNull(0)) return null
            return File(cursor.getString(0)).takeIf { it.isFile }
        }
    }

    fun likedStatus(): JSONObject {
        val result = JSONObject()
        readableDatabase.rawQuery("SELECT id FROM tracks WHERE is_liked = 1", null).use { cursor ->
            while (cursor.moveToNext()) result.put(cursor.getLong(0).toString(), true)
        }
        return result
    }

    fun setLiked(id: Long, liked: Boolean): Boolean {
        val values = ContentValues().apply { put("is_liked", if (liked) 1 else 0); put("updated_at", System.currentTimeMillis()) }
        return writableDatabase.update(TABLE_TRACKS, values, "id = ?", arrayOf(id.toString())) > 0
    }

    fun addPlay(id: Long): Boolean {
        val db = writableDatabase
        db.execSQL(
            "UPDATE tracks SET play_count = play_count + 1, updated_at = ? WHERE id = ?",
            arrayOf(System.currentTimeMillis(), id)
        )
        return db.rawQuery("SELECT 1 FROM tracks WHERE id = ?", arrayOf(id.toString())).use { it.moveToFirst() }
    }

    fun deleteTrack(id: Long): Boolean {
        val cover = getCoverFile(id)
        writableDatabase.delete(TABLE_PLAYLIST_TRACKS, "track_id = ?", arrayOf(id.toString()))
        val deleted = writableDatabase.delete(TABLE_TRACKS, "id = ?", arrayOf(id.toString())) > 0
        if (deleted) cover?.delete()
        return deleted
    }

    fun getPlaylists(): JSONArray {
        val result = JSONArray()
        readableDatabase.rawQuery("SELECT id, name, created_at FROM playlists ORDER BY created_at DESC, id DESC", null).use { cursor ->
            while (cursor.moveToNext()) {
                val id = cursor.getLong(0)
                val tracks = JSONArray()
                readableDatabase.rawQuery(
                    "SELECT track_id FROM playlist_tracks WHERE playlist_id = ? ORDER BY position ASC, rowid ASC",
                    arrayOf(id.toString())
                ).use { items -> while (items.moveToNext()) tracks.put(items.getLong(0)) }
                result.put(JSONObject().put("id", id).put("name", cursor.getString(1)).put("createdAt", cursor.getLong(2)).put("tracks", tracks))
            }
        }
        return result
    }

    fun createPlaylist(name: String): JSONObject {
        val cleaned = name.trim().take(80)
        require(cleaned.isNotBlank()) { "Playlist name cannot be empty." }
        val now = System.currentTimeMillis()
        val id = writableDatabase.insertOrThrow(
            TABLE_PLAYLISTS,
            null,
            ContentValues().apply { put("name", cleaned); put("created_at", now) }
        )
        return JSONObject().put("id", id).put("name", cleaned).put("createdAt", now).put("tracks", JSONArray())
    }

    fun deletePlaylist(id: Long): Boolean {
        val db = writableDatabase
        db.beginTransaction()
        return try {
            db.delete(TABLE_PLAYLIST_TRACKS, "playlist_id = ?", arrayOf(id.toString()))
            val deleted = db.delete(TABLE_PLAYLISTS, "id = ?", arrayOf(id.toString())) > 0
            db.setTransactionSuccessful()
            deleted
        } finally { db.endTransaction() }
    }

    fun addTrackToPlaylist(playlistId: Long, trackId: Long): Boolean {
        val db = writableDatabase
        val playlistExists = db.rawQuery("SELECT 1 FROM playlists WHERE id = ?", arrayOf(playlistId.toString())).use { it.moveToFirst() }
        val trackExists = db.rawQuery("SELECT 1 FROM tracks WHERE id = ?", arrayOf(trackId.toString())).use { it.moveToFirst() }
        if (!playlistExists || !trackExists) return false
        val count = db.rawQuery("SELECT COUNT(*) FROM playlist_tracks WHERE playlist_id = ?", arrayOf(playlistId.toString())).use {
            if (it.moveToFirst()) it.getInt(0) else 0
        }
        val inserted = db.insertWithOnConflict(
            TABLE_PLAYLIST_TRACKS,
            null,
            ContentValues().apply { put("playlist_id", playlistId); put("track_id", trackId); put("position", count) },
            SQLiteDatabase.CONFLICT_IGNORE
        )
        return inserted != -1L
    }

    fun removeTrackFromPlaylist(playlistId: Long, trackId: Long): Boolean =
        writableDatabase.delete(
            TABLE_PLAYLIST_TRACKS,
            "playlist_id = ? AND track_id = ?",
            arrayOf(playlistId.toString(), trackId.toString())
        ) > 0

    fun getSettings(): JSONObject {
        val settings = defaultSettings()
        readableDatabase.rawQuery("SELECT value FROM settings WHERE key = 'main' LIMIT 1", null).use { cursor ->
            if (cursor.moveToFirst()) {
                try {
                    val stored = JSONObject(cursor.getString(0))
                    val keys = stored.keys()
                    while (keys.hasNext()) {
                        val key = keys.next()
                        settings.put(key, stored.get(key))
                    }
                } catch (_: Exception) { }
            }
        }
        return settings
    }

    fun updateSettings(update: JSONObject): JSONObject {
        val merged = getSettings()
        val keys = update.keys()
        while (keys.hasNext()) {
            val key = keys.next()
            merged.put(key, update.get(key))
        }
        writableDatabase.insertWithOnConflict(
            TABLE_SETTINGS,
            null,
            ContentValues().apply { put("key", "main"); put("value", merged.toString()) },
            SQLiteDatabase.CONFLICT_REPLACE
        )
        return merged
    }

    /** Reset preferences without touching the imported music library. */
    fun resetSettings(): JSONObject {
        val defaults = defaultSettings()
        writableDatabase.insertWithOnConflict(
            TABLE_SETTINGS,
            null,
            ContentValues().apply { put("key", "main"); put("value", defaults.toString()) },
            SQLiteDatabase.CONFLICT_REPLACE
        )
        return defaults
    }

    /** Remove disposable cache files only; keep the indexed library and artwork. */
    fun clearTemporaryCache(): Boolean {
        val cacheDirectory = appContext.cacheDir
        val children = cacheDirectory.listFiles() ?: return true
        var success = true
        children.forEach { child ->
            if (!child.deleteRecursively()) success = false
        }
        return success
    }

    /**
     * Merge portable preferences, playlists and favourites into the current
     * library. Audio files are never copied and unknown track IDs are skipped.
     * Re-importing the same backup is idempotent for playlist names and tracks.
     */
    fun importPortableData(payload: JSONObject): JSONObject {
        val incomingSettings = payload.optJSONObject("settings")
        // Track IDs are database-local, not portable across desktop and Android.
        // Only restore playlist/favourite references from an Android-origin backup.
        // A desktop backup can still safely restore shared settings.
        val samePlatformBackup = payload.optString("platform", "") == "android"
        val incomingPlaylists = if (samePlatformBackup) payload.optJSONArray("playlists") else null
        val incomingLikes = if (samePlatformBackup) payload.optJSONArray("likedTracks") else null
        val skippedForeignReferences = if (samePlatformBackup) 0 else
            (payload.optJSONArray("likedTracks")?.length() ?: 0) +
                (payload.optJSONArray("playlists")?.let { playlists ->
                    (0 until playlists.length()).sumOf { playlists.optJSONObject(it)?.optJSONArray("tracks")?.length() ?: 0 }
                } ?: 0)
        var playlistsCreated = 0
        var playlistTracksAdded = 0
        var skippedPlaylistTracks = 0
        var favouritesApplied = 0
        var skippedFavourites = 0

        val db = writableDatabase
        db.beginTransaction()
        try {
            if (incomingSettings != null) updateSettings(incomingSettings)

            if (incomingPlaylists != null) {
                for (index in 0 until incomingPlaylists.length()) {
                    val source = incomingPlaylists.optJSONObject(index) ?: continue
                    val name = source.optString("name").trim().take(80)
                    if (name.isBlank()) continue

                    val existingId = db.rawQuery(
                        "SELECT id FROM playlists WHERE name = ? COLLATE NOCASE LIMIT 1",
                        arrayOf(name)
                    ).use { cursor -> if (cursor.moveToFirst()) cursor.getLong(0) else null }

                    val playlistId = existingId ?: db.insertOrThrow(
                        TABLE_PLAYLISTS,
                        null,
                        ContentValues().apply { put("name", name); put("created_at", System.currentTimeMillis()) }
                    ).also { playlistsCreated++ }

                    val sourceTracks = source.optJSONArray("tracks") ?: JSONArray()
                    for (trackIndex in 0 until sourceTracks.length()) {
                        val trackId = sourceTracks.optLong(trackIndex, -1L)
                        if (trackId <= 0L) { skippedPlaylistTracks++; continue }
                        val wasAdded = addTrackToPlaylist(playlistId, trackId)
                        if (wasAdded) playlistTracksAdded++
                        else {
                            val alreadyPresent = db.rawQuery(
                                "SELECT 1 FROM playlist_tracks WHERE playlist_id = ? AND track_id = ? LIMIT 1",
                                arrayOf(playlistId.toString(), trackId.toString())
                            ).use { it.moveToFirst() }
                            if (!alreadyPresent) skippedPlaylistTracks++
                        }
                    }
                }
            }

            if (incomingLikes != null) {
                for (index in 0 until incomingLikes.length()) {
                    val trackId = incomingLikes.optLong(index, -1L)
                    if (trackId > 0L && setLiked(trackId, true)) favouritesApplied++
                    else skippedFavourites++
                }
            }
            db.setTransactionSuccessful()
        } finally {
            db.endTransaction()
        }

        return JSONObject()
            .put("playlistsCreated", playlistsCreated)
            .put("playlistTracksAdded", playlistTracksAdded)
            .put("skippedPlaylistTracks", skippedPlaylistTracks)
            .put("favouritesApplied", favouritesApplied)
            .put("skippedFavourites", skippedFavourites)
            .put("skippedForeignPlatformReferences", skippedForeignReferences)
    }

    fun lyrics(id: Long): JSONObject? {
        val track = getTrack(id) ?: return null
        val source = track.optString("lyrics", "").take(100 * 1024)
        return JSONObject()
            .put("success", true)
            .put("source", source)
            .put("sourceKind", if (source.isBlank()) "empty" else "embedded")
    }

    fun updateTracksTags(ids: List<Long>, values: JSONObject): Int {
        require(ids.isNotEmpty() && ids.size <= 500) { "Select between 1 and 500 tracks." }
        val db = writableDatabase
        val missing = ids.filter { id ->
            db.rawQuery("SELECT 1 FROM tracks WHERE id = ? LIMIT 1", arrayOf(id.toString())).use { !it.moveToFirst() }
        }
        require(missing.isEmpty()) { "One or more selected tracks no longer exist; no tags were changed." }
        db.beginTransaction()
        try {
            var updated = 0
            ids.distinct().forEach { id -> if (updateTrackTags(id, values) != null) updated++ }
            db.setTransactionSuccessful()
            return updated
        } finally {
            db.endTransaction()
        }
    }

    fun stats(): JSONObject {
        val db = readableDatabase
        val count = db.rawQuery("SELECT COUNT(*) FROM tracks", null).use { if (it.moveToFirst()) it.getLong(0) else 0L }
        val duration = db.rawQuery("SELECT COALESCE(SUM(duration), 0) FROM tracks", null).use { if (it.moveToFirst()) it.getDouble(0) else 0.0 }
        val liked = db.rawQuery("SELECT COUNT(*) FROM tracks WHERE is_liked = 1", null).use { if (it.moveToFirst()) it.getLong(0) else 0L }
        val playlists = db.rawQuery("SELECT COUNT(*) FROM playlists", null).use { if (it.moveToFirst()) it.getLong(0) else 0L }
        return JSONObject()
            .put("totalTracks", count)
            .put("totalDuration", duration)
            .put("likedTracks", liked)
            .put("totalPlaylists", playlists)
    }

    fun updateTrackTags(id: Long, values: JSONObject): JSONObject? {
        val allowed = mapOf(
            "title" to "title", "artist" to "artist", "album" to "album", "albumArtist" to "album_artist",
            "genre" to "genre", "composer" to "composer", "lyrics" to "lyrics", "year" to "year", "trackNumber" to "track_number"
        )
        val contentValues = ContentValues()
        val keys = values.keys()
        while (keys.hasNext()) {
            val key = keys.next()
            val column = allowed[key] ?: continue
            when (key) {
                "year", "trackNumber" -> contentValues.put(column, values.optInt(key).takeIf { it > 0 })
                "lyrics" -> if (values.isNull(key)) contentValues.putNull(column) else contentValues.put(column, values.optString(key))
                else -> contentValues.put(column, values.optString(key).trim().take(500))
            }
        }
        if (contentValues.size() > 0) {
            contentValues.put("updated_at", System.currentTimeMillis())
            writableDatabase.update(TABLE_TRACKS, contentValues, "id = ?", arrayOf(id.toString()))
        }
        return getTrack(id)
    }

    private fun trackJson(cursor: android.database.Cursor): JSONObject {
        val id = cursor.getLong(cursor.getColumnIndexOrThrow("id"))
        val uri = cursor.getString(cursor.getColumnIndexOrThrow("uri"))
        val title = cursor.getString(cursor.getColumnIndexOrThrow("title"))
        val artist = cursor.getString(cursor.getColumnIndexOrThrow("artist"))
        val album = cursor.getString(cursor.getColumnIndexOrThrow("album"))
        val coverPath = cursor.getString(cursor.getColumnIndexOrThrow("cover_path"))
        val hasCover = !coverPath.isNullOrBlank() && File(coverPath).isFile
        return JSONObject()
            .put("id", id)
            .put("title", title)
            .put("artist", artist)
            .put("album", album)
            .put("albumArtist", cursor.getString(cursor.getColumnIndexOrThrow("album_artist")))
            .put("genre", cursor.getString(cursor.getColumnIndexOrThrow("genre")))
            .put("composer", cursor.getString(cursor.getColumnIndexOrThrow("composer")))
            .put("lyrics", cursor.getString(cursor.getColumnIndexOrThrow("lyrics")) ?: JSONObject.NULL)
            .put("year", cursor.getInt(cursor.getColumnIndexOrThrow("year")).takeIf { !cursor.isNull(cursor.getColumnIndexOrThrow("year")) } ?: JSONObject.NULL)
            .put("trackNumber", cursor.getInt(cursor.getColumnIndexOrThrow("track_number")).takeIf { !cursor.isNull(cursor.getColumnIndexOrThrow("track_number")) } ?: JSONObject.NULL)
            .put("duration", cursor.getDouble(cursor.getColumnIndexOrThrow("duration")))
            .put("fileSize", cursor.getLong(cursor.getColumnIndexOrThrow("file_size")))
            // filePath remains a content URI on Android. It is not a raw filesystem path.
            .put("filePath", uri)
            .put("mimeType", cursor.getString(cursor.getColumnIndexOrThrow("mime_type")))
            .put("hasCover", hasCover)
            .put("coverUrl", if (hasCover) "/api/tracks/$id/cover" else JSONObject.NULL)
            .put("isLiked", cursor.getInt(cursor.getColumnIndexOrThrow("is_liked")) == 1)
            .put("playCount", cursor.getInt(cursor.getColumnIndexOrThrow("play_count")))
            .put("likeCount", if (cursor.getInt(cursor.getColumnIndexOrThrow("is_liked")) == 1) 1 else 0)
            .put("isAvailable", true)
            .put("createdAt", cursor.getLong(cursor.getColumnIndexOrThrow("created_at")))
            .put("updatedAt", cursor.getLong(cursor.getColumnIndexOrThrow("updated_at")))
            .put("sampleRate", 0)
            .put("bitrate", cursor.getInt(cursor.getColumnIndexOrThrow("bitrate")))
            .put("bpm", JSONObject.NULL)
            .put("musicalKey", JSONObject.NULL)
    }

    private fun queryDisplayName(uri: Uri): String? {
        return try {
            appContext.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { cursor ->
                if (cursor.moveToFirst()) cursor.getString(0) else null
            }
        } catch (_: Exception) { null }
    }

    private fun mimeFromExtension(extension: String): String {
        val mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(extension)
        return mime ?: when (extension) {
            "flac" -> "audio/flac"
            "opus" -> "audio/ogg"
            else -> "audio/*"
        }
    }

    private fun defaultSettings() = JSONObject()
        .put("isFirstLaunch", true)
        .put("gaplessEnabled", true)
        .put("crossfadeDuration", 0)
        .put("replayGainMode", "off")
        .put("replayGainPreampDb", 0)
        .put("replayGainPreventClipping", true)
        .put("repeatMode", "off")
        .put("shuffleDefault", false)
        .put("resumeOnStart", false)
        .put("defaultVolume", 70)
        .put("audioOutput", "stereo")
        .put("eq", JSONArray(listOf(0, 0, 0, 0, 0)))
        .put("direction", "ltr")
        .put("fontSize", "medium")
        .put("showAlbumArt", true)
        .put("scanPath", "")
        .put("formats", JSONArray(listOf("mp3", "wav", "flac", "ogg", "m4a")))
        .put("autoScan", false)
        .put("maxScanDepth", 100)
        .put("aiRecommendations", true)
        .put("discoveryMode", true)
        .put("performanceMode", false)

    private data class Metadata(
        val title: String = "",
        val artist: String = "",
        val album: String = "",
        val albumArtist: String = "",
        val genre: String = "",
        val composer: String = "",
        val year: Int? = null,
        val trackNumber: Int? = null,
        val durationSeconds: Double = 0.0,
        val bitrate: Int = 0,
        val artwork: ByteArray? = null
    )
}
