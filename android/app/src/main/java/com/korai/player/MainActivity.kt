package com.korai.player

import android.content.Intent
import android.graphics.Color
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.ViewGroup
import android.webkit.WebChromeClient
import android.webkit.ValueCallback
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONArray
import java.util.concurrent.Executors

class MainActivity : ComponentActivity() {

    companion object {
        private const val REQUEST_AUDIO_FILES = 4101
        private const val REQUEST_AUDIO_FOLDER = 4102
        private const val REQUEST_NOTIFICATIONS = 4103
        private const val REQUEST_WEB_FILE = 4104
        private const val PICKER_LIMIT = 5000
        private const val APP_ASSET_HOST = "appassets.androidplatform.net"
    }

    private lateinit var webView: WebView
    private lateinit var libraryStore: AndroidLibraryStore
    private lateinit var apiServer: MobileApiServer
    private lateinit var assetLoader: WebViewAssetLoader
    private val pickerExecutor = Executors.newSingleThreadExecutor()
    private var pendingPickerRequestId: String? = null
    private var pendingFileChooserCallback: ValueCallback<Array<Uri>>? = null
    private var isSystemPickerActive = false
    private var webViewRendererGone = false
    private var backPressPending = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        volumeControlStream = AudioManager.STREAM_MUSIC

        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.statusBarColor = Color.rgb(9, 9, 11)
        window.navigationBarColor = Color.rgb(9, 9, 11)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.isNavigationBarContrastEnforced = false
            window.isStatusBarContrastEnforced = false
        }
        WindowCompat.getInsetsController(window, window.decorView).apply {
            isAppearanceLightStatusBars = false
            isAppearanceLightNavigationBars = false
        }

        requestNotificationPermissionIfNeeded()

        val koraiApplication = application as KoraiApplication
        if (!koraiApplication.isReady()) {
            Toast.makeText(this, "KORAI local library service could not start: ${koraiApplication.startupError}", Toast.LENGTH_LONG).show()
            finish()
            return
        }
        libraryStore = koraiApplication.libraryStore
        apiServer = koraiApplication.apiServer

        assetLoader = WebViewAssetLoader.Builder()
            .setDomain(APP_ASSET_HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView = WebView(this).apply {
            setBackgroundColor(Color.rgb(9, 9, 11))
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.databaseEnabled = true
            settings.allowFileAccess = false
            // SAF permissions are consumed by ContentResolver in native code; the
            // WebView itself does not need direct content:// access.
            settings.allowContentAccess = false
            settings.javaScriptCanOpenWindowsAutomatically = false
            settings.setSupportMultipleWindows(false)
            // KORAI gates playback from explicit in-app actions. Allowing WebView
            // media after an async document import preserves that user intent.
            settings.mediaPlaybackRequiresUserGesture = false
            // The UI is an appassets HTTPS origin and its local API is HTTP loopback.
            // CSP plus Network Security Config restrict cleartext to loopback only.
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
            settings.loadsImagesAutomatically = true
            settings.loadWithOverviewMode = false
            settings.useWideViewPort = true
            settings.builtInZoomControls = false
            settings.displayZoomControls = false
            settings.textZoom = 100
            addJavascriptInterface(AndroidBridge(this@MainActivity), "KoraiAndroid")
            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(
                    view: WebView?,
                    filePathCallback: ValueCallback<Array<Uri>>?,
                    fileChooserParams: FileChooserParams?
                ): Boolean {
                    if (filePathCallback == null || fileChooserParams == null) {
                        filePathCallback?.onReceiveValue(null)
                        return false
                    }

                    // Resolve an earlier chooser before replacing it. Chromium allows
                    // only one outstanding HTML file input callback per WebView.
                    pendingFileChooserCallback?.onReceiveValue(null)
                    pendingFileChooserCallback = filePathCallback
                    val intent = buildWebFilePickerIntent(fileChooserParams)
                    return try {
                        isSystemPickerActive = true
                        startActivityForResult(intent, REQUEST_WEB_FILE)
                        true
                    } catch (exception: Exception) {
                        isSystemPickerActive = false
                        pendingFileChooserCallback = null
                        filePathCallback.onReceiveValue(null)
                        Toast.makeText(this@MainActivity, "No compatible file picker is available.", Toast.LENGTH_SHORT).show()
                        false
                    }
                }
            }
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(view: WebView?, request: WebResourceRequest?): WebResourceResponse? {
                    return request?.url?.let(assetLoader::shouldInterceptRequest)
                }

                override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                    val uri = request?.url ?: return true
                    val isLocalApp = uri.scheme == "https" && uri.host == APP_ASSET_HOST &&
                        uri.path.orEmpty().startsWith("/assets/")
                    val isLoopbackApi = uri.scheme == "http" && uri.host == "127.0.0.1" &&
                        uri.port == apiServer.apiPort && uri.path.orEmpty().startsWith("/api/")
                    if (isLocalApp || isLoopbackApi) return false
                    if (uri.scheme == "https" || uri.scheme == "mailto") {
                        AndroidBridge(this@MainActivity).openExternalLink(uri.toString())
                    }
                    return true
                }

                override fun onPageFinished(view: WebView?, url: String?) {
                    super.onPageFinished(view, url)
                    // The loopback server starts before the renderer. The native bridge
                    // supplies its ephemeral port, so no fixed-port probing is needed.
                    webView.evaluateJavascript(
                        "window.dispatchEvent(new CustomEvent('korai-android-ready', { detail: { port: ${apiServer.apiPort} } }));" +
                            "window.dispatchEvent(new Event('korai-android-resume'));",
                        null
                    )
                }

                override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                    if (webViewRendererGone) return true
                    webViewRendererGone = true
                    val crashedWebView = view ?: return true
                    (crashedWebView.parent as? ViewGroup)?.removeView(crashedWebView)
                    crashedWebView.destroy()
                    if (!isFinishing && !isDestroyed) recreate()
                    return true
                }
            }
        }

        val root = FrameLayout(this)
        root.setBackgroundColor(Color.rgb(9, 9, 11))
        root.addView(
            webView,
            FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
        )
        ViewCompat.setOnApplyWindowInsetsListener(root) { _, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            webView.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }
        setContentView(root)
        ViewCompat.requestApplyInsets(root)
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (!::webView.isInitialized || webViewRendererGone) {
                    finish()
                    return
                }
                if (backPressPending) return
                backPressPending = true
                webView.evaluateJavascript("window.KoraiAndroidBack?.() === true") { handled ->
                    backPressPending = false
                    if (handled == "true") return@evaluateJavascript
                    if (webView.canGoBack()) webView.goBack() else finish()
                }
            }
        })

        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)
        webView.loadUrl("https://$APP_ASSET_HOST/assets/www/index.html")
        importSharedIntent(intent)
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED
        ) {
            requestPermissions(arrayOf(android.Manifest.permission.POST_NOTIFICATIONS), REQUEST_NOTIFICATIONS)
        }
    }

    fun apiPortForBridge(): Int = if (::apiServer.isInitialized) apiServer.apiPort else -1
    fun apiTokenForBridge(): String = if (::apiServer.isInitialized) apiServer.apiToken else ""

    fun requestAudioFiles(requestId: String) {
        runOnUiThread {
            pendingPickerRequestId = requestId
            val picker = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                addCategory(Intent.CATEGORY_OPENABLE)
                type = "audio/*"
                putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
            }
            try {
                isSystemPickerActive = true
                startActivityForResult(picker, REQUEST_AUDIO_FILES)
            } catch (exception: Exception) {
                isSystemPickerActive = false
                completePicker(requestId, emptyList())
                Toast.makeText(this, "No compatible file picker is available.", Toast.LENGTH_SHORT).show()
            }
        }
    }

    fun requestAudioFolder(requestId: String) {
        runOnUiThread {
            pendingPickerRequestId = requestId
            val picker = Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).apply {
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
            }
            try {
                isSystemPickerActive = true
                startActivityForResult(picker, REQUEST_AUDIO_FOLDER)
            } catch (exception: Exception) {
                isSystemPickerActive = false
                completePicker(requestId, emptyList())
                Toast.makeText(this, "Folder selection is not supported by this file provider.", Toast.LENGTH_SHORT).show()
            }
        }
    }

    @Deprecated("The Storage Access Framework result is handled here for broad provider compatibility.")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == REQUEST_WEB_FILE || requestCode == REQUEST_AUDIO_FILES || requestCode == REQUEST_AUDIO_FOLDER) {
            isSystemPickerActive = false
        }
        if (requestCode == REQUEST_WEB_FILE) {
            val callback = pendingFileChooserCallback
            pendingFileChooserCallback = null
            if (resultCode != RESULT_OK || data == null || callback == null) {
                callback?.onReceiveValue(null)
                return
            }
            val selected = collectSelectedUris(data)
            selected.forEach { persistReadPermission(it, data.flags) }
            callback.onReceiveValue(selected.toTypedArray().takeIf { it.isNotEmpty() })
            return
        }
        if (requestCode != REQUEST_AUDIO_FILES && requestCode != REQUEST_AUDIO_FOLDER) return

        val requestId = pendingPickerRequestId ?: return
        pendingPickerRequestId = null
        if (resultCode != RESULT_OK || data == null) {
            completePicker(requestId, emptyList())
            return
        }

        if (requestCode == REQUEST_AUDIO_FILES) {
            val uris = collectSelectedUris(data)
            uris.forEach { persistReadPermission(it, data.flags) }
            completePicker(requestId, uris.map(Uri::toString))
        } else {
            val treeUri = data.data
            if (treeUri == null) {
                completePicker(requestId, emptyList())
                return
            }
            persistReadPermission(treeUri, data.flags)
            pickerExecutor.execute {
                val uris = collectAudioFromTree(treeUri)
                runOnUiThread { completePicker(requestId, uris) }
            }
        }
    }

    private fun buildWebFilePickerIntent(params: WebChromeClient.FileChooserParams): Intent {
        val accepted = params.acceptTypes
            .flatMap { it.split(',') }
            .map { it.trim().lowercase() }
            .filter { it.isNotBlank() && it != "*/*" }

        val mimeTypes = accepted.mapNotNull { value ->
            when {
                value.startsWith('.') -> android.webkit.MimeTypeMap.getSingleton()
                    .getMimeTypeFromExtension(value.removePrefix("."))
                    ?: when (value) {
                        ".json" -> "application/json"
                        ".m3u", ".m3u8", ".pls" -> "audio/x-mpegurl"
                        ".xspf" -> "application/xspf+xml"
                        ".cue" -> "text/plain"
                        else -> null
                    }
                value.contains('/') -> value
                else -> null
            }
        }.distinct()

        val allowMultiple = params.mode == WebChromeClient.FileChooserParams.MODE_OPEN_MULTIPLE
        return Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
            addCategory(Intent.CATEGORY_OPENABLE)
            type = when {
                mimeTypes.size == 1 -> mimeTypes.first()
                mimeTypes.size > 1 -> "*/*"
                else -> "application/octet-stream"
            }
            if (mimeTypes.size > 1) putExtra(Intent.EXTRA_MIME_TYPES, mimeTypes.toTypedArray())
            putExtra(Intent.EXTRA_ALLOW_MULTIPLE, allowMultiple)
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
        }
    }

    private fun collectSelectedUris(data: Intent): List<Uri> {
        val collected = LinkedHashSet<Uri>()
        data.clipData?.let { clip ->
            for (index in 0 until clip.itemCount) {
                clip.getItemAt(index).uri?.let(collected::add)
                if (collected.size >= PICKER_LIMIT) break
            }
        }
        data.data?.let(collected::add)
        return collected.toList().take(PICKER_LIMIT)
    }

    private fun collectAudioFromTree(treeUri: Uri): List<String> {
        val root = androidx.documentfile.provider.DocumentFile.fromTreeUri(this, treeUri) ?: return emptyList()
        val audioUris = ArrayList<String>()
        val stack = ArrayDeque<Pair<androidx.documentfile.provider.DocumentFile, Int>>()
        stack.add(root to 0)
        while (stack.isNotEmpty() && audioUris.size < PICKER_LIMIT) {
            val (document, depth) = stack.removeLast()
            if (depth > 32) continue
            val children = try { document.listFiles() } catch (_: Exception) { emptyArray() }
            for (child in children) {
                if (audioUris.size >= PICKER_LIMIT) break
                if (child.isDirectory) {
                    stack.add(child to depth + 1)
                } else if (child.isFile && isAudioDocument(child.name.orEmpty(), child.type.orEmpty())) {
                    audioUris.add(child.uri.toString())
                }
            }
        }
        return audioUris
    }

    private fun isAudioDocument(name: String, mime: String): Boolean {
        if (mime.startsWith("audio/")) return true
        val extension = name.substringAfterLast('.', "").lowercase()
        return extension in setOf("mp3", "wav", "flac", "ogg", "m4a", "aac", "opus")
    }

    private fun persistReadPermission(uri: Uri, flags: Int) {
        val granted = flags and Intent.FLAG_GRANT_READ_URI_PERMISSION
        if (granted == 0) return
        try {
            contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
        } catch (_: SecurityException) {
            // Some document providers grant transient access only. The import
            // endpoint still validates and reports any URI that cannot be read.
        }
    }

    private fun completePicker(requestId: String, values: List<String>) {
        val payload = JSONArray(values).toString()
        val script = "window.KoraiAndroidBridge && window.KoraiAndroidBridge.resolvePicker(${org.json.JSONObject.quote(requestId)}, $payload);"
        runOnUiThread { if (::webView.isInitialized && !webViewRendererGone) webView.evaluateJavascript(script, null) }
    }

    private fun importSharedIntent(intent: Intent?) {
        if (intent?.action != Intent.ACTION_VIEW) return
        val uri = intent.data ?: return
        persistReadPermission(uri, intent.flags)
        pickerExecutor.execute {
            try {
                libraryStore.importUri(uri.toString())
                runOnUiThread {
                    if (::webView.isInitialized) {
                        webView.evaluateJavascript("window.dispatchEvent(new Event('korai-library-updated'));", null)
                    }
                }
            } catch (exception: Exception) {
                runOnUiThread { Toast.makeText(this, "Could not add this audio file: ${exception.message}", Toast.LENGTH_LONG).show() }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        importSharedIntent(intent)
    }

    private fun requestPlaybackHandoff() {
        if (::webView.isInitialized && !webViewRendererGone) {
            webView.evaluateJavascript("window.KoraiMobilePlayback?.onBackground?.();", null)
        }
    }

    override fun onUserLeaveHint() {
        // Do not hand playback to Media3 when the system document picker merely
        // covers the Activity. The foreground WebView remains the playback owner.
        if (!isSystemPickerActive) requestPlaybackHandoff()
        super.onUserLeaveHint()
    }

    override fun onPause() {
        if (!isSystemPickerActive) requestPlaybackHandoff()
        if (::webView.isInitialized && !webViewRendererGone) webView.onPause()
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized && !webViewRendererGone) {
            webView.onResume()
            // The page may still be initializing. Its JS listener records this
            // request and performs the Media3 restore only after app startup.
            webView.evaluateJavascript("window.dispatchEvent(new Event('korai-android-resume'));", null)
        }
    }

    override fun onDestroy() {
        pendingFileChooserCallback?.onReceiveValue(null)
        pendingFileChooserCallback = null
        if (::webView.isInitialized && !webViewRendererGone) {
            webView.stopLoading()
            webView.removeJavascriptInterface("KoraiAndroid")
            webView.destroy()
        }
        // The application owns the API and SQLite store. Do not stop them here:
        // the Media3 foreground service may still need the loopback stream server.
        pickerExecutor.shutdown()
        super.onDestroy()
    }
}
