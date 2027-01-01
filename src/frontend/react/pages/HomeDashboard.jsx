import React, { useEffect, useState } from 'react';
import AndroidHome from './AndroidHome.jsx';

function text(key, fallback) {
    return window.t?.(key) || fallback;
}

function coverFor(track, apiBase) {
    return track?.hasCover
        ? `${apiBase}/api/tracks/${encodeURIComponent(track.id)}/cover`
        : '';
}

function playTrack(track, event) {
    event?.stopPropagation();
    window.playTrack?.(track.id, 'library');
}

function TrackCard({ track, index, apiBase, variant }) {
    const coverUrl = coverFor(track, apiBase);
    const title = track.title || text('untitled', 'Untitled');
    const artist = track.artist || text('unknownArtist', 'Unknown artist');
    const play = event => playTrack(track, event);
    const openContextMenu = event => {
        event.preventDefault();
        event.stopPropagation();
        window.showPlaylistContextMenu?.(track.id, event.clientX, event.clientY);
    };

    if (variant === 'recent') {
        const added = track.createdAt
            ? new Date(track.createdAt).toLocaleDateString(document.documentElement.lang === 'fa' ? 'fa-IR' : 'en')
            : text('recently', 'Recently');
        return (
            <div className="recent-item-premium" data-track-id={track.id} role="button" tabIndex={0}
                onClick={play} onContextMenu={openContextMenu}
                onKeyDown={event => (event.key === 'Enter' || event.key === ' ') && play(event)}>
                <div className="recent-item-cover">
                    {coverUrl ? <img src={coverUrl} alt={title} loading="lazy" /> : <i className="fa-solid fa-music" />}
                </div>
                <div className="recent-item-info">
                    <h5 className="recent-item-title">{title}</h5>
                    <p className="recent-item-artist">{artist}</p>
                </div>
                <div className="recent-item-date">{added}</div>
                <div className="recent-item-play"><i className="fa-solid fa-play" /></div>
            </div>
        );
    }

    if (variant === 'recommendation') {
        return (
            <div className="ai-suggestion-card" data-track-id={track.id} role="button" tabIndex={0}
                onClick={play} onContextMenu={openContextMenu}
                onKeyDown={event => (event.key === 'Enter' || event.key === ' ') && play(event)}>
                <div className="ai-suggestion-cover">
                    {coverUrl ? <img src={coverUrl} alt={title} loading="lazy" /> : <div className="fallback-icon"><i className="fa-solid fa-music" /></div>}
                </div>
                <h4 className="ai-suggestion-title">{title}</h4>
                <p className="ai-suggestion-artist">{artist}</p>
                <div className="ai-match-badge">
                    <i className="fa-solid fa-chart-line" />
                    <span>{track.similarity == null ? text('personalized', 'Personalized') : `${track.similarity}% ${text('aiFit', 'taste fit')}`}</span>
                </div>
            </div>
        );
    }

    const coverVariant = Math.abs(Number(track.id) || index) % 5;
    const coverInitial = Array.from(String(title).trim())[0] || '';
    return (
        <div className="featured-card-premium" data-track-id={track.id} role="button" tabIndex={0}
            onClick={play} onContextMenu={openContextMenu}
            onKeyDown={event => (event.key === 'Enter' || event.key === ' ') && play(event)}>
            <div className={`featured-card-image ${coverUrl ? 'has-cover' : 'no-cover'}`} data-cover-variant={coverVariant}>
                <div className="featured-cover-placeholder" aria-hidden="true">
                    <span className="featured-cover-orbit"><i className="fa-solid fa-compact-disc" /></span>
                    <span className="featured-cover-initial">{coverInitial}</span>
                    <span className="featured-cover-label">{title}</span>
                    <span className="featured-cover-equalizer"><i /><i /><i /><i /><i /></span>
                </div>
                {coverUrl && <img src={coverUrl} alt={title} loading="lazy" onError={event => {
                    event.currentTarget.hidden = true;
                    event.currentTarget.parentElement?.classList.add('no-cover');
                }} />}
                <div className="card-play-overlay"><div className="play-circle-btn"><i className="fa-solid fa-play" /></div></div>
            </div>
            <div className="featured-card-info">
                <h4 className="featured-card-title">{title}</h4>
                <p className="featured-card-artist">{artist}</p>
                <div className="featured-card-meta">
                    <span><i className="fa-solid fa-heartbeat" /> {window.formatBpm?.(track) || '—'}</span>
                    <span><i className="fa-regular fa-clock" /> {window.formatTime?.(track.duration) || '0:00'}</span>
                    <span className="play-count-badge"><i className="fa-solid fa-play" /> {(track.playCount || 0).toLocaleString()}</span>
                </div>
            </div>
        </div>
    );
}

