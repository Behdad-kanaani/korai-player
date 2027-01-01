import React from 'react';

function label(key, fallback) {
    return window.t?.(key) || fallback;
}

function coverUrl(track, apiBase) {
    return track.hasCover
        ? `${apiBase}/api/tracks/${encodeURIComponent(track.id)}/cover`
        : null;
}

function Cover({ track, className, apiBase }) {
    const url = coverUrl(track, apiBase);
    return (
        <span className={className}>
            {url ? <img src={url} alt="" loading="lazy" /> : <i className="fa-solid fa-music" aria-hidden="true" />}
        </span>
    );
}

function playFavorite(track, favorites, event) {
    event?.stopPropagation();
    window.playTrack?.(track.id, 'favorites', null, favorites);
}

export default function FavoritesDashboard({ data }) {
    const tracks = Array.isArray(data.tracks) ? data.tracks : [];
    const favorites = tracks.filter(track => track.isLiked);
    const totalLikes = favorites.length;
    const totalPlays = favorites.reduce((sum, track) => sum + (Number(track.playCount) || 0), 0);
    const recentLiked = [...favorites].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const topLiked = [...favorites].sort((a, b) => (b.playCount || 0) - (a.playCount || 0)).slice(0, 3);
    const apiBase = `http://127.0.0.1:${data.apiPort || 3000}`;
    const displayCount = value => (Number(value) || 0).toLocaleString(data.lang === 'fa' ? 'fa-IR' : 'en-US');
    const artistFallback = label('unknownArtist', 'Unknown artist');

    if (!favorites.length) {
        return (
            <div className="favorites-empty-state">
                <span className="favorites-empty-icon"><i className="fa-solid fa-heart" /></span>
                <span className="favorites-eyebrow">{label('favoritesCollection', 'Favorites')}</span>
                <h2>{label('emptyFavs', 'No favorites yet')}</h2>
                <p>{label('emptyFavsDesc', 'Like tracks to collect them here.')}</p>
                <button type="button" className="favorites-empty-btn" onClick={() => window.switchSection?.('library')}>
                    <i className="fa-solid fa-music" />{label('browseLibrary', 'Browse library')}
                </button>
            </div>
        );
    }

    return (
        <div className="favorites-page">
            <header className="favorites-hero">
                <div className="favorites-cover-stack" aria-hidden="true">
                    {favorites.slice(0, 3).map(track => (
                        <Cover key={track.id} track={track} className="" apiBase={apiBase} />
                    ))}
                    <span className="favorites-cover-heart"><i className="fa-solid fa-heart" /></span>
                </div>
                <div className="favorites-hero-copy">
                    <span className="favorites-eyebrow">{label('favoritesCollection', 'Favorites')}</span>
                    <h1>{label('navFavText', 'Favorites')}</h1>
                    <p>{label('favoritesDescription', 'Your favorite tracks in one place.')}</p>
                    <span className="favorites-hero-count">{displayCount(totalLikes)} {label('tracks', 'tracks')} <i /> {displayCount(totalPlays)} {label('plays', 'plays')}</span>
                </div>
                <button type="button" className="favorites-play-all" onClick={() => window.playTracksFromList?.('favorites')}>
                    <i className="fa-solid fa-play" />{label('playAll', 'Play all')}
                </button>
            </header>

            <section className="favorites-metrics" aria-label={label('navFavText', 'Favorites')}>
                <div><span className="favorites-metric-icon"><i className="fa-solid fa-heart" /></span><span><strong>{displayCount(totalLikes)}</strong><small>{label('likedTracks', 'Liked tracks')}</small></span></div>
                <div><span className="favorites-metric-icon"><i className="fa-solid fa-headphones" /></span><span><strong>{displayCount(totalPlays)}</strong><small>{label('totalPlays', 'Total plays')}</small></span></div>
                <div><span className="favorites-metric-icon"><i className="fa-solid fa-clock-rotate-left" /></span><span><strong>{displayCount(recentLiked.length)}</strong><small>{label('recentlyAdded', 'Recently added')}</small></span></div>
            </section>

            <section className="favorites-highlights">
                <div className="favorites-section-heading">
                    <div><span>{label('favoritesCollection', 'Favorites')}</span><h2>{label('topLiked', 'Most played favorites')}</h2></div>
                    <span className="favorites-section-count">{displayCount(totalLikes)}</span>
                </div>
                <div className="favorite-highlight-grid">
                    {topLiked.map((track, index) => (
                        <article className="favorite-highlight-card" data-track-id={track.id} key={track.id}
                            role="button" tabIndex={0} onClick={event => playFavorite(track, favorites, event)}
                            onKeyDown={event => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    playFavorite(track, favorites, event);
                                }
                            }}>
                            <span className="favorite-highlight-rank">0{index + 1}</span>
                            <Cover track={track} className="favorite-highlight-cover" apiBase={apiBase} />
                            <span className="favorite-highlight-copy">
                                <strong title={track.title || label('untitled', 'Untitled')}>{track.title || label('untitled', 'Untitled')}</strong>
                                <small>{track.artist || artistFallback}</small>
                            </span>
                            <button type="button" className="favorite-play-btn"
                                aria-label={label('playTrackAction', 'Play track')}
                                title={label('playTrackAction', 'Play track')}
                                onClick={event => playFavorite(track, favorites, event)}>
                                <i className="fa-solid fa-play" />
                            </button>
                        </article>
                    ))}
                </div>
            </section>

            <section className="favorites-library">
                <div className="favorites-section-heading">
                    <div><span>{label('navFavText', 'Favorites')}</span><h2>{label('recentlyAdded', 'Recently added')}</h2></div>
                    <span className="favorites-section-count">{displayCount(totalLikes)} {label('tracks', 'tracks')}</span>
                </div>
                <div className="favorite-track-list">
                    <div className="favorite-track-header" role="row">
                        <span className="favorite-header-index" role="columnheader">#</span>
                        <span className="favorite-header-cover" aria-hidden="true" />
                        <span className="favorite-header-title" role="columnheader">{label('trackTitle', 'Title')}</span>
                        <span className="favorite-header-album" role="columnheader">{label('album', 'Album')}</span>
                        <span className="favorite-header-plays" role="columnheader">{label('totalPlays', 'Plays')}</span>
                        <span className="favorite-header-duration" role="columnheader"><i className="fa-regular fa-clock" /></span>
                        <span className="favorite-header-action" aria-hidden="true" />
                    </div>
                    {recentLiked.map((track, index) => (
                        <article className="favorite-track-row" data-track-id={track.id} key={track.id}
                            role="button" tabIndex={0} onClick={event => playFavorite(track, favorites, event)}
                            onKeyDown={event => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    playFavorite(track, favorites, event);
                                }
                            }}>
                            <span className="favorite-track-index">{String(index + 1).padStart(2, '0')}</span>
                            <Cover track={track} className="favorite-track-cover" apiBase={apiBase} />
                            <span className="favorite-track-copy">
                                <strong title={track.title || label('untitled', 'Untitled')}>{track.title || label('untitled', 'Untitled')}</strong>
                                <small>{track.artist || artistFallback}</small>
                            </span>
                            <span className="favorite-track-album" title={track.album || label('unknownAlbum', 'Unknown album')}>{track.album || label('unknownAlbum', 'Unknown album')}</span>
                            <span className="favorite-track-plays">{Number(track.playCount) || 0} {label('plays', 'plays')}</span>
                            <span className="favorite-track-duration">{window.formatTime?.(track.duration) || '0:00'}</span>
                            <button type="button" className="favorite-remove-btn" data-favorite-toggle={track.id}
                                aria-label={label('removeFavorite', 'Remove favorite')}
                                title={label('removeFavorite', 'Remove favorite')}
                                onClick={event => {
                                    event.stopPropagation();
                                    window.toggleTrackFavorite?.(track.id);
                                }}>
                                <i className="fa-solid fa-heart" />
                            </button>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}
