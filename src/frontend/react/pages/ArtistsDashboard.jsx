import React, { useMemo, useState } from 'react';

function label(key, fallback) {
    return window.t?.(key) || fallback;
}

function collectArtists(tracks, lang, unknownArtist) {
    const artists = new Map();
    for (const track of tracks) {
        const name = String(track.artist || '').trim() || unknownArtist;
        const key = name.toLocaleLowerCase(lang === 'fa' ? 'fa' : 'en');
        let artist = artists.get(key);
        if (!artist) {
            artist = { name, tracks: [], albums: new Set(), coverTrack: null };
            artists.set(key, artist);
        }
        artist.tracks.push(track);
        if (track.album) artist.albums.add(String(track.album).trim());
        if (!artist.coverTrack && track.hasCover) artist.coverTrack = track;
    }
    return [...artists.values()].sort((a, b) => a.name.localeCompare(
        b.name,
        lang === 'fa' ? 'fa' : 'en',
        { sensitivity: 'base' }
    ));
}

function ArtistCard({ artist, index, apiBase, data }) {
    const coverUrl = artist.coverTrack
        ? `${apiBase}/api/tracks/${encodeURIComponent(artist.coverTrack.id)}/cover`
        : null;
    const plays = artist.tracks.reduce((sum, track) => sum + (Number(track.playCount) || 0), 0);
    const likedCount = artist.tracks.filter(track => track.isLiked).length;
    const monogram = (artist.name.match(/[\p{L}\p{N}]/u) || ['?'])[0].toLocaleUpperCase();
    const open = () => window.showArtistDetail?.(artist.name);
    return (
        <article className="artist-card" data-artist-name={artist.name} tabIndex={0} role="button"
            aria-label={`${artist.name} · ${artist.tracks.length} ${label('tracks', 'tracks')}`}
            onClick={event => { event.stopPropagation(); open(); }}
            onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    open();
                }
            }}>
            <div className={`artist-card-art artist-art-tone-${index % 5}`}>
                {coverUrl
                    ? <img src={coverUrl} alt="" loading="lazy" />
                    : <span className="artist-art-monogram">{monogram}</span>}
                <span className="artist-art-shade" />
                <span className="artist-art-mic"><i className="fa-solid fa-microphone-lines" /></span>
                <button type="button" className="artist-play-btn" data-artist-play={artist.name}
                    aria-label={`${label('playArtist', 'Play artist')}: ${artist.name}`}
                    title={label('playArtist', 'Play artist')}
                    onClick={event => {
                        event.stopPropagation();
                        window.playArtist?.(artist.name);
                    }}>
                    <i className="fa-solid fa-play" />
                </button>
            </div>
            <div className="artist-card-content">
                <span className="artist-card-kicker">{label('artistsTitle', 'Artists')} {String(index + 1).padStart(2, '0')}</span>
                <h2 title={artist.name}>{artist.name}</h2>
                <div className="artist-card-stats">
                    <span><i className="fa-solid fa-music" />{artist.tracks.length} {label('tracks', 'tracks')}</span>
                    <span><i className="fa-solid fa-compact-disc" />{artist.albums.size} {label('albumsTitle', 'albums')}</span>
                    <span><i className="fa-solid fa-heart" />{likedCount} {label('likedTracks', 'liked tracks')}</span>
                </div>
                <div className="artist-card-footer">
                    <span><i className="fa-solid fa-headphones" />{plays.toLocaleString(data.lang === 'fa' ? 'fa-IR' : 'en-US')} {label('plays', 'plays')}</span>
                    <i className="fa-solid fa-arrow-up-right-from-square" />
                </div>
            </div>
        </article>
    );
}

