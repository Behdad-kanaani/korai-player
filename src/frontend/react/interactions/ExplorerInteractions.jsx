import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ExplorerPage } from '../pages/ExplorerPage.jsx';

const STORAGE_LIKED_IDS = 'korai_explorer_likes';
const STORAGE_LIKED_ITEMS = 'korai_liked_items';
const FILTERS = [
    { id: 'songs', label: 'explorerSongs', icon: 'fa-music' },
    { id: 'albums', label: 'explorerAlbums', icon: 'fa-compact-disc' },
    { id: 'artists', label: 'explorerArtists', icon: 'fa-microphone' },
    { id: 'playlists', label: 'explorerPlaylists', icon: 'fa-list' }
];

function readStoredArray(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(value) ? value : [];
    } catch (error) {
        console.warn(`Explorer ignored invalid stored favorites for "${key}".`, error);
        return [];
    }
}

function translate(key, language, values = {}) {
    let text = window.translations?.[language]?.[key] || window.translations?.en?.[key] || key;
    for (const [name, replacement] of Object.entries(values)) {
        text = text.replaceAll(`{${name}}`, String(replacement));
    }
    return text;
}

function translatedCount(key, count, language) {
    const text = translate(key, language);
    const marker = '{count}';
    const index = text.indexOf(marker);
    if (index === -1) return text;
    return (
        <>
            {text.slice(0, index)}<strong>{count}</strong>{text.slice(index + marker.length)}
        </>
    );
}