function Stat({ icon, count, label, section, className = '' }) {
    const open = () => window.switchSection?.(section);
    return (
        <div className={`stat-card-premium ${className}`} role="button" tabIndex={0} onClick={open}
            onKeyDown={event => (event.key === 'Enter' || event.key === ' ') && open()}>
            <div className="stat-icon-premium"><i className={`fa-solid ${icon}`} /></div>
            <div className="stat-content-premium">
                <div className="stat-number">{count}</div>
                <div className="stat-label">{label}</div>
            </div>
        </div>
    );
}

function ListenerProfile({ profile }) {
    const genres = Array.isArray(profile.topGenres) ? profile.topGenres : [];
    const artists = Array.isArray(profile.topArtists) ? profile.topArtists : [];
    const tags = (items, fallback) => items.length
        ? items.slice(0, 3).map((item, index) => <span className="listener-profile-tag" key={`${item.name}-${index}`}>{item.name}</span>)
        : <span className="listener-profile-muted">{fallback}</span>;
    const strength = profile.dataStrength === 'established'
        ? text('aiProfileEstablished', 'Established')
        : profile.dataStrength === 'building'
            ? text('aiProfileBuilding', 'Building')
            : text('aiProfileEarly', 'Early signals');
    return (
        <div className="listener-profile-panel">
            <div className="listener-profile-heading">
                <strong><i className="fa-solid fa-headphones-simple" aria-hidden="true" /> {text('aiListenerProfile', 'Your listening profile')}</strong>
                <span>{strength}</span>
            </div>
            <div className="listener-profile-stats">
                <span>{Number(profile.evidenceTracks) || 0} {text('aiProfileTracks', 'tracks listened to')}</span>
                <span>{Number(profile.totalPlays) || 0} {text('aiProfilePlays', 'plays')}</span>
                <span>{Number(profile.likedTracks) || 0} {text('aiProfileFavorites', 'favorites')}</span>
            </div>
            <div className="listener-profile-tags">
                <div><small>{text('aiProfileGenres', 'Genres from file tags')}</small>{tags(genres, text('aiProfileNoGenres', 'No tagged genres yet'))}</div>
                <div><small>{text('aiProfileArtists', 'Artists you listen to')}</small>{tags(artists, text('aiProfileNoArtists', 'No artist data yet'))}</div>
            </div>
        </div>
    );
}