function ArtistDetail({ artist, apiBase, data }) {
    const coverUrl = artist.coverTrack
        ? `${apiBase}/api/tracks/${encodeURIComponent(artist.coverTrack.id)}/cover`
        : null;
    return (
        <div className="artist-detail-view simple-artist-view">
            <button className="back-to-artists-btn" type="button" onClick={() => window.showArtistDetail?.(null)}>
                <i className="fa-solid fa-arrow-right" /> {label('backToArtists', 'Back to Artists')}
            </button>
            <div className="artist-header simple">
                <div className="artist-header-avatar">
                    {coverUrl ? <img src={coverUrl} alt={artist.name} /> : <i className="fa-solid fa-microphone-alt" />}
                </div>
                <div className="artist-header-info">
                    <h2>{artist.name}</h2>
                    <p>{artist.tracks.length} {label('tracksCount', 'tracks')}</p>
                    <div>
                        <button className="play-artist-btn" type="button" onClick={() => window.playArtist?.(artist.name)}>
                            <i className="fa-solid fa-play" /> {label('playArtist', 'Play All')}
                        </button>
                    </div>
                </div>
            </div>
            <div className="artist-tracks-list">
                <div className="artist-tracks-heading">
                    <span><i className="fa-solid fa-music" aria-hidden="true" />{label('tracks', 'Tracks')}</span>
                    <span>{artist.tracks.length}</span>
                </div>
                <ul className="artist-track-list">
                    {artist.tracks.map((track, index) => {
                        const active = String(data.currentTrackId) === String(track.id);
                        return (
                            <li className={`artist-track-item${active ? ' active' : ''}`} data-track-id={track.id}
                                key={track.id} role="button" tabIndex={0}
                                aria-label={`${track.title || label('untitled', 'Untitled')} — ${window.formatTime?.(track.duration) || '0:00'}`}
                                onClick={event => {
                                    event.stopPropagation();
                                    window.playTrack?.(track.id, 'artists', artist.name, artist.tracks);
                                }}
                                onContextMenu={event => {
                                    event.preventDefault();
                                    event.stopPropagation();
                                    window.showPlaylistContextMenu?.(track.id, event.clientX, event.clientY);
                                }}
                                onKeyDown={event => {
                                    if (event.key === 'Enter' || event.key === ' ') {
                                        event.preventDefault();
                                        window.playTrack?.(track.id, 'artists', artist.name, artist.tracks);
                                    }
                                }}>
                                <span className="track-index">
                                    <span className="artist-track-number">
                                        {active && data.isPlaying ? <i className="fa-solid fa-pause" /> : index + 1}
                                    </span>
                                    <i className="fa-solid fa-play artist-track-play-icon" aria-hidden="true" />
                                </span>
                                <span className="track-title">{track.title || label('untitled', 'Untitled')}</span>
                                <span className="track-duration">
                                    <i className="fa-regular fa-clock" aria-hidden="true" />{window.formatTime?.(track.duration) || '0:00'}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

export default function ArtistsDashboard({ data }) {
    const tracks = Array.isArray(data.tracks) ? data.tracks : [];
    const unknownArtist = label('unknownArtist', 'Unknown artist');
    const artists = useMemo(() => collectArtists(tracks, data.lang, unknownArtist),
        [tracks, data.lang, unknownArtist]);
    const [query, setQuery] = useState('');
    const apiBase = `http://127.0.0.1:${data.apiPort || 3000}`;
    const artist = data.detailName
        ? artists.find(item => item.name === data.detailName)
        : null;
    const normalizedQuery = query.trim().toLocaleLowerCase(data.lang === 'fa' ? 'fa' : 'en');
    const visibleArtists = artists.filter(item => item.name
        .toLocaleLowerCase(data.lang === 'fa' ? 'fa' : 'en')
        .includes(normalizedQuery));

    if (!tracks.length) {
        return (
            <div className="empty-state-premium">
                <i className="fa-solid fa-microphone-lines" />
                <h3>{label('emptyArtistsState', 'No Artists Found')}</h3>
                <p>{label('emptyArtistsDesc', 'Add music to see your artists.')}</p>
                <button className="import-hero-btn" type="button" onClick={() => window.handleImport?.()}>
                    <i className="fa-solid fa-plus" /><span>{label('browseLibrary', 'Browse library')}</span>
                </button>
            </div>
        );
    }

    if (artist) return <ArtistDetail artist={artist} apiBase={apiBase} data={data} />;

    return (
        <div className="artists-page">
            <header className="artists-page-header">
                <div className="artists-page-heading">
                    <span className="artists-page-eyebrow"><i className="fa-solid fa-compact-disc" />{label('artistsCollection', 'Artists collection')}</span>
                    <h1>{label('artistsTitle', 'Artists')}</h1>
                    <p>{label('artistsDescription', 'Explore artists in your library.')}</p>
                </div>
                <div className="artists-header-count"><strong>{artists.length.toLocaleString(data.lang === 'fa' ? 'fa-IR' : 'en-US')}</strong><span>{label('uniqueArtists', 'Unique artists')}</span></div>
            </header>
            <div className="artists-toolbar">
                <label className="artists-search">
                    <i className="fa-solid fa-magnifying-glass" />
                    <input id="artistSearchInput" type="search" value={query}
                        placeholder={label('artistSearchPlaceholder', 'Search artists')}
                        autoComplete="off" onChange={event => setQuery(event.target.value)} />
                </label>
                <span className="artists-result-count">{tracks.length.toLocaleString(data.lang === 'fa' ? 'fa-IR' : 'en-US')} {label('tracks', 'tracks')}</span>
            </div>
            <div className="artists-grid" id="artistsGrid">
                {visibleArtists.map((item, index) => <ArtistCard key={item.name} artist={item}
                    index={index} apiBase={apiBase} data={data} />)}
            </div>
            {visibleArtists.length === 0 && (
                <div className="artists-no-results"><i className="fa-solid fa-microphone-slash" /><span>{label('artistSearchEmpty', 'No artists match your search')}</span></div>
            )}
        </div>
    );
}
