import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PluginsPage } from '../pages/PluginsPage.jsx';

function translate(key, language) {
    return window.translations?.[language]?.[key]
        || window.translations?.en?.[key]
        || key;
}

async function resolveApiBase() {
    try {
        const port = await window.electronAPI?.getServerPort?.();
        if (port) return `http://localhost:${port}`;
    } catch (error) {
        console.warn('Electron plugin service lookup failed:', error);
    }

    if (window.location.protocol.startsWith('http')) return window.location.origin;
    for (const port of [3000, 3001, 3002, 3003, 3004, 3005, 3006, 3007, 3008, 3009, 3010]) {
        try {
            const response = await fetch(`http://127.0.0.1:${port}/api/plugins`);
            if (response.ok) return `http://127.0.0.1:${port}`;
        } catch (error) {
            console.debug(`Plugin API probe failed on port ${port}:`, error.message);
        }
    }
    throw new Error('KORAI plugin service is unavailable.');
}

function PluginCard({ plugin, language, onToggle, onDetails, onUninstall, busy }) {
    const enabled = Boolean(plugin.enabled);
    const builtin = Boolean(plugin.builtin);
    return (
        <div className="plugin-card">
            <div className="plugin-header">
                <div className="plugin-icon"><i className="fa-solid fa-plug" /></div>
                <div className="plugin-info">
                    <div className="plugin-name">{plugin.name}</div>
                    <div className="plugin-version">v{plugin.version}</div>
                    <div className="plugin-id">{plugin.id}</div>
                </div>
            </div>
            <div className="plugin-badges">
                <span className={`badge ${enabled ? 'badge-enabled' : 'badge-disabled'}`}>
                    {translate(enabled ? 'pluginEnabled' : 'pluginDisabled', language)}
                </span>
                {plugin.running && <span className="badge badge-running">{translate('pluginRunningBadge', language)}</span>}
                {builtin && <span className="badge badge-builtin">{translate('pluginBuiltin', language)}</span>}
            </div>
            <div className="plugin-description">
                {plugin.description || translate('pluginNoDescription', language)}
            </div>
            <div className="plugin-actions">
                <button
                    className="action-btn action-primary"
                    type="button"
                    disabled={builtin || busy}
                    title={builtin ? 'Built-in plugin cannot be disabled' : undefined}
                    onClick={() => onToggle(plugin)}
                >
                    <i className={`fa-solid ${enabled ? 'fa-toggle-on' : 'fa-toggle-off'}`} />
                    {enabled
                        ? translate(builtin ? 'pluginEnabled' : 'pluginDisable', language)
                        : translate(builtin ? 'pluginDisabled' : 'pluginEnable', language)}
                </button>
                <button className="action-btn" type="button" onClick={() => onDetails(plugin)}>
                    <i className="fa-solid fa-info-circle" /> <span>{translate('pluginDetails', language)}</span>
                </button>
                <button
                    className="action-btn action-danger"
                    type="button"
                    disabled={builtin || busy}
                    title={builtin ? 'Built-in plugin cannot be uninstalled' : undefined}
                    onClick={() => onUninstall(plugin)}
                >
                    <i className="fa-solid fa-trash" /> <span>{translate('pluginUninstall', language)}</span>
                </button>
            </div>
        </div>
    );
}

