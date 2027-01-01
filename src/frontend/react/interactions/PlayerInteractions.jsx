import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { PlayerPage } from '../pages/PlayerPage.jsx';
import HomeDashboard from '../pages/HomeDashboard.jsx';
import AlbumsDashboard from '../pages/AlbumsDashboard.jsx';
import FavoritesDashboard from '../pages/FavoritesDashboard.jsx';
import ArtistsDashboard from '../pages/ArtistsDashboard.jsx';

export function LibraryTable({ data, selectedIds, onSelectionChange }) {
    const [visibleCount, setVisibleCount] = useState(100);
    const [collapsed, setCollapsed] = useState(() => {
        try {
            return localStorage.getItem('korai_genre_filter_collapsed') === 'true';
        } catch (error) {
            console.warn('Could not read the saved genre-filter state:', error);
            return false;
        }
    });
    const selectVisibleRef = useRef(null);
    const visibleTracks = data.rows.slice(0, visibleCount);
    const selected = new Set(selectedIds);
    const selectedVisibleCount = visibleTracks.reduce(
        (count, track) => count + (selected.has(Number(track.id)) ? 1 : 0),
        0
    );

    useEffect(() => setVisibleCount(100), [data.rows]);

    useEffect(() => {
        if (selectVisibleRef.current) {
            selectVisibleRef.current.indeterminate = selectedVisibleCount > 0
                && selectedVisibleCount < visibleTracks.length;
        }
    }, [selectedVisibleCount, visibleTracks.length]);

    const changeSelection = (trackId, checked) => {
        const next = new Set(selectedIds);
        if (checked) {
            if (next.size >= 500 && !next.has(trackId)) {
                window.showNotification?.(
                    data.labels.selectionLimit,
                    'warning'
                );
                return;
            }
            next.add(trackId);
        } else {
            next.delete(trackId);
        }
        onSelectionChange([...next]);
    };

    const toggleSelectVisible = checked => {
        const next = new Set(selectedIds);
        if (checked) {
            for (const track of visibleTracks) {
                const id = Number(track.id);
                if (!next.has(id) && next.size >= 500) break;
                next.add(id);
            }
            if (visibleTracks.some(track => !next.has(Number(track.id)))) {
                window.showNotification?.(data.labels.selectionLimitReached, 'warning');
            }
        } else {
            for (const track of visibleTracks) next.delete(Number(track.id));
        }
        onSelectionChange([...next]);
    };

    const toggleCollapsed = () => {
        setCollapsed(value => {
            const next = !value;
            try {
                localStorage.setItem('korai_genre_filter_collapsed', String(next));
            } catch (error) {
                console.warn('Could not save the genre-filter state:', error);
            }
            return next;
        });
    };

    if (data.empty) {
        if (typeof window !== 'undefined' && window.KORAI_PLATFORM === 'android') {
            return (
                <div className="android-empty-library">
                    <i className="fa-solid fa-headphones-simple" />
                    <span>{data.labels.emptyLibrary}</span>
                    <button type="button" onClick={() => window.handleImport?.()}>
                        <i className="fa-solid fa-plus" /> {window.t?.('importFirstTrack') || 'Import music'}
                    </button>
                </div>
            );
        }
        return (
            <div className="empty-illustration-state">
                <i className="fa-solid fa-compact-disc" />
                <h3>{data.labels.emptyLibrary}</h3>
                <p>{data.labels.emptyLibraryDesc}</p>
            </div>
        );
    }

    if (typeof window !== 'undefined' && window.KORAI_PLATFORM === 'android') {
        return (
            <section className="android-library">
                <div className="android-library-header">
                    <div>
                        <span className="android-eyebrow">{data.rows.length} {window.t?.('tracksCount') || 'tracks'}</span>
                        <h2>{data.labels.libraryArchive}</h2>
                    </div>
                    <div className="android-library-sort">
                        <select id="libSortSelect" aria-label={data.labels.sortBy}
                            value={data.sortKey}
                            onChange={event => window.changeLibrarySorting(event.target.value)}>
                            {data.sortOptions.map(option => <option value={option.value} key={option.value}>{option.label}</option>)}
                        </select>
                        <button className="sort-dir-toggle-btn" type="button"
                            onClick={() => window.toggleLibrarySortOrder()}
                            aria-label={data.labels.toggleOrder}>
                            <i className={`fa-solid ${data.sortOrder === 'asc' ? 'fa-arrow-up-wide-short' : 'fa-arrow-down-wide-short'}`} />
                        </button>
                    </div>
                </div>

                {data.genres.length > 0 && (
                    <label className="android-library-genre">
                        <i className="fa-solid fa-filter" />
                        <select aria-label={data.labels.filterByGenre}
                            value={data.genreFilter}
                            onChange={event => window.setLibraryGenreFilter(event.target.value)}>
                            <option value="all">{data.labels.allGenres}</option>
                            {data.genres.map(genre => (
                                <option value={genre.raw} key={genre.norm}>{genre.display} ({genre.count})</option>
                            ))}
                        </select>
                    </label>
                )}

                {selectedIds.length > 0 && (
                    <button id="editSelectedTagsBtn" className="android-library-bulk-edit" type="button"
                        onClick={() => window.openBatchTagEditor?.()}>
                        <i className="fa-solid fa-tags" />
                        {data.labels.bulkEdit.replace('{count}', String(selectedIds.length))}
                    </button>
                )}

                <div className="android-library-list">
                    {visibleTracks.map(track => {
                        const trackId = Number(track.id);
                        const isActive = String(data.currentTrackId) === String(track.id);
                        const isSelected = selected.has(trackId);
                        return (
                            <div className={`android-library-row${isActive ? ' is-active' : ''}`} key={track.id}>
                                <label className="android-library-select">
                                    <input type="checkbox" checked={isSelected}
                                        aria-label={`${data.labels.selectTrack}: ${track.title || 'Untitled'}`}
                                        onChange={event => changeSelection(trackId, event.target.checked)} />
                                </label>
                                <button className="android-library-play" type="button"
                                    onClick={() => window.playTrack?.(track.id, 'library')}
                                    onContextMenu={event => {
                                        event.preventDefault();
                                        window.showPlaylistContextMenu?.(track.id, event.clientX, event.clientY);
                                    }}>
                                    <span className="android-row-cover">
                                        {track.coverUrl
                                            ? <img src={track.coverUrl} alt="" loading="lazy" />
                                            : <i className="fa-solid fa-music" />}
                                        {isActive && data.isPlaying && <span className="android-row-playing"><i /><i /><i /></span>}
                                    </span>
                                    <span className="android-row-copy">
                                        <strong>{track.title || 'Untitled'}</strong>
                                        <span>{track.artist || data.labels.unknownArtist}</span>
                                    </span>
                                    <span className="android-row-duration">{track.durationLabel}</span>
                                </button>
                                <button className={`android-library-favorite${track.isLiked ? ' is-liked' : ''}`} type="button"
                                    aria-label={window.t?.(track.isLiked ? 'favoriteRemovedNotice' : 'favoriteAddedNotice') || (track.isLiked ? 'Remove from favorites' : 'Add to favorites')}
                                    onClick={() => window.toggleTrackFavorite?.(track.id)}>
                                    <i className={`fa-${track.isLiked ? 'solid' : 'regular'} fa-heart`} />
                                </button>
                            </div>
                        );
                    })}
                    {visibleCount < data.rows.length && (
                        <button className="android-library-load-more" id="loadMoreBtn" type="button"
                            onClick={() => setVisibleCount(value => Math.min(value + 100, data.rows.length))}>
                            {data.labels.loadMore}
                        </button>
                    )}
                </div>
            </section>
        );
    }

    return (
        <>
            <div className="spotify-row-title library-header-panel">
                <div className="title-meta-box">
                    <h3>{data.labels.libraryArchive} (<span id="libCount">{data.rows.length}</span>)</h3>
                    <span className="right-click-tip-lbl">{data.labels.rightClickTip}</span>
                </div>
                <div className="library-filter-controls">
                    <div className="sort-action-group">
                        <label className="sort-select-lbl" htmlFor="libSortSelect">{data.labels.sortBy}</label>
                        <select
                            id="libSortSelect"
                            className="sort-dropdown-custom"
                            value={data.sortKey}
                            onChange={event => window.changeLibrarySorting(event.target.value)}
                        >
                            {data.sortOptions.map(option => <option value={option.value} key={option.value}>{option.label}</option>)}
                        </select>
                        <button
                            className="sort-dir-toggle-btn"
                            type="button"
                            onClick={() => window.toggleLibrarySortOrder()}
                            title={data.labels.toggleOrder}
                            aria-label={data.labels.toggleOrder}
                        >
                            <i className={`fa-solid ${data.sortOrder === 'asc' ? 'fa-arrow-up-wide-short' : 'fa-arrow-down-wide-short'}`} />
                        </button>
                        {selectedIds.length > 0 && (
                            <button
                                id="editSelectedTagsBtn"
                                className="sort-dir-toggle-btn bulk-tags-action"
                                type="button"
                                onClick={() => window.openBatchTagEditor?.()}
                            >
                                {data.labels.bulkEdit.replace('{count}', String(selectedIds.length))}
                            </button>
                        )}
                    </div>
                </div>
            </div>
            <div className="genre-filter-collapsible" id="genreFilterCollapsible">
                <div className="genre-filter-header" id="genreFilterHeader" onClick={toggleCollapsed}>
                    <div className="genre-filter-title">
                        <i className="fa-solid fa-filter" />
                        <span>{data.labels.filterByGenre}</span>
                        <span className="genre-filter-count" id="genreFilterCount">{data.genres.length}</span>
                    </div>
                    <button className="genre-filter-toggle" id="genreFilterToggleBtn" type="button"
                        aria-expanded={!collapsed} onClick={event => { event.stopPropagation(); toggleCollapsed(); }}>
                        <i className={`fa-solid ${collapsed ? 'fa-chevron-right' : 'fa-chevron-down'}`} />
                    </button>
                </div>
                <div className={`genre-filter-body${collapsed ? ' collapsed' : ''}`} id="genreFilterBody">
                    <div className="genre-filter-wrapper-bar" id="genreFilterWrapperBar">
                        <button
                            className={`filter-chip${data.genreFilter === 'all' ? ' active' : ''}`}
                            type="button"
                            onClick={() => window.setLibraryGenreFilter('all')}
                        >{data.labels.allGenres}</button>
                        {data.genres.map(genre => {
                            const active = data.genreFilter === genre.raw || data.genreFilter === genre.norm;
                            return (
                                <button
                                    className={`filter-chip${active ? ' active' : ''}`}
                                    type="button"
                                    data-genre-filter={genre.raw}
                                    key={genre.norm}
                                    onClick={() => window.setLibraryGenreFilter(genre.raw)}
                                >
                                    {genre.display}
                                    <span className="genre-chip-count">{genre.count}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
            <div className="library-table-wrapper">
                <table className="library-tracks-table">
                    <thead>
                        <tr>
                            <th style={{ width: 38 }}>
                                <input
                                    ref={selectVisibleRef}
                                    id="librarySelectVisible"
                                    type="checkbox"
                                    aria-label={data.labels.selectVisible}
                                    title={data.labels.selectVisible}
                                    checked={visibleTracks.length > 0 && selectedVisibleCount === visibleTracks.length}
                                    onChange={event => toggleSelectVisible(event.target.checked)}
                                />
                            </th>
                            <th style={{ width: 50 }}>#</th>
                            <th>{data.labels.title}</th>
                            <th>{data.labels.album}</th>
                            <th style={{ width: 80 }}>BPM</th>
                            <th style={{ width: 100 }}>{data.labels.musicalKey}</th>
                            <th style={{ width: 80 }}><i className="fa-regular fa-clock" /></th>
                            <th style={{ width: 100 }}>{data.labels.actions}</th>
                        </tr>
                    </thead>
                    <tbody id="libraryTableBody">
                        {visibleTracks.map((track, index) => {
                            const isActive = String(data.currentTrackId) === String(track.id);
                            return (
                                <tr className={`track-row${isActive ? ' active' : ''}`} data-track-id={track.id} key={track.id}>
                                    <td>
                                        <input
                                            className="library-track-select"
                                            type="checkbox"
                                            data-track-id={track.id}
                                            aria-label={`${data.labels.selectTrack}: ${track.title || 'Untitled'}`}
                                            checked={selected.has(Number(track.id))}
                                            onClick={event => event.stopPropagation()}
                                            onChange={event => changeSelection(Number(track.id), event.target.checked)}
                                        />
                                    </td>
                                    <td className="track-play-cell">
                                        {isActive
                                            ? <i className={`fa-solid fa-${data.isPlaying ? 'pause' : 'play'}`} />
                                            : index + 1}
                                    </td>
                                    <td className="track-info-cell">
                                        <div className="table-song-cover">
                                            {track.coverUrl
                                                ? <img src={track.coverUrl} alt="" loading="lazy" />
                                                : <i className="fa-solid fa-music" />}
                                        </div>
                                        <div className="table-song-meta">
                                            <span className="table-song-title">{track.title || 'Untitled'}</span>
                                            <span className="table-song-artist">{track.artist || data.labels.unknownArtist}</span>
                                        </div>
                                    </td>
                                    <td className="track-album-cell">{track.album || '—'}</td>
                                    <td className="track-bpm-cell">{track.bpmLabel}</td>
                                    <td className="track-key-cell">
                                        {track.keyLabel
                                            ? <><span title={track.keyLabel.title}>{track.keyLabel.key}</span> <small>{track.keyLabel.confidence}%</small></>
                                            : '—'}
                                    </td>
                                    <td className="track-time-cell">{track.durationLabel}</td>
                                    <td className="track-actions-cell">
                                        <button className="table-action-btn like" type="button" title={data.labels.addToList} aria-label={data.labels.addToList}>
                                            <i className="fa-solid fa-plus" />
                                        </button>
                                        <button className="table-action-btn delete" type="button" title={data.labels.delete} aria-label={data.labels.delete}>
                                            <i className="fa-solid fa-trash" />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {visibleCount < data.rows.length && (
                    <div id="loadMoreContainer" style={{ textAlign: 'center', marginTop: 16 }}>
                        <button
                            id="loadMoreBtn"
                            className="oobe-start-btn"
                            type="button"
                            style={{ padding: '8px 16px', fontSize: '0.75rem' }}
                            onClick={() => setVisibleCount(value => Math.min(value + 100, data.rows.length))}
                        >
                            {data.labels.loadMore}
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

function LibrarySectionBridge() {
    const [view, setView] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);
    const viewRef = useRef(view);
    viewRef.current = view;
    useLayoutEffect(() => {
        const container = document.getElementById('dynamicSectionContainer');
        if (!container) return undefined;
        let ownsSection = false;
        const api = {
            renderLibrary(nextData) {
                if (!ownsSection) {
                    container.replaceChildren();
                    ownsSection = true;
                }
                flushSync(() => {
                    setView({ type: 'library', data: nextData });
                    setSelectedIds(nextData.selectedIds || []);
                });
            },
            renderHome(nextData) {
                if (!ownsSection) {
                    container.replaceChildren();
                    ownsSection = true;
                }
                flushSync(() => setView({ type: 'home', data: nextData }));
            },
            renderAlbums(detailName = null) {
                if (!ownsSection) {
                    container.replaceChildren();
                    ownsSection = true;
                }
                flushSync(() => setView({
                    type: 'albums',
                    data: {
                        tracks: [...(window.tracks || [])],
                        apiPort: window.apiPort,
                        lang: document.documentElement.lang,
                        currentTrackId: window.currentTrackId,
                        isPlaying: window.isPlaying,
                        detailName
                    }
                }));
            },
            showAlbumDetail(name) {
                if (!ownsSection) {
                    this.renderAlbums(name);
                    return;
                }
                setView(current => current?.type === 'albums'
                    ? {
                        ...current,
                        data: {
                            ...current.data,
                            tracks: [...(window.tracks || [])],
                            apiPort: window.apiPort,
                            lang: document.documentElement.lang,
                            currentTrackId: window.currentTrackId,
                            isPlaying: window.isPlaying,
                            detailName: name
                        }
                    }
                    : current);
            },
            renderFavorites() {
                if (!ownsSection) {
                    container.replaceChildren();
                    ownsSection = true;
                }
                flushSync(() => setView({
                    type: 'favorites',
                    data: {
                        tracks: [...(window.tracks || [])],
                        apiPort: window.apiPort,
                        lang: document.documentElement.lang
                    }
                }));
            },
            renderArtists(detailName = null) {
                if (!ownsSection) {
                    container.replaceChildren();
                    ownsSection = true;
                }
                flushSync(() => setView({
                    type: 'artists',
                    data: {
                        tracks: [...(window.tracks || [])],
                        apiPort: window.apiPort,
                        lang: document.documentElement.lang,
                        currentTrackId: window.currentTrackId,
                        isPlaying: window.isPlaying,
                        detailName
                    }
                }));
            },
            showArtistDetail(name) {
                if (!ownsSection) {
                    this.renderArtists(name);
                    return;
                }
                setView(current => current?.type === 'artists'
                    ? {
                        ...current,
                        data: {
                            ...current.data,
                            tracks: [...(window.tracks || [])],
                            apiPort: window.apiPort,
                            lang: document.documentElement.lang,
                            currentTrackId: window.currentTrackId,
                            isPlaying: window.isPlaying,
                            detailName: name
                        }
                    }
                    : current);
            },
            releaseSection() {
                if (!ownsSection) return;
                flushSync(() => setView(null));
                ownsSection = false;
            },
            updateSelection(nextIds) {
                if (!ownsSection || viewRef.current?.type !== 'library') return;
                setSelectedIds(nextIds);
            },
            updatePlayback(trackId, playing, track) {
                if (!ownsSection) return;
                setView(current => {
                    if (!current) return current;
                    if (current.type === 'library') {
                        return { ...current, data: { ...current.data, currentTrackId: trackId, isPlaying: playing } };
                    }
                    if (current.type === 'albums') {
                        return { ...current, data: { ...current.data, currentTrackId: trackId, isPlaying: playing } };
                    }
                    return {
                        ...current,
                        data: { ...current.data, currentTrackId: trackId, currentTrack: track, isPlaying: playing }
                    };
                });
            },
            updateConnection(connected) {
                if (!ownsSection) return;
                setView(current => current?.type === 'home'
                    ? { ...current, data: { ...current.data, connectionStatus: connected } }
                    : current);
            }
        };
        const handleHomeRequest = event => api.renderHome(event.detail);
        window.addEventListener('korai:render-home', handleHomeRequest);
        window.KoraiPlayerReact = api;
        return () => {
            window.removeEventListener('korai:render-home', handleHomeRequest);
            if (window.KoraiPlayerReact === api) delete window.KoraiPlayerReact;
        };
    }, []);

    if (view?.type === 'home') return <HomeDashboard data={view.data} />;
    if (view?.type === 'albums') return <AlbumsDashboard data={view.data} />;
    if (view?.type === 'favorites') return <FavoritesDashboard data={view.data} />;
    if (view?.type === 'artists') return <ArtistsDashboard data={view.data} />;
    if (view?.type !== 'library') return null;
    return (
        <LibraryTable
            data={view.data}
            selectedIds={selectedIds}
            onSelectionChange={ids => {
                setSelectedIds(ids);
                window.updateBatchTagToolbar?.(ids);
            }}
        />
    );
}

export default function PlayerInteractions() {
    useLayoutEffect(() => {
        const container = document.getElementById('dynamicSectionContainer');
        if (!container) throw new Error('Player dynamic section mount point was not found.');
        const root = createRoot(container);
        root.render(<LibrarySectionBridge />);
        return () => {
            root.unmount();
        };
    }, []);

    return (
        <PlayerPage />
    );
}
