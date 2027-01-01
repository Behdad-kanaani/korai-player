# KORAI for Android

This module is the first native Android port of KORAI Player 1.8.0. It keeps the existing React player interface, but replaces the desktop-only library boundary with Android services.

## Port architecture

- **Android shell:** a native Kotlin `Activity` hosts the bundled player UI through `WebViewAssetLoader`; the UI is loaded from app assets, not from a remote web page.
- **Private media access:** audio is selected through Android's Storage Access Framework. KORAI stores persisted document permissions and metadata in a private SQLite database; it does not request broad storage access or copy an entire music library.
- **Local media API:** a NanoHTTPD server binds to an ephemeral `127.0.0.1` port. JSON/API requests use a random per-process capability token; audio stream URLs carry the same token because media elements cannot attach custom headers. The app's network security configuration permits cleartext only for loopback hosts.
- **Playback in the background:** Media3 ExoPlayer and MediaSession take over the current queue when the Activity moves to the background. The process-level API and SQLite store remain alive while the media service needs them.
- **Mobile navigation:** the Android layout uses a bottom navigation bar and a separate playlist hub, so playlist access does not depend on the desktop sidebar.

## Supported Android flow in this port

- Import one or multiple audio files through the system picker.
- Import audio recursively from a user-selected folder (provider support and permission limits apply).
- Read basic tags and embedded artwork, keep a local library index, and stream selected media through Android document URIs.
- Edit single-track and batch metadata in KORAI's local library index. These edits do **not** rewrite tags inside the original audio files.
- Browse the library, favorites, artists and albums; create, open and delete standard playlists; add and remove tracks from playlists.
- Play, pause, seek and move through the active queue; continue playback through a Media3 media session and foreground service when the app is backgrounded.
- Store basic app and playback settings locally; import/export settings using the Android backup format. Playlist and favourite references restore only from an Android-origin backup, because numeric track IDs are not portable across desktop and Android databases.

The initial import filter is intentionally limited to common Android-friendly formats: MP3, WAV, FLAC, OGG, M4A, AAC and Opus. Actual codec support can still vary by Android version and device. The native Media3 queue snapshot is persisted and re-applied when the WebView returns, including when Android recreates the Activity or renderer.

## Build requirements

- Android SDK Platform **37** and Android SDK Build Tools **36.0.0**.
- JDK **17 or newer**.
- Android Gradle Plugin **9.5.3** with Gradle **9.6.0**.
- Node.js 20+ and npm.

The AGP version is defined once in `gradle/libs.versions.toml` and shared by all Android modules. The Gradle distribution URL and SHA-256 checksum are pinned in `gradle/wrapper/gradle-wrapper.properties`; open the `android/` directory in Android Studio and keep the Gradle distribution setting on the project wrapper. AGP 9.5 requires Gradle 9.6.0, SDK Build Tools 36.0.0 and JDK 17. See the [official AGP 9.5 compatibility notes](https://developer.android.com/build/releases/agp-9-5-0-release-notes).

For command-line builds, install Gradle **9.6.0** and make sure it is available on `PATH`. The `build:android:*` npm scripts check the exact Gradle version before starting the build, so a different global Gradle installation cannot silently produce a build with another toolchain. Gradle requires JDK 17 or newer. See the [Gradle installation guide](https://docs.gradle.org/current/userguide/installation.html).

From the repository root:

```bash
npm ci
npm run build:android:web
npm run build:android:debug
```

A Google Play-ready Android App Bundle can be produced with:

```bash
npm run build:android:bundle
```

Release signing is configured through environment variables. Set all four before
running `build:android:release` or `build:android:bundle`:

```text
KORAI_ANDROID_KEYSTORE_FILE=/absolute/path/to/korai-release.jks
KORAI_ANDROID_KEYSTORE_PASSWORD=...
KORAI_ANDROID_KEY_ALIAS=korai
KORAI_ANDROID_KEY_PASSWORD=...
```

Without these values, Gradle can still compile a release variant, but the APK/AAB
will not be signed with a distributable key. Never commit the keystore or passwords.


The debug APK is written to:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Install on a connected device with:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

To invoke the pinned Gradle toolchain directly after building the web renderer:

```bash
node scripts/android-gradle.js :app:assembleDebug
```

The Android Gradle build synchronizes `src/frontend` into the app's assets directory. Do not edit the generated `android/app/src/main/assets/www` copy directly; edit `src/frontend` and rebuild.

## Current port boundaries

This is an Android port, not a feature-equivalent replacement for the desktop build. Electron window controls, the system tray, desktop mini-player, desktop updater and desktop plugin host are not part of Android. AI/audio analysis, online downloads, CUE import, CSV library export and external playlist-file import are not included in this Android edition; their entry points are hidden rather than shown as non-functional controls. Single and batch metadata editing update the app's local index only, not the tags embedded in source audio files.

The Web Audio/DSP engine remains available while KORAI is active in the foreground. Background playback is handed to Media3, so desktop Web Audio processing chains and crossfade effects are not guaranteed while the app is backgrounded or the screen is locked. Opening the Android document picker does not trigger a playback handoff. The Android CI workflow compiles a debug APK and publishes it as a workflow artifact. The first signed Android release should still be treated as a device-test preview until import providers, audio codecs, notification controls, lifecycle transitions and battery behavior have been verified across target devices.

## Release signing

Debug builds are signed with Android's debug key. A distributable release build must be signed with the project's release keystore before distribution; no private signing key is included in this repository.