function PerformanceModal({ data, language, onClose }) {
    const summary = data.summary || {};
    const stats = data.pluginStats || [];
    return (
        <div className="modal-overlay" onClick={event => event.target === event.currentTarget && onClose()}>
            <div className="modal-container" style={{ maxWidth: '700px', maxHeight: '80vh', overflowY: 'auto' }}>
                <div className="modal-header">{translate('pluginPerfDashboard', language)}</div>
                <div className="modal-body">
                    <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
                        <div><strong>{translate('pluginTotalHooks', language)}:</strong> {summary.totalHooksCalled || 0}</div>
                        <div><strong>{translate('pluginErrors', language)}:</strong> {summary.totalErrors || 0}</div>
                        <div><strong>{translate('pluginAvgTime', language)}:</strong> {summary.avgTimePerHook || 0}ms</div>
                    </div>
                    <h4 style={{ marginBottom: '12px' }}>{translate('pluginStats', language)}</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                <th>{translate('pluginName', language)}</th>
                                <th>{translate('pluginCalls', language)}</th>
                                <th>{translate('pluginErrors', language)}</th>
                                <th>{translate('pluginAvg', language)}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.map((stat, index) => (
                                <tr key={`${stat.pluginId || 'plugin'}-${index}`}>
                                    <td>{stat.pluginId || ''}</td>
                                    <td>{stat.totalHooks || 0}</td>
                                    <td style={{ color: '#ff5a7a' }}>{stat.errorCount || 0}</td>
                                    <td>{Number(stat.avgExecutionTime || 0).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="modal-footer">
                    <button className="action-btn" type="button" onClick={onClose}>{translate('close', language)}</button>
                </div>
            </div>
        </div>
    );
}

export default function PluginsInteractions() {
    const [plugins, setPlugins] = useState([]);
    const [language, setLanguage] = useState(localStorage.getItem('user_lang') === 'fa' ? 'fa' : 'en');
    const [apiBase, setApiBase] = useState('');
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState('all');
    const [activeTab, setActiveTab] = useState('installed');
    const [performance, setPerformance] = useState(null);
    const [notification, setNotification] = useState(null);
    const [busyPluginId, setBusyPluginId] = useState('');
    const [loading, setLoading] = useState(true);
    const fileInput = useRef(null);

    const notify = useCallback((message, type = 'info') => {
        setNotification({ message, type });
        window.setTimeout(() => setNotification(null), 3000);
    }, []);

    const loadPlugins = useCallback(async (base = apiBase) => {
        if (!base) return;
        try {
            const response = await fetch(`${base}/api/plugins`);
            if (!response.ok) throw new Error(`Plugin list request failed (${response.status}).`);
            const data = await response.json();
            setPlugins(Array.isArray(data.plugins) ? data.plugins : []);
        } catch (error) {
            console.error('Plugin loading failed:', error);
            setPlugins([]);
            notify(translate('pluginLoadingFailed', language), 'error');
        } finally {
            setLoading(false);
        }
    }, [apiBase, language, notify]);

    useEffect(() => {
        let mounted = true;
        resolveApiBase().then(base => {
            if (!mounted) return;
            setApiBase(base);
            loadPlugins(base);
        }).catch(error => {
            console.error('Plugin API initialization failed:', error);
            setLoading(false);
            notify(error.message, 'error');
        });
        return () => { mounted = false; };
    }, []);

    useEffect(() => {
        const handleStorage = event => {
            if (event.key === 'user_lang') setLanguage(event.newValue === 'fa' ? 'fa' : 'en');
        };
        window.addEventListener('storage', handleStorage);
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
        document.title = translate('pluginPageTitle', language);
        return () => window.removeEventListener('storage', handleStorage);
    }, [language]);

    const runRequest = async (plugin, action, method = 'POST') => {
        const response = await fetch(`${apiBase}/api/plugins/${encodeURIComponent(plugin.id)}${action}`, { method });
        if (!response.ok) {
            const payload = await response.json().catch(() => ({}));
            if (payload.error === 'missing_permissions' && payload.missing) {
                throw new Error(`${translate('pluginMissingPermissions', language)}: ${payload.missing.join(', ')}`);
            }
            throw new Error(payload.message || payload.error || 'Plugin operation failed.');
        }
        return response;
    };

    const togglePlugin = async plugin => {
        try {
            await runRequest(plugin, plugin.enabled ? '/disable' : '/enable');
            notify(translate(plugin.enabled ? 'pluginDisabled' : 'pluginEnabled', language), 'success');
            await loadPlugins();
        } catch (error) {
            notify(`${translate('pluginToggleFailed', language)}: ${error.message}`, 'error');
        }
    };

    const uninstallPlugin = async plugin => {
        if (plugin.builtin) {
            notify(translate('pluginBuiltinCantUninstall', language), 'error');
            return;
        }
        if (!window.confirm(translate('pluginUninstallConfirm', language))) return;
        setBusyPluginId(plugin.id);
        try {
            await runRequest(plugin, '', 'DELETE');
            notify(translate('pluginUninstallSuccess', language), 'success');
            await loadPlugins();
        } catch (error) {
            notify(`${translate('pluginUninstallFailed', language)}: ${error.message}`, 'error');
        } finally {
            setBusyPluginId('');
        }
    };

    const installPlugin = async file => {
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        try {
            notify(translate('pluginInstalling', language), 'info');
            const response = await fetch(`${apiBase}/api/plugins/install`, { method: 'POST', body: formData });
            if (!response.ok) {
                const payload = await response.json().catch(() => ({}));
                throw new Error(payload.error || 'Installation failed.');
            }
            notify(translate('pluginInstallSuccess', language), 'success');
            await loadPlugins();
        } catch (error) {
            notify(`${translate('pluginInstallFailed', language)}: ${error.message}`, 'error');
        } finally {
            if (fileInput.current) fileInput.current.value = '';
        }
    };

    const showPerformance = async () => {
        setActiveTab('performance');
        try {
            const response = await fetch(`${apiBase}/api/plugins/performance`);
            if (!response.ok) throw new Error(`Performance request failed (${response.status}).`);
            setPerformance(await response.json());
        } catch (error) {
            setActiveTab('installed');
            notify(`${translate('pluginPerfFailed', language)}: ${error.message}`, 'error');
        }
    };

    const visiblePlugins = plugins.filter(plugin => {
        const searchMatches = String(plugin.name || '').toLowerCase().includes(query.toLowerCase())
            || String(plugin.id || '').toLowerCase().includes(query.toLowerCase());
        const filterMatches = filter === 'all'
            || (filter === 'enabled' && plugin.enabled)
            || (filter === 'disabled' && !plugin.enabled);
        return searchMatches && filterMatches;
    });

    const handleClick = event => {
        const target = event.target.closest('button, .nav-item, .filter-chip');
        if (!target) return;
        if (target.dataset.tab === 'installed') {
            setActiveTab('installed');
            setPerformance(null);
            loadPlugins();
        } else if (target.dataset.tab === 'performance') {
            showPerformance();
        } else if (target.dataset.filter) {
            setFilter(target.dataset.filter);
        } else if (target.id === 'backToPlayerBtn') {
            if (window.history.length > 1) window.history.back();
            else window.close();
        } else if (target.id === 'installPluginBtn') {
            fileInput.current?.click();
        }
    };

    const bindTree = node => {
        if (Array.isArray(node)) {
            return node.map((child, index) => {
                const bound = bindTree(child);
                return React.isValidElement(bound) && bound.key === null
                    ? React.cloneElement(bound, { key: `plugins-child-${index}` })
                    : bound;
            });
        }
        if (!React.isValidElement(node)) return node;
        const props = { ...node.props };
        const id = props.id;
        if (props['data-translate']) {
            const translated = translate(props['data-translate'], language);
            const children = React.Children.toArray(props.children);
            const containsElement = children.some(React.isValidElement);
            if (!containsElement) props.children = translated;
            else {
                let replaced = false;
                props.children = children.map(child => {
                    if (typeof child === 'string' && child.trim() && !replaced) {
                        replaced = true;
                        return translated;
                    }
                    return bindTree(child);
                });
            }
        } else if (props.children !== undefined) props.children = bindTree(props.children);
        if (props['data-translate-placeholder']) {
            props.placeholder = translate(props['data-translate-placeholder'], language);
        }
        if (props['data-translate-title']) props.title = translate(props['data-translate-title'], language);

        if (id === 'pluginContainer') {
            props.children = activeTab === 'performance'
                ? null
                : loading
                ? React.createElement('div', { className: 'empty-state' }, translate('pluginLoading', language))
                : visiblePlugins.length
                    ? visiblePlugins.map(plugin => React.createElement(PluginCard, {
                        key: plugin.id,
                        plugin,
                        language,
                        onToggle: togglePlugin,
                        onDetails: item => window.alert(
                            `${translate('pluginName', language)}: ${item.name}\n${translate('pluginId', language)}: ${item.id}\n${translate('pluginVersion', language)}: ${item.version}\n${translate('pluginPath', language)}: ${item.path || 'N/A'}`
                        ),
                        onUninstall: uninstallPlugin,
                        busy: busyPluginId === plugin.id
                    }))
                    : React.createElement('div', { className: 'empty-state' },
                        React.createElement('i', { className: 'fa-solid fa-puzzle-piece' }),
                        React.createElement('h3', null, translate('pluginNoPlugins', language)),
                        React.createElement('p', null, translate('pluginInstallHint', language)));
        }
        if (id === 'statTotal') props.children = plugins.length;
        if (id === 'statActive') props.children = plugins.filter(plugin => plugin.enabled).length;
        if (id === 'statRunning') props.children = plugins.filter(plugin => plugin.running).length;
        if (id === 'pluginSearch') {
            props.value = query;
            props.onChange = event => setQuery(event.target.value);
            props.defaultValue = undefined;
        }
        if (id === 'statsGrid' || node.type === 'div' && props.className === 'toolbar') {
            props.style = { ...props.style, display: activeTab === 'performance' ? 'none' : undefined };
        }
        if (props['data-filter']) {
            props.className = `filter-chip${filter === props['data-filter'] ? ' active' : ''}`;
            props.onClick = handleClick;
        }
        if (props['data-tab']) {
            props.className = `${props.className || 'nav-item'}${activeTab === props['data-tab'] ? ' active' : ''}`;
            props.onClick = handleClick;
        }
        if (id === 'backToPlayerBtn' || id === 'installPluginBtn') props.onClick = handleClick;
        return React.cloneElement(node, props);
    };

    return (
        <>
            {bindTree(PluginsPage())}
            <input
                ref={fileInput}
                type="file"
                accept=".zip"
                hidden
                onChange={event => installPlugin(event.target.files?.[0])}
            />
            {activeTab === 'performance' && !performance && (
                <div className="empty-state" role="status">{translate('pluginLoadingPerf', language)}</div>
            )}
            {performance && activeTab === 'performance' && (
                <PerformanceModal data={performance} language={language} onClose={() => {
                    setPerformance(null);
                    setActiveTab('installed');
                }} />
            )}
            {busyPluginId && (
                <div className="plugin-action-overlay" style={{
                    position: 'fixed', inset: 0, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', background: 'rgba(0,0,0,0.35)', zIndex: 10050
                }}>
                    <div id="plugin-action-overlay-inner" style={{
                        background: 'linear-gradient(180deg,#121217,#0c0c10)', padding: '14px 18px',
                        borderRadius: '10px', color: '#e6fdf7', fontWeight: 700,
                        boxShadow: '0 8px 30px rgba(0,0,0,0.6)'
                    }}>{translate('pluginUninstalling', language)}</div>
                </div>
            )}
            {notification && (
                <div className={`toast-notification ${notification.type}`} role="status" style={{
                    borderLeftColor: notification.type === 'success'
                        ? '#1db954'
                        : notification.type === 'error' ? '#ff2a5f' : '#00ffd5'
                }}>
                    <span>{notification.message}</span>
                </div>
            )}
        </>
    );
}
