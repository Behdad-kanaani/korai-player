package com.korai.player

import android.app.Application
import android.util.Log
import java.util.UUID

/** Owns the local library and loopback API for the full app-process lifetime.
 * Keeping these outside MainActivity lets Media3 continue streaming after the
 * Activity is stopped or recreated while the foreground media service is alive.
 */
class KoraiApplication : Application() {
    // Private in-process capability used to authenticate internal service intents.
    // The exported MediaSessionService remains available to legitimate media
    // controllers, but unrelated apps cannot issue KORAI's private commands.
    val serviceCommandToken: String = UUID.randomUUID().toString()

    lateinit var libraryStore: AndroidLibraryStore
        private set
    lateinit var apiServer: MobileApiServer
        private set
    var startupError: String? = null
        private set

    fun isReady(): Boolean = this::libraryStore.isInitialized && this::apiServer.isInitialized && startupError == null

    override fun onCreate() {
        super.onCreate()
        try {
            libraryStore = AndroidLibraryStore(applicationContext)
            apiServer = MobileApiServer(applicationContext, libraryStore)
            apiServer.startServer()
        } catch (exception: Exception) {
            startupError = exception.message ?: "Could not start the local library service."
            Log.e("KORAI", "Android library service startup failed", exception)
            if (::libraryStore.isInitialized) libraryStore.close()
        }
    }

    override fun onTerminate() {
        if (::apiServer.isInitialized) apiServer.stop()
        if (::libraryStore.isInitialized) libraryStore.close()
        super.onTerminate()
    }
}
