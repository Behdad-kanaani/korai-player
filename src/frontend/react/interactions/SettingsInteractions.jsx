import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SettingsPage } from '../pages/SettingsPage.jsx';

const DEFAULT_SETTINGS = {
    gaplessEnabled: true,
    crossfadeDuration: 0,
    replayGainMode: 'off',
    replayGainPreampDb: 0,
    replayGainPreventClipping: true,
    repeatMode: 'off',
    shuffleDefault: false,
    resumeOnStart: false,
    defaultVolume: 70,
    audioOutput: 'stereo',
    eq: [0, 0, 0, 0, 0],
    direction: 'ltr',
    fontSize: 'medium',
    showAlbumArt: true,
    scanPath: '',
    formats: ['mp3', 'wav', 'flac', 'ogg', 'm4a'],
    autoScan: false,
    maxScanDepth: 100,
    autoActivatePlugins: true,
    hotReload: false,
    hookTimeout: 5000,
    pluginMemory: 64,
    aiRecommendations: true,
    discoveryMode: true,
    weightLike: 0.4,
    weightPlay: 0.12,
    weightSkip: 0.3,
    weightRepeat: 0.25,
    weightPlaylistAdd: 0.15,
    diversityBoost: 0.85,
    stayInTray: true,
    trayNotification: true,
    autoUpdate: true,
    updateInterval: 24,
    performanceMode: false,
    debugLogs: false,
    isFirstLaunch: true
};

const CONTROL_SETTINGS = {
    gaplessToggle: 'gaplessEnabled',
    crossfadeSlider: 'crossfadeDuration',
    replayGainModeSelect: 'replayGainMode',
    replayGainPreampSlider: 'replayGainPreampDb',
    replayGainPreventClippingToggle: 'replayGainPreventClipping',
    repeatModeSelect: 'repeatMode',
    shuffleDefaultToggle: 'shuffleDefault',
    resumeOnStartToggle: 'resumeOnStart',
    defaultVolumeSlider: 'defaultVolume',
    audioOutputSelect: 'audioOutput',
    directionSelect: 'direction',
    fontSizeSelect: 'fontSize',
    showAlbumArtToggle: 'showAlbumArt',
    autoScanToggle: 'autoScan',
    maxScanDepthSlider: 'maxScanDepth',
    autoActivatePluginsToggle: 'autoActivatePlugins',
    hotReloadToggle: 'hotReload',
    hookTimeoutSlider: 'hookTimeout',
    pluginMemorySlider: 'pluginMemory',
    aiRecommendationsToggle: 'aiRecommendations',
    discoveryModeToggle: 'discoveryMode',
    weightLike: 'weightLike',
    weightPlay: 'weightPlay',
    weightSkip: 'weightSkip',
    weightRepeat: 'weightRepeat',
    weightPlaylistAdd: 'weightPlaylistAdd',
    diversityBoostSlider: 'diversityBoost',
    stayInTrayToggle: 'stayInTray',
    trayNotificationToggle: 'trayNotification',
    autoUpdateToggle: 'autoUpdate',
    updateIntervalSelect: 'updateInterval',
    performanceModeToggle: 'performanceMode',
    debugLogsToggle: 'debugLogs'
};

const EQ_PRESETS = {
    flat: [0, 0, 0, 0, 0],
    rock: [4, 3, 1, 0, 3],
    pop: [3, 2, 1, 1, 2],
    classical: [2, 1, 0, 0, 2],
    bass: [6, 4, 1, 0, -1],
    treble: [-1, -1, 1, 3, 5],
    jazz: [2, 1, 0, 1, 2],
    electronic: [3, 2, 0, 1, 4]
};

function translate(key, language) {
    return window.translations?.[language]?.[key]
        || window.translations?.en?.[key]
        || key;
}

function getSettingsFromStore() {
    return window.settingsStore?.initialized
        ? window.settingsStore.getAll()
        : null;
}