export default function HomeDashboard({ data }) {
    const tracks = Array.isArray(data.tracks) ? data.tracks : [];
    const apiBase = `http://127.0.0.1:${data.apiPort || 3000}`;
    const currentTrack = data.currentTrack;
    const currentCover = coverFor(currentTrack, apiBase);
    const totalLikes = tracks.filter(track => track.isLiked).length;
    const totalDuration = tracks.reduce((sum, track) => sum + (Number(track.duration) || 0), 0);
    const totalHours = totalDuration >= 3600 ? (totalDuration / 3600).toFixed(1) : '0';
    const uniqueArtists = new Set(tracks.map(track => String(track.artist || '').trim()).filter(Boolean)).size;
    const uniqueAlbums = new Set(tracks.map(track => String(track.album || '').trim()).filter(Boolean)).size;
    const featuredTracks = [...tracks].sort((a, b) => (b.playCount || 0) - (a.playCount || 0)).slice(0, 8);
    const recentTracks = [...tracks].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 6);
    const recommendationKey = tracks
        .map(track => `${track.id}:${track.isLiked ? 1 : 0}:${Number(track.playCount) || 0}`)
        .join('|');
    const isAndroid = window.KORAI_PLATFORM === 'android';
    const [recommendations, setRecommendations] = useState(() => ({
        status: isAndroid ? 'disabled' : 'loading',
        payload: null
    }));
    const isPlaying = Boolean(data.isPlaying);

    useEffect(() => {
        let mounted = true;
        const controller = new AbortController();
        if (isAndroid) {
            setRecommendations({ status: 'disabled', payload: null });
            return () => { mounted = false; controller.abort(); };
        }
        if (!tracks.length) {
            setRecommendations({ status: 'empty', payload: null });
            return () => { mounted = false; controller.abort(); };
        }
        setRecommendations({ status: 'loading', payload: null });
        fetch(`${apiBase}/api/ai/recommendations`, { signal: controller.signal })
            .then(async response => {
                const payload = await response.json().catch(() => ({}));
                if (!response.ok) throw new Error(payload.error || `Recommendations failed (${response.status})`);
                if (mounted) setRecommendations({ status: payload.enabled === false ? 'disabled' : 'ready', payload });
            })
            .catch(error => {
                if (error.name !== 'AbortError' && mounted) {
                    console.error('Could not load listener profile and recommendations:', error);
                    setRecommendations({ status: 'error', payload: null });
                }
            });
        return () => { mounted = false; controller.abort(); };
    }, [apiBase, isAndroid, recommendationKey]);

    useEffect(() => {
        if (isAndroid) return undefined;
        window.checkPlayerConnection?.();
        const interval = window.setInterval(() => window.checkPlayerConnection?.(), 10000);
        return () => window.clearInterval(interval);
    }, []);

    if (isAndroid) return <AndroidHome data={data} />;

    if (!tracks.length && !data.currentTrackId) {
        return (
            <div className="empty-state-premium">
                <i className="fa-solid fa-compact-disc" />
                <h3>{text('emptyLibrary', 'Your Library is Empty')}</h3>
                <p>{text('emptyLibraryDesc', 'Start by importing your favorite tracks to build your personal music collection.')}</p>
                <button className="import-hero-btn" type="button" onClick={() => window.handleImport?.()}>
                    <i className="fa-solid fa-plus" /><span>{text('importFirstTrack', 'Import your first track')}</span>
                </button>
            </div>
        );
    }

    return (
        <div className="home-container-premium">
            <div className="hero-cinematic-v2" id="heroSection">
                <div className="hero-ambient-glow" />
                <div className="hero-grid-layout">
                    <div className="hero-text-premium">
                        <div className="welcome-ecosystem">
                            <i className="fa-solid fa-wave-square" aria-hidden="true" />
                            <span>{data.greeting}</span>
                        </div>
                        <h1 className="hero-main-title">{data.welcomeMessage}</h1>
                        <p className="hero-subtitle-premium">{text('smartRecommendations', 'Your personal audio universe. Discover, play, and immerse yourself in high-quality sound.')}</p>
                        <div
                            id="playerConnectionStatus"
                            className={`player-connection-status${data.connectionStatus === true ? ' connected' : data.connectionStatus === false ? ' disconnected' : ''}`}
                        >
                            {data.connectionStatus === true
                                ? text('playerConnected', 'Player connected')
                                : data.connectionStatus === false
                                    ? text('playerDisconnected', 'Player disconnected')
                                    : text('playerConnectionChecking', 'Checking player connection...')}
                        </div>
                        <div className="hero-cta-group">
                            <button className="hero-cta-primary ripple-effect" id="heroPrimaryBtnPremium" type="button" onClick={() => window.heroPrimaryAction?.()}>
                                <i className={`fa-solid fa-${isPlaying ? 'pause' : 'play'}`} />
                                <span>{text('playPause', isPlaying ? 'Pause' : 'Play')}</span>
                            </button>
                            <button className="hero-cta-secondary" type="button" onClick={() => window.switchSection?.('library')}>
                                <i className="fa-solid fa-music" /><span>{text('navLibText', 'My Library')}</span>
                            </button>
                            <button className="hero-cta-secondary" type="button" onClick={() => window.handleAiRecommendationsEnhanced?.()}>
                                <i className="fa-solid fa-brain" /><span>{text('aiMix', 'AI Mix')}</span>
                            </button>
                        </div>
                    </div>
                    <div className="hero-art-premium">
                        <div className="hero-now-playing-card hero-now-playing-clean">
                            <div className={`hero-art-cover${isPlaying ? ' playing' : ''}${currentCover ? '' : ' image-failed'}`} id="homeVinylDisc">
                                {currentCover && <img src={currentCover} alt={currentTrack?.title || text('nowPlaying', 'Now playing')} onError={event => {
                                    event.currentTarget.remove();
                                    event.currentTarget.parentElement?.classList.add('image-failed');
                                }} />}
                                <div className="fallback-icon hero-art-fallback"><i className="fa-solid fa-music" /></div>
                                <div className="hero-art-status">
                                    {isPlaying ? <><span className="status-dot" /> {text('playingArtist', 'Playing')}</> : text('readyToPlay', 'Ready')}
                                </div>
                            </div>
                            <div className="hero-now-playing-meta">
                                <span className="hero-now-playing-eyebrow">{text('nowPlaying', 'Now playing')}</span>
                                <strong>{currentTrack?.title || text('nothingPlaying', 'Nothing playing')}</strong>
                                <span>{currentTrack?.artist || text('chooseTrack', 'Choose a track from your library')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="home-dashboard-section home-stats-section" aria-label={text('libraryOverview', 'Library overview')}>
                <div className="home-section-kicker"><span>{text('libraryOverview', 'Library overview')}</span><span>{tracks.length.toLocaleString()} {text('tracksCount', 'tracks')}</span></div>
                <div className="quick-stats-premium home-overview-stats">
                    <Stat icon="fa-music" count={tracks.length.toLocaleString()} label={text('totalTracksLabel', 'Tracks')} section="library" />
                    <Stat icon="fa-heart" count={totalLikes.toLocaleString()} label={text('popularLabel', 'Liked')} section="favorites" />
                    <Stat icon="fa-microphone-lines" count={uniqueArtists.toLocaleString()} label={text('artistsTitle', 'Artists')} section="artists" />
                    <Stat icon="fa-compact-disc" count={uniqueAlbums.toLocaleString()} label={text('albumsTitle', 'Albums')} section="albums" />
                    <Stat icon="fa-clock" count={totalHours} label={text('hoursListened', 'Hours listened')} section="stats" className="stat-card-time" />
                </div>
            </section>

            <section className="home-dashboard-section home-actions-section" aria-label={text('quickAccess', 'Quick access')}>
                <div className="home-section-kicker"><span>{text('quickAccess', 'Quick access')}</span><span>{text('playDiscoverOrganize', 'Play · Discover · Organize')}</span></div>
                <div className="home-quick-actions" aria-label={text('quickAccess', 'Quick access')}>
                    <button className="home-quick-action primary" type="button" onClick={() => window.heroPrimaryAction?.()}>
                        <span className="home-action-icon"><i className="fa-solid fa-play" /></span>
                        <span><strong>{text('continueListening', 'Continue listening')}</strong><small>{text('resumeCurrentTrack', 'Resume your current track')}</small></span>
                        <i className="fa-solid fa-arrow-right home-action-arrow" />
                    </button>
                    <button className="home-quick-action" type="button" onClick={() => window.playRandomHomeMix?.()}>
                        <span className="home-action-icon"><i className="fa-solid fa-shuffle" /></span>
                        <span><strong>{text('shuffleMix', 'Shuffle mix')}</strong><small>{text('freshLibraryMix', 'A fresh mix from your library')}</small></span>
                        <i className="fa-solid fa-arrow-right home-action-arrow" />
                    </button>
                    <button className="home-quick-action" type="button" onClick={() => window.switchSection?.('favorites')}>
                        <span className="home-action-icon"><i className="fa-solid fa-heart" /></span>
                        <span><strong>{text('likedTracks', 'Favorites')}</strong><small>{totalLikes ? `${totalLikes.toLocaleString()} ${text('savedTracks', 'saved tracks')}` : text('likedTracks', 'Your liked tracks')}</small></span>
                        <i className="fa-solid fa-arrow-right home-action-arrow" />
                    </button>
                    <button className="home-quick-action" type="button" onClick={() => window.switchSection?.('albums')}>
                        <span className="home-action-icon"><i className="fa-solid fa-layer-group" /></span>
                        <span><strong>{text('browseAlbums', 'Browse albums')}</strong><small>{uniqueAlbums.toLocaleString()} {text('albumsInLibrary', 'albums in your library')}</small></span>
                        <i className="fa-solid fa-arrow-right home-action-arrow" />
                    </button>
                </div>
            </section>

            <div className="mood-section">
                <div className="section-header-modern">
                    <div className="section-title-group">
                        <h3><i className="fa-solid fa-sliders" /> {text('audioFiltersTitle', 'Audio profile filters')}</h3>
                        <span className="section-badge-premium">{text('audioFiltersBadge', 'Measured')}</span>
                    </div>
                </div>
                <div className="mood-chips-scroll">
                    {[
                        ['slowBpm', 'fa-gauge', 'filterSlowBpm', 'Slow BPM (<90)'],
                        ['midBpm', 'fa-gauge-high', 'filterMidBpm', 'Mid BPM (90-130)'],
                        ['fastBpm', 'fa-forward-fast', 'filterFastBpm', 'Fast BPM (>130)'],
                        ['lowRms', 'fa-volume-low', 'filterLowRms', 'Low RMS (<0.15)'],
                        ['highRms', 'fa-volume-high', 'filterHighRms', 'High RMS (>=0.40)']
                    ].map(([filter, icon, key, fallback]) => (
                        <button key={filter} type="button" className="mood-chip-premium" onClick={() => window.filterByAudioProfile?.(filter)}>
                            <i className={`fa-solid ${icon}`} /> <span>{text(key, fallback)}</span>
                        </button>
                    ))}
                </div>
            </div>

            {featuredTracks.length > 0 && (
                <div className="featured-section">
                    <div className="section-header-modern">
                        <div className="section-title-group">
                            <h3><i className="fa-solid fa-chart-simple" /> {text('statsHero', 'Most Played')}</h3>
                            <span className="section-badge-premium">{text('topEight', 'Top 8')}</span>
                        </div>
                        <button className="view-all-link-modern" type="button" onClick={() => window.switchSection?.('library')}>
                            {text('homeViewAll', 'View all')} <i className="fa-solid fa-arrow-right" />
                        </button>
                    </div>
                    <div className="featured-grid-premium" id="featuredGrid">
                        {featuredTracks.map((track, index) => <TrackCard key={track.id} track={track} index={index} apiBase={apiBase} variant="featured" />)}
                    </div>
                </div>
            )}

            {tracks.length > 0 && recommendations.status !== 'disabled' && (
                <div className="ai-recommend-section">
                    <div className="section-header-modern">
                        <div className="section-title-group">
                            <h3><i className="fa-solid fa-sparkles" /> {text('aiRecommendTitle', 'Recommendations for your listening taste')}</h3>
                            <span className="section-badge-premium">{text('personalized', 'Personalized')}</span>
                        </div>
                        <div className="listener-profile-actions">
                            <button className="listener-profile-action" type="button" onClick={() => window.compareCurrentVoice?.()}>{text('aiVoiceMatch', 'Compare voice')}</button>
                            <button className="view-all-link-modern" type="button" onClick={() => window.handleAiRecommendationsEnhanced?.()}>{text('more', 'More')} <i className="fa-solid fa-arrow-right" /></button>
                        </div>
                    </div>
                    {recommendations.status === 'ready'
                        ? <ListenerProfile profile={recommendations.payload.profile || {}} />
                        : <div className="listener-profile-panel" id="aiListenerProfile">
                            {recommendations.status === 'error'
                                ? text('aiProfileError', 'Your listening profile could not be loaded.')
                                : text('aiProfileLoading', 'Building your profile from listening history...')}
                        </div>}
                    <div className="ai-suggestion-grid" id="aiSuggestionsGrid">
                        {recommendations.status === 'loading' && <p className="listener-profile-status">{text('aiRecommendationsLoading', 'Finding tracks from your listening history...')}</p>}
                        {recommendations.status === 'error' && <p className="listener-profile-status">{text('aiProfileError', 'Your recommendations could not be loaded.')}</p>}
                        {recommendations.status === 'ready' && recommendations.payload.recommendations?.length
                            ? recommendations.payload.recommendations.map((track, index) => (
                                <TrackCard key={track.id} track={{ ...track, hasCover: Boolean(track.coverUrl) }} index={index} apiBase={apiBase} variant="recommendation" />
                            ))
                            : recommendations.status === 'ready' && <p className="listener-profile-status">{text('aiProfileNoRecommendations', 'Listen to or favorite a few tracks to get recommendations based on your taste.')}</p>}
                    </div>
                </div>
            )}

            {recentTracks.length > 0 && (
                <div className="recent-section">
                    <div className="section-header-modern">
                        <div className="section-title-group">
                            <h3><i className="fa-solid fa-clock-rotate-left" /> {text('recentActivity', 'Recently Added')}</h3>
                            <span className="section-badge-premium">{text('latest', 'Latest')}</span>
                        </div>
                    </div>
                    <div className="recent-list-premium" id="recentList">
                        {recentTracks.map(track => <TrackCard key={track.id} track={track} apiBase={apiBase} variant="recent" />)}
                    </div>
                </div>
            )}
        </div>
    );
}
