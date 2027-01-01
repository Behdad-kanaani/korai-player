package com.korai.player

import android.content.Context
import android.net.Uri
import fi.iki.elonen.NanoHTTPD
import org.json.JSONArray
import org.json.JSONObject
import java.io.FileInputStream
import java.io.InputStream
import java.util.Locale
import java.security.MessageDigest
import java.util.UUID

/**
 * Loopback-only compatibility API for the existing KORAI renderer.
 * It intentionally binds to 127.0.0.1 and exposes only the mobile-supported
 * library operations; it is not an externally reachable LAN server.
 */
class MobileApiServer(
    private val appContext: Context,
    private val library: AndroidLibraryStore
) : NanoHTTPD("127.0.0.1", 0) {

    /** Random capability shared only with this app's trusted WebView and player service. */
    val apiToken: String = UUID.randomUUID().toString()

    companion object {
        private const val APP_ORIGIN = "https://appassets.androidplatform.net"
    }

    val apiPort: Int
        get() = listeningPort

    fun startServer() {
        start(SOCKET_READ_TIMEOUT, false)
    }

    override fun serve(session: IHTTPSession): Response {
        // WebView runs from the bundled HTTPS asset origin. Reject cross-origin
        // browser requests rather than exposing the local library API with `*` CORS.
        val origin = session.headers["origin"]?.trim()
        if (!origin.isNullOrEmpty() && origin != APP_ORIGIN) {
            return error(Response.Status.FORBIDDEN, "This local API accepts requests only from KORAI.")
        }
        if (session.method == Method.OPTIONS) {
            return json(Response.Status.OK, JSONObject().put("success", true))
        }

        val path = Uri.decode(session.uri.substringBefore('?')).trimEnd('/').ifBlank { "/" }
        val method = session.method
        // HTML media elements cannot attach custom request headers, so stream URLs
        // carry the same per-process capability as a short-lived query parameter.
        val isCoverRequest = method == Method.GET && path.matches(Regex("/api/tracks/\\d+/cover"))
        val suppliedToken = if (method == Method.GET && path.matches(Regex("/api/tracks/\\d+/stream"))) {
            Uri.parse("http://127.0.0.1${session.uri}").getQueryParameter("token")
        } else {
            session.headers["x-korai-token"]
        }
        // Cover artwork is intentionally a public, read-only media resource so
        // WebView <img> elements can render it without custom HTTP headers.
        if (!isCoverRequest && !hasValidToken(suppliedToken)) {
            return error(Response.Status.FORBIDDEN, "The local KORAI session token is missing or invalid.")
        }
        return try {
            when {
                method == Method.GET && path == "/api/health" -> json(
                    Response.Status.OK,
                    JSONObject().put("status", "ok").put("platform", "android").put("timestamp", System.currentTimeMillis())
                )

                method == Method.GET && path == "/api/tracks" -> noCache(json(Response.Status.OK, library.getTracks()))
                method == Method.GET && path == "/api/tracks/liked-status" -> noCache(json(Response.Status.OK, library.likedStatus()))
                method == Method.GET && path == "/api/settings" -> json(Response.Status.OK, library.getSettings())
                method == Method.POST && path == "/api/settings" -> json(Response.Status.OK, library.updateSettings(readJsonBody(session)))
                method == Method.POST && path == "/api/settings/reset" -> json(
                    Response.Status.OK,
                    JSONObject().put("success", true).put("settings", library.resetSettings())
                )
                method == Method.POST && path == "/api/settings/clear-cache" -> json(
                    Response.Status.OK,
                    JSONObject().put("success", library.clearTemporaryCache())
                )
                method == Method.GET && path == "/api/settings/export" -> json(
                    Response.Status.OK,
                    JSONObject()
                        .put("version", 1)
                        .put("platform", "android")
                        .put("exportedAt", System.currentTimeMillis())
                        .put("settings", library.getSettings())
                        .put("eqPresets", JSONObject())
                        .put("playlists", library.getPlaylists())
                        .put("likedTracks", likedTrackIds())
                )
                method == Method.POST && path == "/api/settings/import" -> {
                    val result = library.importPortableData(readJsonBody(session))
                    json(Response.Status.OK, JSONObject().put("success", true).put("result", result))
                }
                method == Method.GET && path == "/api/playback/settings" -> {
                    val settings = library.getSettings()
                    json(Response.Status.OK, JSONObject()
                        .put("gaplessEnabled", settings.optBoolean("gaplessEnabled", true))
                        .put("crossfadeDuration", settings.optDouble("crossfadeDuration", 0.0)))
                }
                method == Method.POST && path == "/api/playback/settings" -> {
                    val body = readJsonBody(session)
                    val update = JSONObject()
                    if (body.has("gapless")) update.put("gaplessEnabled", body.optBoolean("gapless"))
                    if (body.has("gaplessEnabled")) update.put("gaplessEnabled", body.optBoolean("gaplessEnabled"))
                    if (body.has("crossfade")) update.put("crossfadeDuration", body.optDouble("crossfade", 0.0).coerceIn(0.0, 12.0))
                    if (body.has("crossfadeDuration")) update.put("crossfadeDuration", body.optDouble("crossfadeDuration", 0.0).coerceIn(0.0, 12.0))
                    val settings = library.updateSettings(update)
                    json(Response.Status.OK, JSONObject()
                        .put("gaplessEnabled", settings.optBoolean("gaplessEnabled", true))
                        .put("crossfadeDuration", settings.optDouble("crossfadeDuration", 0.0)))
                }
                method == Method.GET && path == "/api/plugins" -> json(Response.Status.OK, JSONArray())
                method == Method.GET && path == "/api/playlists" -> json(Response.Status.OK, library.getPlaylists())
                method == Method.POST && path == "/api/playlists" -> {
                    val body = readJsonBody(session)
                    json(Response.Status.CREATED, library.createPlaylist(body.optString("name", "")))
                }
                method == Method.GET && path == "/api/stats" -> json(Response.Status.OK, library.stats())
                method == Method.POST && path == "/api/tracks/import" -> importTracks(session)

                method == Method.GET && path.matches(Regex("/api/tracks/\\d+/stream")) -> {
                    streamTrack(path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id"), session)
                }
                method == Method.GET && path.matches(Regex("/api/tracks/\\d+/cover")) -> {
                    serveCover(path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id"))
                }
                method == Method.POST && path.matches(Regex("/api/tracks/\\d+/play")) -> {
                    val id = path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    json(Response.Status.OK, JSONObject().put("success", library.addPlay(id)))
                }
                method == Method.POST && path.matches(Regex("/api/tracks/\\d+/like")) -> {
                    val id = path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    val success = library.setLiked(id, true)
                    json(Response.Status.OK, JSONObject().put("success", success).put("isLiked", success))
                }
                method == Method.DELETE && path.matches(Regex("/api/tracks/\\d+/like")) -> {
                    val id = path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    val exists = library.getTrack(id) != null
                    val success = exists && library.setLiked(id, false)
                    json(Response.Status.OK, JSONObject().put("success", success).put("isLiked", false))
                }
                method == Method.GET && path.matches(Regex("/api/tracks/\\d+/liked")) -> {
                    val id = path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    json(Response.Status.OK, JSONObject().put("liked", library.getTrack(id)?.optBoolean("isLiked", false) ?: false))
                }
                method == Method.PUT && path == "/api/tracks/tags/batch" -> {
                    val body = readJsonBody(session)
                    val ids = body.optJSONArray("trackIds") ?: JSONArray()
                    val values = body.optJSONObject("updates") ?: JSONObject()
                    val trackIds = (0 until ids.length()).mapNotNull { ids.optLong(it, -1L).takeIf { id -> id > 0L } }
                    if (trackIds.size != ids.length()) return error(Response.Status.BAD_REQUEST, "One or more track IDs are invalid.")
                    val updated = library.updateTracksTags(trackIds, values)
                    json(Response.Status.OK, JSONObject().put("success", true).put("updatedCount", updated).put("trackIds", JSONArray(trackIds)))
                }
                method == Method.PUT && path.matches(Regex("/api/tracks/\\d+/tags")) -> {
                    val id = path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    val updated = library.updateTrackTags(id, readJsonBody(session))
                        ?: return error(Response.Status.NOT_FOUND, "Track not found")
                    json(Response.Status.OK, JSONObject().put("success", true).put("track", updated))
                }
                method == Method.GET && path.matches(Regex("/api/tracks/\\d+/lyrics")) -> {
                    val id = path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    val lyrics = library.lyrics(id) ?: return error(Response.Status.NOT_FOUND, "Track not found")
                    json(Response.Status.OK, lyrics)
                }
                method == Method.POST && path == "/api/lyrics/parse" -> {
                    val body = readJsonBody(session)
                    val source = body.optString("lyrics", "")
                    if (source.length > 1024 * 1024) return error(Response.Status.PAYLOAD_TOO_LARGE, "Lyrics text exceeds 1 MB.")
                    json(Response.Status.OK, JSONObject().put("success", true).put("lines", parseLrc(source)))
                }
                method == Method.DELETE && path.matches(Regex("/api/tracks/\\d+")) -> {
                    val id = path.substringAfterLast('/').toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    json(Response.Status.OK, JSONObject().put("success", library.deleteTrack(id)))
                }
                method == Method.POST && path.matches(Regex("/api/playlists/\\d+/tracks")) -> {
                    val id = path.split('/')[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid playlist id")
                    val trackId = readJsonBody(session).optLong("trackId", -1)
                    json(Response.Status.OK, JSONObject().put("success", trackId > 0 && library.addTrackToPlaylist(id, trackId)))
                }
                method == Method.DELETE && path.matches(Regex("/api/playlists/\\d+/tracks/\\d+")) -> {
                    val parts = path.split('/')
                    val playlistId = parts[3].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid playlist id")
                    val trackId = parts[5].toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid track id")
                    json(Response.Status.OK, JSONObject().put("success", library.removeTrackFromPlaylist(playlistId, trackId)))
                }
                method == Method.DELETE && path.matches(Regex("/api/playlists/\\d+")) -> {
                    val id = path.substringAfterLast('/').toLongOrNull() ?: return error(Response.Status.BAD_REQUEST, "Invalid playlist id")
                    json(Response.Status.OK, JSONObject().put("success", library.deletePlaylist(id)))
                }
                method == Method.GET && path == "/api/" -> json(Response.Status.OK, JSONObject().put("status", "ok"))
                else -> error(Response.Status.NOT_FOUND, "This API is not available in the Android edition.")
            }
        } catch (exception: SecurityException) {
            error(Response.Status.FORBIDDEN, "Android denied access to this media item. Re-import the file to restore permission.")
        } catch (exception: IllegalArgumentException) {
            error(Response.Status.BAD_REQUEST, exception.message ?: "Invalid request")
        } catch (exception: Exception) {
            android.util.Log.e("KORAI-API", "${method.name} $path failed", exception)
            error(Response.Status.INTERNAL_ERROR, exception.message ?: "The local library service failed.")
        }
    }

    private fun hasValidToken(candidate: String?): Boolean {
        if (candidate.isNullOrBlank()) return false
        return MessageDigest.isEqual(apiToken.toByteArray(Charsets.UTF_8), candidate.toByteArray(Charsets.UTF_8))
    }

    private fun importTracks(session: IHTTPSession): Response {
        val body = readJsonBody(session)
        val paths = body.optJSONArray("filePaths") ?: JSONArray()
        if (paths.length() == 0) return error(Response.Status.BAD_REQUEST, "No audio files were selected.")

        var imported = 0
        var updated = 0
        var failed = 0
        val importedTracks = JSONArray()
        for (index in 0 until paths.length()) {
            val uri = paths.optString(index).trim()
            if (uri.isBlank()) { failed++; continue }
            try {
                val track = library.importUri(uri)
                if (track.optBoolean("isNew", true)) imported++ else updated++
                importedTracks.put(JSONObject().put("id", track.optLong("id")).put("filePath", uri).put("title", track.optString("title")))
            } catch (exception: Exception) {
                failed++
                android.util.Log.w("KORAI-API", "Skipped media item: ${exception.message}")
            }
        }
        return json(Response.Status.OK, JSONObject()
            .put("success", imported > 0 || failed == 0)
            .put("imported", imported)
            .put("updated", updated)
            .put("total", paths.length())
            .put("skipped", failed)
            .put("failed", failed)
            .put("importedTracks", importedTracks))
    }

    private fun streamTrack(trackId: Long, session: IHTTPSession): Response {
        val uri = library.getTrackUri(trackId) ?: return error(Response.Status.NOT_FOUND, "Track not found.")
        val resolver = appContext.contentResolver
        val descriptor = resolver.openAssetFileDescriptor(uri, "r")
            ?: return error(Response.Status.NOT_FOUND, "The selected audio file is no longer available.")
        val totalLength = descriptor.length
        val mime = resolveAudioMimeType(
            resolver.getType(uri),
            library.getTrackMimeType(trackId),
            uri.lastPathSegment
        ) ?: run {
            descriptor.close()
            return error(Response.Status.BAD_REQUEST, "Could not determine the selected audio file format.")
        }

        if (totalLength <= 0L) {
            val input = object : java.io.FilterInputStream(descriptor.createInputStream()) {
                override fun close() {
                    try { super.close() } finally { descriptor.close() }
                }
            }
            return withCors(newChunkedResponse(Response.Status.OK, mime, input).apply {
                addHeader("Cache-Control", "no-store")
                addHeader("Accept-Ranges", "none")
            })
        }

        val rangeHeader = session.headers["range"]?.trim()
        val isByteRange = rangeHeader?.startsWith("bytes=", ignoreCase = true) == true
        val range = if (isByteRange) parseRange(rangeHeader, totalLength) else null
        if (isByteRange && range == null) {
            descriptor.close()
            return withCors(newFixedLengthResponse(Response.Status.RANGE_NOT_SATISFIABLE, "application/json", "{\"error\":\"Requested byte range is not satisfiable.\"}").apply {
                addHeader("Content-Range", "bytes */$totalLength")
            })
        }

        val start = range?.first ?: 0L
        val end = range?.last ?: (totalLength - 1L)
        val length = end - start + 1L
        val input = object : java.io.FilterInputStream(descriptor.createInputStream()) {
            override fun close() {
                try { super.close() } finally { descriptor.close() }
            }
        }
        if (!skipFully(input, start)) {
            input.close()
            return error(Response.Status.INTERNAL_ERROR, "Could not seek in the selected audio file.")
        }
        val status = if (range == null) Response.Status.OK else Response.Status.PARTIAL_CONTENT
        val response = newFixedLengthResponse(status, mime, input, length).apply {
            addHeader("Accept-Ranges", "bytes")
            addHeader("Content-Length", length.toString())
            addHeader("Cache-Control", "private, max-age=3600")
            if (range != null) addHeader("Content-Range", "bytes $start-$end/$totalLength")
        }
        return withCors(response)
    }

    private fun serveCover(trackId: Long): Response {
        val file = library.getCoverFile(trackId) ?: return error(Response.Status.NOT_FOUND, "Artwork not found.")
        return withCors(newFixedLengthResponse(Response.Status.OK, "image/jpeg", FileInputStream(file), file.length()).apply {
            addHeader("Cache-Control", "private, max-age=86400")
        })
    }

    private fun parseLrc(source: String): JSONArray {
        val timestamp = Regex("\\[(\\d{1,2}):(\\d{2})(?:[.:](\\d{1,3}))?]")
        val output = ArrayList<Pair<Long, String>>()
        source.lineSequence().forEach { rawLine ->
            val line = rawLine.trim()
            if (line.isBlank() || line.startsWith("[ti:", true) || line.startsWith("[ar:", true) ||
                line.startsWith("[al:", true) || line.startsWith("[by:", true) || line.startsWith("[re:", true) ||
                line.startsWith("[ve:", true) || line.startsWith("[length:", true)) return@forEach
            val matches = timestamp.findAll(line).toList()
            if (matches.isEmpty()) return@forEach
            val text = line.substring(matches.last().range.last + 1).trim()
            if (text.isBlank()) return@forEach
            matches.forEach { match ->
                val minutes = match.groupValues[1].toLongOrNull() ?: return@forEach
                val seconds = match.groupValues[2].toLongOrNull() ?: return@forEach
                val fractionText = match.groupValues[3]
                val millis = when (fractionText.length) {
                    1 -> (fractionText.toLongOrNull() ?: 0L) * 100L
                    2 -> (fractionText.toLongOrNull() ?: 0L) * 10L
                    3 -> fractionText.toLongOrNull() ?: 0L
                    else -> 0L
                }
                if (seconds < 60L) output.add((minutes * 60_000L + seconds * 1_000L + millis) to text)
            }
        }
        val result = JSONArray()
        output.sortedBy { it.first }.forEach { (time, text) ->
            result.put(JSONObject().put("time", time / 1000.0).put("text", text))
        }
        return result
    }

    private fun parseRange(header: String?, totalLength: Long): LongRange? {
        if (header.isNullOrBlank()) return null
        if (!header.startsWith("bytes=", ignoreCase = true)) return null
        val requested = header.substringAfter('=', "").substringBefore(',').trim()
        val parts = requested.split('-', limit = 2)
        if (parts.size != 2) return null
        val start: Long
        val end: Long
        if (parts[0].isBlank()) {
            val suffix = parts[1].toLongOrNull()?.coerceAtLeast(0L) ?: return null
            if (suffix == 0L) return null
            start = (totalLength - suffix).coerceAtLeast(0L)
            end = totalLength - 1L
        } else {
            start = parts[0].toLongOrNull() ?: return null
            end = parts[1].toLongOrNull()?.coerceAtMost(totalLength - 1L) ?: (totalLength - 1L)
        }
        if (start < 0 || start >= totalLength || end < start) return null
        return start..end
    }

    private fun skipFully(input: InputStream, bytes: Long): Boolean {
        var remaining = bytes
        while (remaining > 0) {
            val skipped = input.skip(remaining)
            if (skipped > 0) remaining -= skipped
            else if (input.read() == -1) return false
            else remaining--
        }
        return true
    }

    private fun readJsonBody(session: IHTTPSession): JSONObject {
        val files = HashMap<String, String>()
        session.parseBody(files)
        val body = files["postData"] ?: files["content"] ?: "{}"
        return if (body.isBlank()) JSONObject() else JSONObject(body)
    }

    private fun likedTrackIds(): JSONArray {
        val liked = library.likedStatus()
        val result = JSONArray()
        val keys = liked.keys()
        while (keys.hasNext()) result.put(keys.next().toLongOrNull())
        return result
    }

    private fun json(status: Response.IStatus, payload: Any): Response {
        val response = newFixedLengthResponse(status, "application/json; charset=utf-8", payload.toString())
        response.addHeader("Cache-Control", "no-store")
        return withCors(response)
    }

    private fun error(status: Response.IStatus, message: String): Response =
        json(status, JSONObject().put("error", message).put("platform", "android"))

    private fun noCache(response: Response): Response {
        response.addHeader("Cache-Control", "no-store, no-cache, must-revalidate")
        response.addHeader("Pragma", "no-cache")
        response.addHeader("Expires", "0")
        return response
    }

    private fun withCors(response: Response): Response {
        response.addHeader("Access-Control-Allow-Origin", APP_ORIGIN)
        response.addHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS, HEAD")
        response.addHeader("Access-Control-Allow-Headers", "Content-Type, Range, Accept, Origin, X-KORAI-Token")
        response.addHeader("Access-Control-Expose-Headers", "Content-Length, Content-Range, Accept-Ranges")
        response.addHeader("Vary", "Origin")
        response.addHeader("X-Content-Type-Options", "nosniff")
        return response
    }
}