function normalizeSettings(values = {}) {
    return {
        ...DEFAULT_SETTINGS,
        ...values,
        eq: Array.isArray(values.eq) ? values.eq : [...DEFAULT_SETTINGS.eq],
        formats: Array.isArray(values.formats) ? values.formats : [...DEFAULT_SETTINGS.formats]
    };
}

function controlValue(settings, id) {
    const eqMatch = /^eqSlider([0-4])$/.exec(id || '');
    if (eqMatch) return settings.eq?.[Number(eqMatch[1])] ?? 0;
    const key = CONTROL_SETTINGS[id];
    return key ? settings[key] : undefined;
}

function settingLabel(id, settings, language) {
    switch (id) {
        case 'crossfadeValueLabel': return `${settings.crossfadeDuration || 0} seconds`;
        case 'replayGainPreampLabel': return `${Number(settings.replayGainPreampDb) || 0} dB`;
        case 'defaultVolumeLabel': return `${settings.defaultVolume || 70}%`;
        case 'maxScanDepthLabel': return String(settings.maxScanDepth || 100);
        case 'hookTimeoutLabel': return `${settings.hookTimeout || 5000} ms`;
        case 'pluginMemoryLabel': return `${settings.pluginMemory || 64} MB`;
        case 'diversityBoostLabel': return Number(settings.diversityBoost ?? 0.85).toFixed(2);
        case 'updateIntervalLabel': {
            const interval = settings.updateInterval || 24;
            return `${interval}${interval === 168 ? ' hours (weekly)' : ' hours'}`;
        }
        case 'defaultScanPathDisplay': return settings.scanPath || translate('libraryScanPathNotSet', language);
        case 'dataPathDisplay': return settings.dataPath || translate('settingsUserData', language);
        case 'serverPortDisplay': return String(settings.serverPort || '');
        case 'weightLikeVal': return Number(settings.weightLike ?? 0.4).toFixed(2);
        case 'weightPlayVal': return Number(settings.weightPlay ?? 0.12).toFixed(2);
        case 'weightSkipVal': return Number(settings.weightSkip ?? 0.3).toFixed(2);
        case 'weightRepeatVal': return Number(settings.weightRepeat ?? 0.25).toFixed(2);
        case 'weightPlaylistAddVal': return Number(settings.weightPlaylistAdd ?? 0.15).toFixed(2);
        case 'settingsVersion': return settings.version || 'v1.6.0';
        default: {
            const eqMatch = /^eqVal([0-4])$/.exec(id || '');
            return eqMatch ? `${settings.eq?.[Number(eqMatch[1])] ?? 0}dB` : undefined;
        }
    }
}

