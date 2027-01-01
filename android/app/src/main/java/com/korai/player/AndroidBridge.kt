package com.korai.player

import android.content.Intent
import android.net.Uri
import android.webkit.JavascriptInterface
import android.widget.Toast
import org.json.JSONObject

/** Narrow JavaScript bridge. File permissions are granted only via SAF pickers. */
class AndroidBridge(private val activity: MainActivity) {

    @JavascriptInterface
    fun getServerPort(): Int = try { activity.apiPortForBridge() } catch (_: Exception) { -1 }

    @JavascriptInterface
    fun getApiToken(): String = try { activity.apiTokenForBridge() } catch (_: Exception) { "" }

    @JavascriptInterface
    fun getDataPath(): String = activity.filesDir.absolutePath

    @JavascriptInterface
    fun getAppVersion(): String = try {
        activity.packageManager.getPackageInfo(activity.packageName, 0).versionName ?: "1.8.0"
    } catch (_: Exception) { "1.8.0" }

    @JavascriptInterface
    fun getSystemUser(): String = "Android"

    @JavascriptInterface
    fun selectAudioFiles(requestId: String) = activity.requestAudioFiles(requestId)

    @JavascriptInterface
    fun selectAudioFolder(requestId: String) = activity.requestAudioFolder(requestId)

    @JavascriptInterface
    fun openExternalLink(rawUrl: String) {
        try {
            val uri = Uri.parse(rawUrl)
            if (uri.scheme !in setOf("https", "mailto")) return
            activity.runOnUiThread {
                try { activity.startActivity(Intent(Intent.ACTION_VIEW, uri)) }
                catch (_: Exception) { Toast.makeText(activity, "Could not open this link.", Toast.LENGTH_SHORT).show() }
            }
        } catch (exception: Exception) {
            activity.runOnUiThread {
                Toast.makeText(activity, "Could not open this link.", Toast.LENGTH_SHORT).show()
            }
        }
    }

    @JavascriptInterface
    fun promotePlayback(payload: String): Boolean {
        return try {
            // Accept only this app's ephemeral loopback API, never arbitrary local
            // services or remote URLs supplied by WebView content.
            if (payload.length > 10 * 1024 * 1024) return false
            val data = JSONObject(payload)
            val queue = data.optJSONArray("queue") ?: return false
            if (queue.length() == 0 || queue.length() > 5000) return false
            val expectedPort = activity.apiPortForBridge()
            if (expectedPort !in 1..65535) return false

            for (index in 0 until queue.length()) {
                val item = queue.optJSONObject(index) ?: return false
                val url = Uri.parse(item.optString("url"))
                if (url.scheme != "http" || url.host != "127.0.0.1" || url.port != expectedPort ||
                    url.path.orEmpty() != "/api/tracks/${item.optString("id")}/stream" ||
                    url.getQueryParameter("token") != activity.apiTokenForBridge()) return false
                val artwork = item.optString("artwork")
                if (artwork.isNotBlank()) {
                    val artUri = Uri.parse(artwork)
                    if (artUri.scheme != "http" || artUri.host != "127.0.0.1" || artUri.port != expectedPort ||
                        artUri.getQueryParameter("token") != activity.apiTokenForBridge()) return false
                }
            }
            KoraiPlaybackService.startPromotion(activity.applicationContext, data.toString())
            true
        } catch (exception: Exception) {
            activity.runOnUiThread {
                Toast.makeText(activity, "Could not continue playback in the background.", Toast.LENGTH_SHORT).show()
            }
            false
        }
    }

    @JavascriptInterface
    fun getBackgroundPlaybackSnapshot(): String = KoraiPlaybackService.snapshot(activity.applicationContext).toString()

    @JavascriptInterface
    fun stopBackgroundPlayback() = KoraiPlaybackService.command(activity.applicationContext, KoraiPlaybackService.ACTION_STOP)
}
