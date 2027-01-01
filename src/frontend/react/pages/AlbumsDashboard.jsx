import React, { useMemo, useState } from 'react';

function label(key, fallback) {
    return window.t?.(key) || fallback;
}

function albumTracksFromLibrary(tracks, lang) {
    const albums = new Map();
    for (const track of tracks) {
        const name = String(track.album || 'Unknown Album').trim() || 'Unknown Album';
        const artist = String(track.artist || 'Unknown Artist').trim() || 'Unknown Artist';
        let album = albums.get(name);
        if (!album) {
            album = { name, artist, tracks: [], coverTrack: null };
            albums.set(name, album);
        }
        album.tracks.push(track);
        if (!album.coverTrack && track.hasCover) album.coverTrack = track;
    }
    return [...albums.values()].sort((a, b) => a.name.localeCompare(
        b.name,
        lang === 'fa' ? 'fa' : 'en',
        { sensitivity: 'base' }
    ));
}

function AlbumCard({ album, apiBase, onOpen, lang }) {
    const coverUrl = album.coverTrack
        ? `${apiBase}/api/tracks/${encodeURIComponent(album.coverTrack.id)}/cover`
        : null;
    return (
        <article className="album-card" data-album-name={album.name} role="button" tabIndex={0}
            onClick={event => { event.stopPropagation(); onOpen(album.name); }}
            onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onOpen(album.name);
                }
            }}>
            <div className="album-cover-wrap">
                <div className="album-cover">
                    {coverUrl ? <img src={coverUrl} alt={album.name} loading="lazy" /> : <i className="fa-solid fa-cubes" />}
                </div>
                <span className="album-card-ghost">{album.tracks.length} {lang === 'fa' ? 'تراک' : 'tracks'}</span>
                <span className="album-card-play" aria-hidden="true"><i className="fa-solid fa-play" /></span>
            </div>
            <div className="album-card-info">
                <div className="album-name truncate-text">{album.name}</div>
                <div className="album-artist">{album.artist}</div>
                <div className="album-tracks-count">{album.tracks.length} {label('tracksCount', 'tracks')}</div>
            </div>
        </article>
    );
}

function AlbumDetail({ album, apiBase, currentTrackId, isPlaying, onBack }) {
    const coverUrl = album.coverTrack
        ? `${apiBase}/api/tracks/${encodeURIComponent(album.coverTrack.id)}/cover`
        : null;
    return (
        <div className="album-detail-page">
            <div className="album-detail-toolbar">
                <button className="back-to-albums-btn" type="button" onClick={onBack}>
                    <i className="fa-solid fa-arrow-left" /> {label('backToAlbums', 'Back to Albums')}
                </button>
            </div>
            <section className="album-detail-header">
                <div className="album-detail-cover">
                    {coverUrl ? <img src={coverUrl} alt={album.name} /> : <i className="fa-solid fa-cubes" />}
                </div>
                <div className="album-detail-info">
                    <span className="album-detail-kicker">ALBUM</span>
                    <h2>{album.name}</h2>
                    <p>{album.artist} · {album.tracks.length} {label('tracksCount', 'tracks')}</p>
                    <button className="play-album-btn" type="button" onClick={() => window.playAlbum?.(album.name)}>
                        <i className="fa-solid fa-play" /> {label('playAlbum', 'Play All')}
                    </button>
                </div>
            </section>
            <section className="album-tracks-list">
                <ul className="album-track-list">
                    {album.tracks.map((track, index) => {
                        const active = String(currentTrackId) === String(track.id);
                        return (
                            <li className={`album-track-item${active ? ' active' : ''}`} data-track-id={track.id}
                                key={track.id} role="button" tabIndex={0}
                                onClick={event => {
                                    event.stopPropagation();
                                    window.playTrack?.(track.id, 'album', album.name, album.tracks);
                                }}
                                onKeyDown={event => {
                                    if (event.key === 'Enter' || event.key === ' ') {
                                        event.preventDefault();
                                        window.playTrack?.(track.id, 'album', album.name, album.tracks);
                                    }
                                }}>
                                <span className="track-index">
                                    {active ? <i className={`fa-solid fa-${isPlaying ? 'pause' : 'play'}`} /> : index + 1}
                                </span>
                                <span className="track-title">{track.title || label('untitled', 'Untitled')}</span>
                                <span className="track-duration">{window.formatTime?.(track.duration) || '0:00'}</span>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}

export default function AlbumsDashboard({ data }) {
    const tracks = Array.isArray(data.tracks) ? data.tracks : [];
    const albums = useMemo(() => albumTracksFromLibrary(tracks, data.lang), [tracks, data.lang]);
    const [visibleCount, setVisibleCount] = useState(20);
    const album = data.detailName ? albums.find(item => item.name === data.detailName) : null;
    const apiBase = `http://127.0.0.1:${data.apiPort || 3000}`;
    const showAlbum = name => window.showAlbumDetail?.(name);

    if (!tracks.length) {
        return (
            <div className="empty-state-premium">
                <i className="fa-solid fa-cubes" />
                <h3>{label('emptyAlbumsState', 'No Albums Found')}</h3>
                <p>{label('emptyAlbumsDesc', 'Add music to see your albums.')}</p>
                <button className="import-hero-btn" type="button" onClick={() => window.handleImport?.()}>
                    <i className="fa-solid fa-plus" />
                    <span>{data.lang === 'fa' ? 'افزودن موسیقی' : 'Import music'}</span>
                </button>
            </div>
        );
    }

    if (album) {
        return <AlbumDetail album={album} apiBase={apiBase} currentTrackId={data.currentTrackId}
            isPlaying={data.isPlaying} onBack={() => window.showAlbumDetail?.(null)} />;
    }

    const shownAlbums = albums.slice(0, visibleCount);
    const remaining = albums.length - shownAlbums.length;
    return (
        <div className="albums-page">
            <div className="albums-page-head">
                <div>
                    <h2>{label('albumsTitle', 'Albums')}</h2>
                    <p>{albums.length} {data.lang === 'fa' ? 'آلبوم از' : 'albums from'} {tracks.length} {label('tracksCount', 'tracks')}</p>
                </div>
                <div className="album-summary">
                    <span className="album-summary-chip"><i className="fa-solid fa-layer-group" /><strong>{albums.length}</strong> {data.lang === 'fa' ? 'آلبوم' : 'albums'}</span>
                    <span className="album-summary-chip"><i className="fa-solid fa-music" /><strong>{tracks.length}</strong> {data.lang === 'fa' ? 'آهنگ' : 'tracks'}</span>
                </div>
            </div>
            <div className="albums-grid">
                {shownAlbums.map(item => <AlbumCard key={item.name} album={item} apiBase={apiBase} lang={data.lang} onOpen={showAlbum} />)}
            </div>
            {remaining > 0 && (
                <div className="albums-more-row">
                    <button className="albums-page-btn" type="button" onClick={() => setVisibleCount(count => count + 20)}>
                        <i className="fa-solid fa-chevron-down" /> {data.lang === 'fa' ? `نمایش ${Math.min(20, remaining)} آلبوم دیگر` : `Show ${Math.min(20, remaining)} more`}
                    </button>
                </div>
            )}
        </div>
    );
}