function safeUrl(value, base = window.location.href) {
    if (!value) return '';
    try {
        const url = new URL(String(value), base);
        return ['http:', 'https:', 'blob:'].includes(url.protocol)
            || (url.protocol === 'data:' && /^data:image\//i.test(String(value)))
            ? url.href
            : '';
    } catch {
        return '';
    }
}

function Card({ item, language, liked, onLike, onImport }) {
    const [imageFailed, setImageFailed] = useState(false);
    const title = String(item.title || translate('explorerUnknownTrack', language));
    const subtitle = String(item.subtitle || '');
    const thumbnail = imageFailed ? '' : safeUrl(item.thumbnail);
    const preview = safeUrl(item.url);
    const duration = Number(item.duration);
    return (
        <div className="track-card" data-track-id={item.id}>
            <div className="card-img-wrapper">
                {thumbnail
                    ? <img src={thumbnail} alt={title} loading="lazy" onError={() => setImageFailed(true)} />
                    : <i className="fa-solid fa-music fallback-icon" />}
                <div className="card-overlay">
                    <button
                        className="btn-play-circle"
                        type="button"
                        disabled={!preview}
                        title={translate('explorerPlayPreview', language)}
                        aria-label={translate('explorerPlayPreview', language)}
                        onClick={() => preview && window.open(preview, '_blank', 'noopener,noreferrer')}
                    >
                        <i className="fa-solid fa-play" />
                    </button>
                </div>
            </div>
            <div className="card-content">
                <div className="card-title" title={title}>{title}</div>
                <div className="card-subtitle" title={subtitle}>
                    {subtitle || translate('explorerUnknownArtist', language)}
                </div>
                <div className="card-badges">
                    <span className="badge">{item.type || translate('explorerSongs', language)}</span>
                    {Number.isFinite(duration) && duration > 0 && (
                        <span className="badge">
                            <i className="fa-regular fa-clock" /> {Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}
                        </span>
                    )}
                </div>
                <div className="card-actions">
                    <button
                        className={`action-btn btn-like${liked ? ' liked' : ''}`}
                        type="button"
                        aria-pressed={liked}
                        onClick={() => onLike(item)}
                    >
                        <i className={`fa-${liked ? 'solid' : 'regular'} fa-heart`} />
                        {liked ? translate('explorerSaved', language) : translate('explorerSave', language)}
                    </button>
                    <button className="action-btn btn-import" type="button" onClick={() => onImport(item)}>
                        <i className="fa-solid fa-cloud-arrow-down" /> {translate('explorerImport', language)}
                    </button>
                </div>
            </div>
        </div>
    );
}

function EmptyState({ icon, title, description, className = '' }) {
    return (
        <div className={`empty-state ${className}`}>
            <i className={`fa-solid ${icon}`} />
            <h3>{title}</h3>
            {description && <p>{description}</p>}
        </div>
    );
}

function ExplorerToast({ item }) {
    const icons = { success: 'fa-check-circle', error: 'fa-circle-exclamation', info: 'fa-info-circle' };
    return (
        <div className={`toast ${item.type}`} role={item.type === 'error' ? 'alert' : 'status'}>
            <i className={`fa-solid ${icons[item.type] || icons.info}`} /> <span>{item.message}</span>
        </div>
    );
}

function MusicDelModal({ queries, language, apiBase, notify }) {
    const [results, setResults] = useState({});
    const [busyUrl, setBusyUrl] = useState('');
    const queryVersion = useRef(0);

    useEffect(() => {
        if (!queries.length) return undefined;
        const version = ++queryVersion.current;
        const controllers = queries.map(() => new AbortController());
        setResults({});
        queries.forEach(async (query, index) => {
            try {
                const response = await fetch(`${apiBase}/api/search/musicdel`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ query: query.query }),
                    signal: controllers[index].signal
                });
                if (!response.ok) throw new Error(translate('explorerServerResponseError', language, { status: response.status }));
                const data = await response.json();
                if (version === queryVersion.current) {
                    setResults(current => ({ ...current, [index]: { items: Array.isArray(data.results) ? data.results.slice(0, 12) : [] } }));
                }
            } catch (error) {
                if (error.name !== 'AbortError' && version === queryVersion.current) {
                    setResults(current => ({ ...current, [index]: { error: error.message } }));
                }
            }
        });
        return () => controllers.forEach(controller => controller.abort());
    }, [apiBase, language, queries]);

    const download = async item => {
        const originalUrl = safeUrl(item.url);
        if (!originalUrl) return;
        setBusyUrl(originalUrl);
        try {
            const proxyResponse = await fetch(`${apiBase}/api/proxy/musicdel`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: originalUrl })
            });
            if (!proxyResponse.ok) throw new Error(translate('explorerDownloadPageFailed', language, { status: proxyResponse.status }));
            const page = new DOMParser().parseFromString(await proxyResponse.text(), 'text/html');
            const candidates = Array.from(page.querySelectorAll('.dls a[href*=".mp3"]')).map(anchor => {
                const raw = anchor.getAttribute('href');
                if (!raw) return null;
                const url = safeUrl(raw, 'https://musicdel.ir/');
                return url ? { url, text: anchor.textContent } : null;
            }).filter(Boolean);
            const best = candidates.find(item => /320|عالی/.test(`${item.text} ${item.url}`))
                || candidates.find(item => /128|خوب/.test(`${item.text} ${item.url}`))
                || candidates[0];
            if (!best) throw new Error(translate('explorerDownloadLinkMissing', language));

            const importResponse = await fetch(`${apiBase}/api/tracks/import-from-url`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: best.url, title: `${item.title || ''} - ${item.subtitle || ''}` })
            });
            if (!importResponse.ok) {
                const error = await importResponse.json().catch(() => ({}));
                throw new Error(error.error || translate('explorerAddTrackFailed', language));
            }
            const imported = await importResponse.json();
            notify(`"${imported.track?.title || item.title}" ${translate('explorerAddedLibrary', language)}`, 'success');
            window.loadTracks?.();
        } catch (error) {
            console.error('MusicDel import failed:', error);
            notify(error.message || translate('explorerImportError', language), 'error');
        } finally {
            setBusyUrl('');
        }
    };

    return (
        <div className="musicdel-columns">
            {queries.map((query, index) => {
                const column = results[index];
                return (
                    <div className="musicdel-column" key={`${query.query}-${index}`}>
                        <div className="musicdel-column-header">
                            <div><i className={`fa-solid ${query.icon}`} /> {query.label}</div>
                            <span className="query-badge" title={query.query}>{query.query}</span>
                        </div>
                        <div className="musicdel-column-results">
                            {!column && <div className="loading-spinner-small"><i className="fa-solid fa-circle-notch" />{translate('explorerSearchDatabase', language)}</div>}
                            {column?.error && <div className="empty-column">{translate('explorerSearchFailed', language)}<div>{column.error}</div></div>}
                            {column && !column.error && column.items.length === 0 && <div className="empty-column">{translate('explorerNoResultsInColumn', language)}</div>}
                            {column?.items?.map((item, itemIndex) => (
                                <div className="md-result-mini" key={`${item.url || item.title}-${itemIndex}`}>
                                    <div className="mini-thumb">
                                        {safeUrl(item.thumbnail)
                                            ? <img src={safeUrl(item.thumbnail)} alt={item.title || ''} />
                                            : <i className="fa-solid fa-music" />}
                                    </div>
                                    <div className="mini-info">
                                        <div className="mini-title" title={item.title}>{item.title}</div>
                                        <div className="mini-artist" title={item.subtitle}>{item.subtitle}</div>
                                    </div>
                                    <button className="mini-download-btn" type="button" disabled={!item.url || Boolean(busyUrl)} onClick={() => download(item)}>
                                        {busyUrl === safeUrl(item.url) ? translate('explorerDownloading', language) : translate('explorerImport', language)}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default function ExplorerInteractions() {
    const [language, setLanguage] = useState(localStorage.getItem('user_lang') === 'fa' ? 'fa' : 'en');
    const [apiBase, setApiBase] = useState('');
    const [activeTab, setActiveTab] = useState('search');
    const [filter, setFilter] = useState('songs');
    const [query, setQuery] = useState('');
    const [lastQuery, setLastQuery] = useState('');
    const [searchResults, setSearchResults] = useState(null);
    const [discoverResults, setDiscoverResults] = useState(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [discoverLoading, setDiscoverLoading] = useState(false);
    const [likedItems, setLikedItems] = useState(() => readStoredArray(STORAGE_LIKED_ITEMS));
    const [likedIds, setLikedIds] = useState(() => new Set(readStoredArray(STORAGE_LIKED_IDS).map(String)));
    const [toasts, setToasts] = useState([]);
    const [musicDelQueries, setMusicDelQueries] = useState([]);
    const searchController = useRef(null);
    const searchVersion = useRef(0);
    const discoverController = useRef(null);
    const discoverVersion = useRef(0);
    const modalReturnFocus = useRef(null);

    const notify = useCallback((message, type = 'info') => {
        const id = Date.now() + Math.random();
        setToasts(items => [...items, { id, message, type }]);
        window.setTimeout(() => setToasts(items => items.filter(item => item.id !== id)), 3900);
    }, []);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const port = await window.electronAPI?.getServerPort?.();
                const base = port
                    ? `http://127.0.0.1:${port}`
                    : window.location.protocol.startsWith('http') ? window.location.origin : 'http://127.0.0.1:3000';
                if (mounted) setApiBase(base);
            } catch (error) {
                console.error('Explorer API initialization failed:', error);
                notify(error.message, 'error');
            }
        })();
        return () => { mounted = false; };
    }, [notify]);

    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
        document.title = translate('explorerBrand', language);
        const handleStorage = event => {
            if (event.key === 'user_lang') setLanguage(event.newValue === 'fa' ? 'fa' : 'en');
            if ([STORAGE_LIKED_IDS, STORAGE_LIKED_ITEMS, null].includes(event.key)) {
                const ids = new Set(readStoredArray(STORAGE_LIKED_IDS).map(String));
                setLikedIds(ids);
                setLikedItems(readStoredArray(STORAGE_LIKED_ITEMS).filter(item => item?.id != null && ids.has(String(item.id))));
            }
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, [language]);

    const search = async (value = query, selectedFilter = filter) => {
        const normalized = String(value || '').trim();
        if (!normalized || !apiBase) return;
        searchController.current?.abort();
        const controller = new AbortController();
        searchController.current = controller;
        const request = ++searchVersion.current;
        setLastQuery(normalized);
        setSearchLoading(true);
        setSearchResults(null);
        try {
            const params = new URLSearchParams({ query: normalized, filter: selectedFilter, limit: '24' });
            const response = await fetch(`${apiBase}/api/search/global?${params}`, { signal: controller.signal });
            const payload = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(payload.error || translate('explorerSearchFailedStatus', language, { status: response.status }));
            if (request === searchVersion.current) {
                setSearchResults(Array.isArray(payload.results) ? payload.results : Array.isArray(payload.items) ? payload.items : []);
            }
        } catch (error) {
            if (error.name !== 'AbortError' && request === searchVersion.current) {
                setSearchResults({ error: error.message });
                notify(error.message, 'error');
            }
        } finally {
            if (request === searchVersion.current) setSearchLoading(false);
        }
    };

    const loadDiscover = async () => {
        if (!apiBase) return;
        discoverController.current?.abort();
        const controller = new AbortController();
        discoverController.current = controller;
        const request = ++discoverVersion.current;
        setDiscoverLoading(true);
        setDiscoverResults(null);
        try {
            const response = await fetch(`${apiBase}/api/ai/discover`, { signal: controller.signal });
            const payload = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(payload.error || translate('explorerDiscoveryFailedStatus', language, { status: response.status }));
            if (request === discoverVersion.current) setDiscoverResults(Array.isArray(payload.recommendations) ? payload.recommendations.map(item => ({
                id: item.id,
                serverTrackId: item.id,
                title: item.title,
                subtitle: item.artist,
                thumbnail: item.coverUrl ? `${apiBase}${item.coverUrl}` : null,
                url: window.koraiAndroidMediaUrl
                    ? window.koraiAndroidMediaUrl(`${apiBase}/api/tracks/${encodeURIComponent(item.id)}/stream`)
                    : `${apiBase}/api/tracks/${encodeURIComponent(item.id)}/stream`,
                type: 'local',
                duration: item.duration
            })) : []);
        } catch (error) {
            if (error.name !== 'AbortError' && request === discoverVersion.current) {
                setDiscoverResults({ error: error.message });
            }
        } finally {
            if (request === discoverVersion.current) setDiscoverLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'newreleases' && apiBase) loadDiscover();
        return () => {
            searchController.current?.abort();
            discoverController.current?.abort();
        };
    }, [activeTab, apiBase]);

    const toggleLike = item => {
        const id = String(item.id ?? item.videoId ?? item.url ?? `${item.title}|${item.subtitle}|${item.type}`);
        const isLiked = likedIds.has(id);
        const nextIds = new Set(likedIds);
        let nextItems;
        if (isLiked) {
            nextIds.delete(id);
            nextItems = likedItems.filter(saved => String(saved.id) !== id);
        } else {
            nextIds.add(id);
            nextItems = likedItems.some(saved => String(saved.id) === id)
                ? likedItems
                : [...likedItems, { ...item, id }];
        }
        setLikedIds(nextIds);
        setLikedItems(nextItems);
        try {
            localStorage.setItem(STORAGE_LIKED_IDS, JSON.stringify([...nextIds]));
            localStorage.setItem(STORAGE_LIKED_ITEMS, JSON.stringify(nextItems));
        } catch (error) {
            console.error('Explorer favorites could not be saved:', error);
            notify(translate('explorerStorageFailed', language), 'error');
        }
        notify(translate(isLiked ? 'explorerRemovedFavorite' : 'explorerAddedFavorite', language), isLiked ? 'info' : 'success');
        if (item.serverTrackId) {
            fetch(`${apiBase}/api/tracks/${encodeURIComponent(String(item.serverTrackId))}/like`, {
                method: isLiked ? 'DELETE' : 'POST'
            }).then(response => {
                if (!response.ok) throw new Error(translate('explorerServerResponseError', language, { status: response.status }));
            }).catch(error => {
                console.warn('Favorite saved locally but not synced:', error);
                notify(translate('explorerFavoriteSyncFailed', language), 'error');
            });
        }
    };

    const openImportSearch = item => {
        const title = String(item.title || '');
        const artist = String(item.subtitle || '');
        modalReturnFocus.current = document.activeElement;
        setMusicDelQueries([
            { label: translate('explorerFirstWord', language), query: title.trim().split(/\s+/)[0] || title, icon: 'fa-bold' },
            { label: translate('explorerYourSearch', language), query: lastQuery || title, icon: 'fa-magnifying-glass' },
            { label: translate('explorerFullTitle', language), query: `${title}${artist ? ` ${artist}` : ''}`, icon: 'fa-compact-disc' }
        ]);
    };

    const closeMusicDel = () => {
        setMusicDelQueries([]);
        window.requestAnimationFrame(() => modalReturnFocus.current?.focus());
    };

    useEffect(() => {
        if (!musicDelQueries.length) return undefined;
        const closeButton = document.getElementById('musicdelModalClose');
        closeButton?.focus();
        const handleKeyDown = event => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeMusicDel();
            } else if (event.key === 'Tab') {
                const modal = document.getElementById('musicdelModal');
                const focusable = Array.from(modal?.querySelectorAll('button:not(:disabled), a[href], input, [tabindex]:not([tabindex="-1"])') || []);
                if (!focusable.length) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [musicDelQueries.length]);

    const renderCards = (items, emptyTitle, emptyDescription, emptyIcon = 'fa-ghost') => {
        if (!items) return null;
        if (items.error) {
            return <EmptyState icon="fa-triangle-exclamation" title={translate('explorerSearchUnavailable', language)} description={items.error} className="search" />;
        }
        if (!items.length) {
            return <EmptyState icon={emptyIcon} title={translate(emptyTitle, language)} description={translate(emptyDescription, language)} className="search" />;
        }
        return items.map((item, index) => {
            const id = String(item.id ?? item.videoId ?? item.url ?? `${item.title}|${item.subtitle}|${item.type}`);
            return <Card key={`${id}-${index}`} item={{ ...item, id }} language={language} liked={likedIds.has(id)} onLike={toggleLike} onImport={openImportSearch} />;
        });
    };

    const bindTree = node => {
        if (Array.isArray(node)) {
            return node.map((child, index) => {
                const bound = bindTree(child);
                return React.isValidElement(bound) && bound.key === null
                    ? React.cloneElement(bound, { key: `explorer-child-${index}` })
                    : bound;
            });
        }
        if (!React.isValidElement(node)) return node;
        const props = { ...node.props };
        const id = props.id;
        if (props['data-translate']) {
            const translated = translate(props['data-translate'], language);
            const children = React.Children.toArray(props.children);
            if (children.some(React.isValidElement)) {
                let replaced = false;
                props.children = children.map(child => {
                    if (typeof child === 'string' && child.trim() && !replaced) {
                        replaced = true;
                        return translated;
                    }
                    return bindTree(child);
                });
            } else props.children = translated;
        } else if (props.children !== undefined) props.children = bindTree(props.children);
        if (props['data-translate-placeholder']) props.placeholder = translate(props['data-translate-placeholder'], language);
        if (props['data-translate-title']) props.title = translate(props['data-translate-title'], language);
        if (props['data-translate-aria-label']) props['aria-label'] = translate(props['data-translate-aria-label'], language);
        if (id === 'searchInput') {
            props.value = query;
            props.onChange = event => setQuery(event.target.value);
            props.onKeyDown = event => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    search();
                }
            };
        }
        if (id === 'searchBtn') {
            props.disabled = searchLoading;
            props['aria-busy'] = String(searchLoading);
            props.onClick = () => search();
        }
        if (id === 'filtersContainer') {
            props.children = FILTERS.map(item => (
                <button
                    className={`filter-chip${filter === item.id ? ' active' : ''}`}
                    type="button"
                    aria-pressed={filter === item.id}
                    key={item.id}
                    onClick={() => {
                        setFilter(item.id);
                        if (query.trim()) search(query, item.id);
                    }}
                >
                    <i className={`fa-solid ${item.icon}`} /> {translate(item.label, language)}
                </button>
            ));
        }
        if (id === 'searchGrid') {
            props.style = { ...props.style, display: searchLoading ? 'none' : 'grid' };
            props.children = searchResults
                ? renderCards(searchResults, 'explorerNoResults', 'explorerNoResultsHint')
                : query.trim() ? null : <EmptyState
                    icon="fa-magnifying-glass"
                    title={translate('explorerSearchInputHint', language)}
                    description={translate('explorerSearchInputDesc', language)}
                    className="search"
                />;
        }
        if (id === 'searchSkeleton') props.style = { ...props.style, display: searchLoading ? 'grid' : 'none' };
        if (id === 'searchMeta') {
            const hasResultCount = Boolean(searchResults && !searchResults.error);
            props.style = { ...props.style, display: hasResultCount ? 'flex' : 'none' };
            props.children = hasResultCount
                ? <span>{translatedCount('explorerResultsCount', searchResults.length, language)}</span>
                : null;
        }
        if (id === 'nrGrid') {
            props.style = { ...props.style, display: discoverLoading ? 'none' : 'grid' };
            props.children = discoverResults
                ? renderCards(discoverResults, 'explorerNothingToDiscover', 'explorerPlayForDiscovery', 'fa-compass')
                : <EmptyState icon="fa-bolt" title={translate('explorerComingSoon', language)} description={translate('explorerComingSoonDesc', language)} />;
        }
        if (id === 'nrSkeleton') props.style = { ...props.style, display: discoverLoading ? 'grid' : 'none' };
        if (id === 'nrMeta') props.children = discoverResults && !discoverResults.error
            ? <span>{translatedCount('explorerTracksSelectedCount', discoverResults.length, language)}</span>
            : null;
        if (id === 'likedGrid') props.children = renderCards(likedItems, 'explorerLikedEmpty', 'explorerLikedEmptyDesc', 'fa-heart-crack');
        if (id === 'likedMeta') props.children = <span>{translatedCount('explorerSavedTracksCount', likedItems.length, language)}</span>;
        if (props['data-tab']) {
            const active = activeTab === props['data-tab'];
            props.className = `tab-btn${active ? ' active' : ''}`;
            props['aria-selected'] = String(active);
            props.tabIndex = active ? 0 : -1;
            props.onClick = () => setActiveTab(props['data-tab']);
        }
        if (props.className?.split(' ').includes('tab-content')) {
            const active = id === `tab-${activeTab}`;
            props.className = `tab-content${active ? ' active' : ''}`;
            props.hidden = !active;
        }
        if (id === 'musicdelModal') {
            props.className = `musicdel-modal-overlay${musicDelQueries.length ? ' active' : ''}`;
            props['aria-hidden'] = String(!musicDelQueries.length);
            props.onClick = event => event.target === event.currentTarget && closeMusicDel();
        }
        if (id === 'musicdelModalClose') props.onClick = closeMusicDel;
        if (id === 'musicdelModalBody' && musicDelQueries.length) {
            return <div id="musicdelModalBody" className="musicdel-modal-body" aria-live="polite">
                <MusicDelModal queries={musicDelQueries} language={language} apiBase={apiBase} notify={notify} />
            </div>;
        }
        if (id === 'toastContainer') {
            props.children = toasts.map(item => <ExplorerToast key={item.id} item={item} />);
        }
        if (id === 'searchBtn' || id === 'tab-search-control') props.type = 'button';
        if (props.role === 'tablist') {
            props.onKeyDown = event => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]'));
                const current = tabs.indexOf(document.activeElement);
                if (current < 0) return;
                event.preventDefault();
                const direction = language === 'fa' ? -1 : 1;
                const index = event.key === 'Home' ? 0
                    : event.key === 'End' ? tabs.length - 1
                    : (current + direction * (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
                tabs[index]?.focus();
                tabs[index]?.click();
            };
        }
        return React.cloneElement(node, props);
    };

    return bindTree(ExplorerPage());
}