export default function SettingsInteractions() {
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);
    const [language, setLanguage] = useState(localStorage.getItem('user_lang') === 'fa' ? 'fa' : 'en');
    const [activeSection, setActiveSection] = useState('playback');
    const [apiPort, setApiPort] = useState(null);
    const [dataPath, setDataPath] = useState('');
    const [version, setVersion] = useState('');
    const [availableVersion, setAvailableVersion] = useState('');
    const [saveStatus, setSaveStatus] = useState({ message: '', type: 'info' });
    const [toasts, setToasts] = useState([]);
    const [busy, setBusy] = useState(() => new Set());
    const toastId = useRef(0);

    const showToast = useCallback((message, type = 'info') => {
        const id = ++toastId.current;
        setToasts(current => [...current, { id, message, type }]);
        window.setTimeout(() => {
            setToasts(current => current.filter(toast => toast.id !== id));
        }, 3000);
    }, []);

    const resolveApiPort = useCallback(async () => {
        try {
            const electronPort = await window.electronAPI?.getServerPort?.();
            if (electronPort) return electronPort;
        } catch (error) {
            console.warn('Electron settings port lookup failed:', error);
        }
        for (const port of [3000, 3001, 3002, 3003, 3004]) {
            try {
                const response = await fetch(`http://127.0.0.1:${port}/api/health`);
                if (response.ok) return port;
            } catch (error) {
                console.debug(`Settings API probe failed on port ${port}:`, error.message);
            }
        }
        throw new Error('KORAI settings service is unavailable.');
    }, []);

    const apiFetch = useCallback((path, options) => {
        if (!apiPort) throw new Error('Settings service has not initialized.');
        return fetch(`http://127.0.0.1:${apiPort}${path.startsWith('/') ? path : `/${path}`}`, options);
    }, [apiPort]);

    useEffect(() => {
        let mounted = true;
        const initialize = async () => {
            try {
                const port = await resolveApiPort();
                if (!mounted) return;
                setApiPort(port);

                const stored = getSettingsFromStore();
                let loaded;
                if (stored) {
                    loaded = stored;
                } else {
                    const response = await fetch(`http://127.0.0.1:${port}/api/settings`);
                    if (!response.ok) throw new Error(`Settings load failed (${response.status}).`);
                    loaded = await response.json();
                }
                if (mounted) {
                    setSettings(normalizeSettings(loaded));
                    showToast(translate('settingsLoaded', language), 'success');
                }
            } catch (error) {
                console.error('Settings initialization failed:', error);
                if (mounted) {
                    setSettings(normalizeSettings());
                    showToast(translate('settingsDefaultLoading', language), 'info');
                }
            }

            try {
                const path = await window.electronAPI?.getDataPath?.();
                if (mounted && path) setDataPath(path);
                const appVersion = await window.electronAPI?.getAppVersion?.();
                if (mounted && appVersion) setVersion(`v${appVersion}`);
            } catch (error) {
                console.error('Settings metadata initialization failed:', error);
            }
        };
        initialize();
        return () => { mounted = false; };
    }, [resolveApiPort, showToast]);

    useEffect(() => {
        document.title = translate('settingsPageTitle', language);
    }, [language]);

    useEffect(() => {
        document.documentElement.dir = settings.direction || 'ltr';
        document.documentElement.lang = settings.direction === 'rtl' ? 'fa' : 'en';
        document.documentElement.style.fontSize = settings.fontSize === 'small'
            ? '13px'
            : settings.fontSize === 'large' ? '18px' : '15px';
        document.body.dir = settings.direction || 'ltr';
        document.body.classList.toggle('rtl', settings.direction === 'rtl');
        document.body.classList.toggle('ltr', settings.direction !== 'rtl');
        document.body.classList.toggle('performance-mode', Boolean(settings.performanceMode));
        if (settings.debugLogs) localStorage.setItem('korai_debug', 'true');
        else localStorage.removeItem('korai_debug');
    }, [settings.direction, settings.fontSize, settings.performanceMode, settings.debugLogs]);

    useEffect(() => {
        const handleStorage = event => {
            if (event.key === 'user_lang') {
                const nextLanguage = event.newValue === 'fa' ? 'fa' : 'en';
                setLanguage(nextLanguage);
                setSettings(current => ({ ...current, direction: nextLanguage === 'fa' ? 'rtl' : 'ltr' }));
            }
        };
        const handleLanguageChanged = event => {
            if (event.detail?.lang) {
                const nextLanguage = event.detail.lang === 'fa' ? 'fa' : 'en';
                setLanguage(nextLanguage);
                setSettings(current => ({ ...current, direction: nextLanguage === 'fa' ? 'rtl' : 'ltr' }));
            }
        };
        const handleSettingsLoaded = event => {
            if (event.detail?.settings) {
                setSettings(current => normalizeSettings({ ...current, ...event.detail.settings }));
            }
        };
        const unsubscribe = window.settingsStore?.subscribeAll?.((key, value) => {
            setSettings(current => normalizeSettings({ ...current, [key]: value }));
        });
        const handleKeyDown = event => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
                event.preventDefault();
                saveSettings();
            } else if (event.key === 'Escape') {
                window.history.length > 1 ? window.history.back() : window.location.assign('index.html');
            }
        };

        window.addEventListener('storage', handleStorage);
        window.addEventListener('language-changed', handleLanguageChanged);
        window.addEventListener('settings-loaded', handleSettingsLoaded);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('storage', handleStorage);
            window.removeEventListener('language-changed', handleLanguageChanged);
            window.removeEventListener('settings-loaded', handleSettingsLoaded);
            document.removeEventListener('keydown', handleKeyDown);
            if (typeof unsubscribe === 'function') unsubscribe();
        };
    });

    const updateSetting = (key, value) => {
        setSettings(current => ({ ...current, [key]: value }));
    };

    const runBusyAction = async (id, action) => {
        setBusy(current => new Set(current).add(id));
        try {
            await action();
        } finally {
            setBusy(current => {
                const next = new Set(current);
                next.delete(id);
                return next;
            });
        }
    };

    const saveSettings = async () => {
        try {
            const updates = { ...settings, formats: [...(settings.formats || [])] };
            if (window.settingsStore?.initialized) {
                window.settingsStore.setMultiple(updates);
                await window.settingsStore.save();
            } else {
                const response = await apiFetch('/api/settings', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updates)
                });
                if (!response.ok) throw new Error(`Settings save failed (${response.status}).`);
            }
            setSettings(updates);
            const languageCode = updates.direction === 'rtl' ? 'fa' : 'en';
            await window.electronAPI?.trayLanguageChanged?.(languageCode);
            await window.electronAPI?.setPlaybackSettings?.({
                gapless: updates.gaplessEnabled,
                crossfade: updates.crossfadeDuration
            });
            setSaveStatus({ message: translate('settingsSaveStatus', language), type: 'success' });
            showToast(translate('settingsToastSuccess', language), 'success');
            window.setTimeout(() => setSaveStatus({ message: '', type: 'info' }), 3000);
        } catch (error) {
            console.error('Settings save failed:', error);
            setSaveStatus({ message: `${translate('settingsSaveFailed', language)}: ${error.message}`, type: 'error' });
            showToast(`${translate('settingsToastError', language)}${error.message}`, 'error');
        }
    };

    const selectScanPath = async () => {
        if (!window.electronAPI?.selectAudioFolder) {
            throw new Error(translate('librarySelectFolder', language) + ' not available');
        }
        const paths = await window.electronAPI.selectAudioFolder();
        if (!paths?.length) return;
        updateSetting('scanPath', paths[0]);
        showToast(`${translate('libraryScanPath', language)} updated`, 'success');
    };

    const backupLibrary = async () => {
        if (!window.electronAPI?.backupLibrary) throw new Error('Backup is only available in the desktop app.');
        const result = await window.electronAPI.backupLibrary();
        if (result) showToast(translate('libraryBackupCreated', language), 'success');
    };

    const restoreLibrary = async () => {
        if (!window.electronAPI?.restoreLibraryBackup) throw new Error('Restore is only available in the desktop app.');
        if (!window.confirm(translate('libraryBackupRestoreConfirm', language))) return;
        if (window.settingsStore?.initialized) await window.settingsStore.save();
        const result = await window.electronAPI.restoreLibraryBackup();
        if (result) {
            const loaded = window.settingsStore?.initialized && window.settingsStore.reload
                ? await window.settingsStore.reload()
                : getSettingsFromStore();
            if (loaded) setSettings(current => ({ ...current, ...loaded }));
            showToast(
                translate('libraryBackupRestored', language)
                    .replace('{tracks}', Number(result.tracks) || 0)
                    .replace('{playlists}', Number(result.playlists) || 0),
                'success'
            );
        }
    };

    const clearCache = async () => {
        if (!window.confirm(`${translate('systemClearCache', language)}?\n${translate('settingsResetConfirm2', language)}`)) return;
        const response = await apiFetch('/api/settings/clear-cache', { method: 'POST' });
        if (!response.ok) throw new Error(translate('settingsCacheClearFailed', language));
        showToast(translate('settingsCacheCleared', language), 'success');
    };

    const checkUpdates = async () => {
        if (!window.electronAPI?.checkUpdateStatus) {
            throw new Error(translate('settingsUpdateUnavailable', language));
        }
        const status = await window.electronAPI?.checkUpdateStatus?.({ manual: true });
        if (status?.hasUpdate) {
            setAvailableVersion(`v${status.latestVersion}`);
            showToast(`${translate('updateAvailable', language)}: v${status.latestVersion}`, 'success');
        } else {
            showToast(status?.currentVersion
                ? `${translate('noUpdates', language)} (v${status.currentVersion})`
                : translate('noUpdates', language), 'success');
        }
    };

    const resetSettings = async () => {
        if (!window.confirm(translate('settingsResetConfirm', language))) return;
        if (!window.confirm(translate('settingsResetConfirm2', language))) return;
        if (window.settingsStore?.initialized) {
            const success = await window.settingsStore.reset();
            if (!success) throw new Error('Settings reset failed.');
            setSettings(normalizeSettings(window.settingsStore.getAll()));
        } else {
            const response = await apiFetch('/api/settings/reset', { method: 'POST' });
            if (!response.ok) throw new Error(`Settings reset failed (${response.status}).`);
            const result = await response.json();
            setSettings(normalizeSettings(result.settings || {}));
        }
        showToast(translate('settingsResetSuccess', language), 'success');
    };

    const actions = {
        selectScanPathBtn: selectScanPath,
        backupLibraryBtn: backupLibrary,
        restoreLibraryBackupBtn: restoreLibrary,
        clearCacheBtn: clearCache,
        checkUpdateBtn: checkUpdates,
        resetAllBtn: resetSettings,
        openDataDirBtn: async () => {
            const path = dataPath || await window.electronAPI?.getDataPath?.();
            if (!path || !window.electronAPI?.openFolder) throw new Error(translate('notificationDataPathUnavailable', language));
            await window.electronAPI.openFolder(path);
        }
    };

    const handleClick = event => {
        const target = event.target.closest('button, .nav-item, .format-tag');
        if (!target) return;
        if (target.matches('.nav-item[data-section]')) {
            setActiveSection(target.dataset.section);
            document.querySelector('.settings-content')?.scrollTo(0, 0);
        } else if (target.id === 'backToPlayerBtn') {
            window.history.length > 1 ? window.history.back() : window.location.assign('index.html');
        } else if (target.id === 'saveSettingsBtn') {
            saveSettings();
        } else if (target.matches('.eq-preset-btn')) {
            const values = EQ_PRESETS[target.dataset.preset];
            if (values) updateSetting('eq', values);
        } else if (target.matches('.format-tag')) {
            const format = target.dataset.format;
            updateSetting('formats', settings.formats.includes(format)
                ? settings.formats.filter(item => item !== format)
                : [...settings.formats, format]);
        } else if (actions[target.id]) {
            runBusyAction(target.id, actions[target.id]).catch(error => {
                console.error(`Settings action ${target.id} failed:`, error);
                showToast(error.message || translate('settingsToastError', language), 'error');
            });
        }
    };

    const handleChange = event => {
        const { id, type, checked, value } = event.target;
        const eqMatch = /^eqSlider([0-4])$/.exec(id || '');
        const key = eqMatch ? 'eq' : CONTROL_SETTINGS[id];
        if (!key) return;
        const nextValue = eqMatch
            ? settings.eq.map((band, index) => index === Number(eqMatch[1]) ? Number(value) : band)
            : type === 'checkbox'
                ? checked
                : event.target.matches('input[type="range"]') || type === 'number'
                    ? Number(value)
                    : value;
        updateSetting(key, nextValue);
    };

    const bindTree = node => {
        if (Array.isArray(node)) {
            return node.map((child, index) => {
                const boundChild = bindTree(child);
                return React.isValidElement(boundChild) && boundChild.key === null
                    ? React.cloneElement(boundChild, { key: `settings-child-${index}` })
                    : boundChild;
            });
        }
        if (!React.isValidElement(node)) return node;
        const props = { ...node.props };
        const id = props.id;
        const sectionId = props['data-section'];

        if (props['data-translate']) {
            const translation = translate(props['data-translate'], language);
            const children = React.Children.toArray(props.children);
            const hasElement = children.some(React.isValidElement);
            if (!hasElement) props.children = translation;
            else {
                let replaced = false;
                props.children = children.map(child => {
                    if (typeof child === 'string' && child.trim() && !replaced) {
                        replaced = true;
                        return translation;
                    }
                    return bindTree(child);
                });
            }
        } else if (props.children !== undefined) {
            props.children = bindTree(props.children);
        }
        if (props['data-translate-placeholder']) {
            props.placeholder = translate(props['data-translate-placeholder'], language);
        }
        if (props['data-translate-title']) {
            props.title = translate(props['data-translate-title'], language);
        }
        if (id === 'settingsContent') props.onScroll = undefined;
        if (id && controlValue(settings, id) !== undefined) {
            const value = controlValue(settings, id);
            if (node.type === 'input' && node.props.type === 'checkbox') props.checked = Boolean(value);
            else props.value = value;
            delete props.defaultChecked;
            delete props.defaultValue;
            props.onChange = handleChange;
        }
        if (id && /^eqSlider[0-4]$/.test(id)) {
            props.value = settings.eq[Number(id.slice(-1))] ?? 0;
            delete props.defaultValue;
            props.onChange = handleChange;
        }
        if (props.className?.split(' ').includes('settings-section')) {
            const section = id?.replace('section-', '');
            props.className = `settings-section${section === activeSection ? ' active' : ''}`;
        }
        if (props.className?.split(' ').includes('nav-item') && sectionId) {
            props.className = `nav-item${sectionId === activeSection ? ' active' : ''}`;
            props.onClick = handleClick;
        }
        if (props.className?.split(' ').includes('format-tag')) {
            props.className = `format-tag${settings.formats.includes(props['data-format']) ? ' active' : ''}`;
            props.onClick = handleClick;
        }
        if (props.className?.split(' ').includes('eq-preset-btn')) {
            const preset = EQ_PRESETS[props['data-preset']];
            const active = preset && preset.every((band, index) => band === settings.eq[index]);
            props.className = `eq-preset-btn${active ? ' active' : ''}`;
            props.onClick = handleClick;
        }
        if (id === 'backToPlayerBtn' || id === 'saveSettingsBtn' || actions[id]) {
            props.onClick = handleClick;
            if (busy.has(id)) props.disabled = true;
        }
        if (id === 'saveStatus') {
            props.className = `save-status ${saveStatus.type}`;
            props.children = saveStatus.message;
        }
        if (id === 'dataPathDisplay') props.children = dataPath || translate('settingsUserData', language);
        if (id === 'serverPortDisplay') props.children = apiPort || '3000';
        if (id === 'settingsVersion') props.children = version || 'v1.6.0';
        if (id === 'currentVersionDisplay') {
            props.children = version
                ? React.createElement(
                    React.Fragment,
                    null,
                    version,
                    availableVersion && React.createElement(React.Fragment, null, ' → ', React.createElement('strong', null, availableVersion))
                )
                : props.children;
        }
        if (id) {
            const label = settingLabel(id, settings, language);
            if (label !== undefined) props.children = label;
        }
        if (id === 'toastContainer') {
            props.children = toasts.map(toast => React.createElement(
                'div',
                { key: toast.id, className: `toast ${toast.type}` },
                toast.message
            ));
        }
        if (props.value !== undefined && node.props.defaultValue !== undefined) props.defaultValue = undefined;
        if (props.checked !== undefined && node.props.defaultChecked !== undefined) props.defaultChecked = undefined;
        if (node.type === 'button' && !props.onClick && id !== 'backToPlayerBtn') {
            props.onClick = handleClick;
        }
        return React.cloneElement(node, props);
    };

    return (
        <div id="koraiSettingsView" style={{ display: 'contents' }}>
            {bindTree(SettingsPage())}
        </div>
    );
}
