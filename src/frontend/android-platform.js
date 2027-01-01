/* Android compatibility layer. Loaded only by the native Android shell. */
(() => {
    'use strict';

    if (!window.KoraiAndroid || window.KORAI_PLATFORM === 'android') return;

    window.KORAI_PLATFORM = 'android';
    document.documentElement.dataset.koraiPlatform = 'android';
    document.addEventListener('DOMContentLoaded', () => document.body.classList.add('platform-android'), { once: true });

    const pendingPickers = new Map();
    let nextPickerId = 0;

    const requestPicker = method => new Promise((resolve, reject) => {
        const requestId = `picker-${Date.now()}-${++nextPickerId}`;
        const timeout = window.setTimeout(() => {
            pendingPickers.delete(requestId);
            reject(new Error('The Android file picker did not return a result.'));
        }, 120000);

        pendingPickers.set(requestId, values => {
            window.clearTimeout(timeout);
            resolve(Array.isArray(values) ? values : []);
        });

        try {
            window.KoraiAndroid[method](requestId);
        } catch (error) {
            window.clearTimeout(timeout);
            pendingPickers.delete(requestId);
            reject(error);
        }
    });

    window.KoraiAndroidBridge = {
        resolvePicker(requestId, values) {
            const resolve = pendingPickers.get(String(requestId));
            if (!resolve) return;
            pendingPickers.delete(String(requestId));
            resolve(values);
        }
    };

    const noopSubscription = () => () => {};
    const noop = () => {};
    const getApiPort = () => Number(window.KoraiAndroid.getServerPort()) || 0;
    const getApiToken = () => String(window.KoraiAndroid.getApiToken() || '');

    // Fetch is used by the legacy renderer, React screens and settings store.
    // Attach one unguessable, process-scoped token centrally so no call site can
    // accidentally expose the loopback database API without authentication.
    const originalFetch = window.fetch.bind(window);
    window.fetch = (input, init = {}) => {
        try {
            const requestUrl = typeof input === 'string' ? input : input?.url;
            const url = new URL(requestUrl, window.location.href);
            const port = getApiPort();
            if (url.protocol === 'http:' && url.hostname === '127.0.0.1' &&
                Number(url.port) === port && url.pathname.startsWith('/api/')) {
                const headers = new Headers(typeof Request !== 'undefined' && input instanceof Request
                    ? input.headers
                    : undefined);
                new Headers(init.headers || undefined).forEach((value, key) => headers.set(key, value));
                headers.set('X-KORAI-Token', getApiToken());
                return originalFetch(input, { ...init, headers });
            }
        } catch (error) {
            // Preserve native fetch semantics for non-API URLs and malformed inputs.
        }
        return originalFetch(input, init);
    };

    window.koraiAndroidMediaUrl = rawUrl => {
        try {
            const url = new URL(String(rawUrl), window.location.href);
            if (url.protocol === 'http:' && url.hostname === '127.0.0.1' && Number(url.port) === getApiPort()) {
                url.searchParams.set('token', getApiToken());
            }
            return url.toString();
        } catch (_) {
            return String(rawUrl || '');
        }
    };

    // Preserve the renderer's existing platform contract without pretending
    // that desktop window, tray, updater, or mini-player facilities exist.
    window.electronAPI = {
        getServerPort: async () => getApiPort(),
        getDataPath: async () => window.KoraiAndroid.getDataPath(),
        getAppVersion: async () => window.KoraiAndroid.getAppVersion(),
        getSystemUser: () => window.KoraiAndroid.getSystemUser(),
        selectAudioFiles: () => requestPicker('selectAudioFiles'),
        selectAudioFolder: () => requestPicker('selectAudioFolder'),
        getWindowState: async () => ({ isMaximized: false }),
        minimizeWindow: noop,
        maximizeWindow: noop,
        closeWindow: noop,
        openMiniPlayer: noop,
        closeMiniPlayer: noop,
        syncStateToMini: noop,
        controlFromMini: noop,
        openFolder: noop,
        syncTrayState: noop,
        trayLanguageChanged: noop,
        openExternalLink: url => window.KoraiAndroid.openExternalLink(String(url || '')),
        setCrossfade: noop,
        setPlaybackSettings: async settings => {
            const port = getApiPort();
            if (!port) return;
            try {
                await fetch(`http://127.0.0.1:${port}/api/settings`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        gaplessEnabled: settings?.gapless,
                        crossfadeDuration: settings?.crossfade
                    })
                });
            } catch (error) {
                console.warn('[KORAI Android] Could not sync playback settings:', error);
            }
        },
        checkUpdateStatus: async () => ({
            hasUpdate: false,
            canUpdate: false,
            platform: 'android',
            message: 'Android updates are distributed independently from the desktop updater.'
        }),
        installUpdate: noop,
        applyUpdate: async () => ({ success: false, platform: 'android' }),
        onFilesOpened: noopSubscription,
        onFolderScanResults: noopSubscription,
        onGlobalShortcut: noopSubscription,
        onWindowStateChanged: noopSubscription,
        onTrayOpenMiniPlayer: noopSubscription,
        onTrayCinematicMode: noopSubscription,
        onTrayChangeLanguage: noopSubscription,
        onTrayTogglePlayback: noopSubscription,
        onTrayNextTrack: noopSubscription,
        onTrayPreviousTrack: noopSubscription,
        onScanNoFilesFound: noopSubscription,
        onScanStarted: noopSubscription,
        onScanProgress: noopSubscription,
        onScanComplete: noopSubscription,
        onUpdateProgress: noopSubscription,
        onUpdateStatus: noopSubscription,
        onLibraryRestored: noopSubscription,
        onOpenTagEditor: noopSubscription,
        onCrossfadeChanged: noopSubscription,
        onExecuteControl: noopSubscription,
        onStateUpdated: noopSubscription,
        removeStateUpdatedListener: noop
    };
})();
