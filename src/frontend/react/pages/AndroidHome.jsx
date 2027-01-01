import React, { useEffect, useRef, useState } from 'react';

function label(key, fallback) {
    const translated = window.t?.(key);
    return translated && translated !== key ? translated : fallback;
}

function durationLabel(value) {
    const seconds = Number(value);
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function finiteDuration(...values) {
    return values.map(Number).find(value => Number.isFinite(value) && value > 0) || 0;
}

function createdTimestamp(value) {
    const numeric = Number(value);
    if (Number.isFinite(numeric) && numeric > 0) return numeric;
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
}

function coverUrl(track, apiBase) {
    return track?.hasCover
        ? `${apiBase}/api/tracks/${encodeURIComponent(track.id)}/cover`
        : '';
}

function callPlayerAction(name, ...args) {
    const action = window[name];
    if (typeof action !== 'function') {
        console.error(`[KORAI Android] Playback action "${name}" is unavailable.`);
        return undefined;
    }
    return action(...args);
}

function VolumeControl({ volume, onChange, onToggleMute }) {
    return (
        <div className="android-volume-control">
            <button type="button" aria-label={volume > 0 ? label('mute', 'Mute') : label('unmute', 'Unmute')}
                aria-pressed={volume === 0} onClick={onToggleMute}>
                <i className={`fa-solid ${volume === 0 ? 'fa-volume-xmark' : volume < 0.35 ? 'fa-volume-low' : 'fa-volume-high'}`} />
            </button>
            <input type="range" min="0" max="1" step="0.01" value={volume}
                aria-label={label('volume', 'Volume')} onChange={onChange} />
        </div>
    );
}

function AndroidHome({ data }) {
    const tracks = Array.isArray(data.tracks) ? data.tracks : [];
    const isPersian = (data.language || document.documentElement.lang) === 'fa';
    const apiBase = `http://127.0.0.1:${data.apiPort || 3000}`;
    const [playback, setPlayback] = useState({
        track: data.currentTrack || null,
        isPlaying: Boolean(data.isPlaying),
        currentTime: 0,
        duration: finiteDuration(data.currentTrack?.duration),
        volume: Number.isFinite(Number(data.volume)) ? Number(data.volume) : 0.7
    });
    const [playbackModes, setPlaybackModes] = useState(
        () => window.getPlaybackModes?.() || data.playbackModes || { shuffle: false, repeat: 'off' }
    );
    const [fullPlayerOpen, setFullPlayerOpen] = useState(false);
    const lastAudibleVolume = useRef(playback.volume || 0.7);

    useEffect(() => {
        const syncPlayback = () => setPlayback({
            track: window.currentTrack || null,
            isPlaying: Boolean(window.isPlaying),
            currentTime: Number(window.audioElement?.currentTime) || 0,
            duration: finiteDuration(window.audioElement?.duration, window.currentTrack?.duration),
            volume: Number.isFinite(Number(window.audioElement?.volume))
                ? Number(window.audioElement.volume)
                : 0.7
        });

        let detachAudio = () => {};
        const attachAudio = () => {
            detachAudio();
            const audio = window.audioElement;
            if (!audio) {
                syncPlayback();
                return;
            }
            const events = ['timeupdate', 'durationchange', 'loadedmetadata', 'play', 'pause', 'ended', 'volumechange'];
            events.forEach(eventName => audio.addEventListener(eventName, syncPlayback));
            detachAudio = () => events.forEach(eventName => audio.removeEventListener(eventName, syncPlayback));
            syncPlayback();
        };
        const onPlayerState = () => syncPlayback();
        window.addEventListener('korai:audio-element-changed', attachAudio);
        window.addEventListener('korai:player-state', onPlayerState);
        attachAudio();
        return () => {
            detachAudio();
            window.removeEventListener('korai:audio-element-changed', attachAudio);
            window.removeEventListener('korai:player-state', onPlayerState);
        };
    }, []);

    useEffect(() => {
        if (!fullPlayerOpen) return undefined;
        document.body.classList.add('android-full-player-open');
        const backHandler = () => {
            if (!fullPlayerOpen) return false;
            setFullPlayerOpen(false);
            return true;
        };
        window.KoraiAndroidFullPlayerBack = backHandler;
        const closeOnEscape = event => {
            if (event.key === 'Escape') setFullPlayerOpen(false);
        };
        window.addEventListener('keydown', closeOnEscape);
        return () => {
            document.body.classList.remove('android-full-player-open');
            window.removeEventListener('keydown', closeOnEscape);
            if (window.KoraiAndroidFullPlayerBack === backHandler) {
                delete window.KoraiAndroidFullPlayerBack;
            }
        };
    }, [fullPlayerOpen]);

    useEffect(() => {
        const track = data.currentTrack
            || tracks.find(item => String(item.id) === String(data.currentTrackId))
            || null;
        setPlayback(current => ({
            ...current,
            track,
            isPlaying: Boolean(data.isPlaying),
            duration: finiteDuration(window.audioElement?.duration, track?.duration),
            volume: Number.isFinite(Number(window.audioElement?.volume))
                ? Number(window.audioElement.volume)
                : current.volume
        }));
    }, [data.currentTrack, data.currentTrackId, data.isPlaying, tracks]);

    useEffect(() => {
        const updateModes = event => setPlaybackModes(
            event.detail || window.getPlaybackModes?.() || { shuffle: false, repeat: 'off' }
        );
        window.addEventListener('korai:playback-modes', updateModes);
        updateModes({ detail: window.getPlaybackModes?.() || data.playbackModes });
        return () => window.removeEventListener('korai:playback-modes', updateModes);
    }, [data.playbackModes]);

    const trackFromData = data.currentTrack
        || tracks.find(track => String(track.id) === String(data.currentTrackId))
        || null;
    const playbackTrackMatches = playback.track
        && data.currentTrackId != null
        && String(playback.track.id) === String(data.currentTrackId);
    const currentTrack = playbackTrackMatches ? playback.track : trackFromData;
    const currentCover = coverUrl(currentTrack, apiBase);
    const recentTracks = [...tracks]
        .sort((a, b) => createdTimestamp(b.createdAt) - createdTimestamp(a.createdAt))
        .slice(0, 5);
    const playCurrent = () => {
        if (currentTrack) callPlayerAction('togglePlay');
        else if (tracks[0]) callPlayerAction('playTrack', tracks[0].id, 'library');
    };
    const playTrack = track => callPlayerAction('playTrack', track.id, 'library');
    const seek = event => {
        const audio = window.audioElement;
        if (!audio) {
            console.error('[KORAI Android] Cannot seek before the audio player is ready.');
            return;
        }
        const currentTime = Number(event.target.value);
        audio.currentTime = currentTime;
        setPlayback(current => ({ ...current, currentTime }));
    };
    const changeVolume = value => {
        const nextVolume = Math.max(0, Math.min(1, Number(value)));
        if (nextVolume > 0) lastAudibleVolume.current = nextVolume;
        callPlayerAction('setVolume', nextVolume);
        setPlayback(current => ({ ...current, volume: nextVolume }));
    };
    const toggleMute = () => {
        changeVolume(playback.volume > 0 ? 0 : lastAudibleVolume.current || 0.7);
    };
    const toggleQueue = () => callPlayerAction('toggleQueue');
    const toggleShuffle = () => callPlayerAction('toggleShuffle');
    const toggleRepeat = () => callPlayerAction('toggleRepeat');

    return (
        <main className="android-home" dir={isPersian ? 'rtl' : 'ltr'}>
            <header className="android-home-header">
                <div className="android-brand">
                    <span className="android-brand-mark"><i className="fa-solid fa-compact-disc" /></span>
                    <span>KORAI</span>
                </div>
                <div className="android-header-actions">
                    <button className="android-header-button" type="button"
                        aria-label={label('settings', 'Settings')}
                        title={label('settings', 'Settings')}
                        onClick={() => { window.location.href = 'settings.html'; }}>
                        <i className="fa-solid fa-gear" />
                    </button>
                    <button className="android-header-button android-import-button" type="button"
                        aria-label={label('importMusic', 'Import music')}
                        title={label('importMusic', 'Import music')}
                        onClick={() => callPlayerAction('handleImport')}>
                        <i className="fa-solid fa-plus" />
                    </button>
                </div>
            </header>

            <div className="android-home-scroll">
                <section className="android-now-playing" aria-label={label('nowPlaying', 'Now playing')}>
                    <div className="android-section-heading">
                        <div>
                            <span className="android-eyebrow">{label('yourMusic', 'YOUR MUSIC')}</span>
                            <h1>{label('nowPlaying', 'Now playing')}</h1>
                        </div>
                        <span className={`android-playing-indicator${playback.isPlaying ? ' is-playing' : ''}`}
                            aria-label={playback.isPlaying ? label('playing', 'Playing') : label('paused', 'Paused')}>
                            <i /><i /><i /><i />
                        </span>
                    </div>

                    <button className="android-feature-art" type="button"
                        aria-label={currentTrack ? label('openFullPlayer', 'Open full player') : label('playMusic', 'Play music')}
                        onClick={() => currentTrack ? setFullPlayerOpen(true) : playCurrent()}>
                        {currentCover
                            ? <img src={currentCover} alt="" onError={event => { event.currentTarget.hidden = true; }} />
                            : <span className="android-art-fallback"><i className="fa-solid fa-music" /></span>}
                        <span className="android-art-open"><i className="fa-solid fa-expand" /></span>
                    </button>

                    <div className="android-track-meta">
                        <div className="android-track-copy">
                            <strong title={currentTrack?.title || ''}>
                                {currentTrack?.title || (tracks.length ? label('readyToPlay', 'Ready when you are') : label('nothingPlaying', 'Nothing playing'))}
                            </strong>
                            <span title={currentTrack?.artist || ''}>
                                {currentTrack?.artist || (tracks.length ? label('chooseTrack', 'Choose a track from your library') : label('emptyLibraryDesc', 'Import music to get started'))}
                            </span>
                        </div>
                        <button className={`android-home-favorite${currentTrack?.isLiked ? ' is-liked' : ''}`} type="button"
                            aria-label={currentTrack?.isLiked ? label('removeFromFavorites', 'Remove from favorites') : label('addToFavorites', 'Add to favorites')}
                            disabled={!currentTrack} onClick={() => callPlayerAction('toggleLike')}>
                            <i className={`fa-${currentTrack?.isLiked ? 'solid' : 'regular'} fa-heart`} />
                        </button>
                    </div>

                    <div className="android-home-progress">
                        <input type="range" min="0" max={Math.max(playback.duration, 1)}
                            value={Math.min(playback.currentTime, playback.duration || 0)}
                            aria-label={label('playbackPosition', 'Playback position')}
                            disabled={!currentTrack || !playback.duration} onChange={seek} />
                        <div>
                            <span>{durationLabel(playback.currentTime)}</span>
                            <span>{durationLabel(playback.duration)}</span>
                        </div>
                    </div>

                    <div className="android-main-controls">
                        <button type="button" aria-label={label('shuffle', 'Shuffle')}
                            aria-pressed={Boolean(playbackModes.shuffle)} disabled={tracks.length < 2}
                            className={playbackModes.shuffle ? 'is-active' : ''}
                            onClick={toggleShuffle}>
                            <i className="fa-solid fa-shuffle" />
                        </button>
                        <button type="button" aria-label={label('previousTrack', 'Previous track')}
                            disabled={!currentTrack} onClick={() => callPlayerAction('prevTrack')}>
                            <i className="fa-solid fa-backward-step" />
                        </button>
                        <button className="android-main-play" type="button" aria-label={playback.isPlaying ? label('pause', 'Pause') : label('play', 'Play')}
                            disabled={!currentTrack && !tracks.length} onClick={playCurrent}>
                            <i className={`fa-solid fa-${playback.isPlaying ? 'pause' : 'play'}`} />
                        </button>
                        <button type="button" aria-label={label('nextTrack', 'Next track')}
                            disabled={!currentTrack} onClick={() => callPlayerAction('nextTrack')}>
                            <i className="fa-solid fa-forward-step" />
                        </button>
                        <button type="button"
                            aria-label={playbackModes.repeat === 'one' ? label('repeatOne', 'Repeat one') : label('repeat', 'Repeat')}
                            aria-pressed={playbackModes.repeat !== 'off'}
                            className={playbackModes.repeat !== 'off' ? 'is-active' : ''}
                            disabled={!currentTrack} onClick={toggleRepeat}>
                            <span className="android-repeat-icon">
                                <i className="fa-solid fa-rotate" />
                                {playbackModes.repeat === 'one' && <small>1</small>}
                            </span>
                        </button>
                    </div>
                    <VolumeControl volume={playback.volume} onChange={event => changeVolume(event.target.value)}
                        onToggleMute={toggleMute} />
                </section>

                <section className="android-recent-section">
                    <div className="android-list-heading">
                        <div>
                            <span className="android-eyebrow">{label('pickUpWhereLeftOff', 'PICK UP WHERE YOU LEFT OFF')}</span>
                            <h2>{label('recentlyAdded', 'Recently added')}</h2>
                        </div>
                        <button type="button" onClick={() => window.switchSection?.('library')}>
                            {label('seeAll', 'See all')} <i className={`fa-solid fa-arrow-${isPersian ? 'left' : 'right'}`} />
                        </button>
                    </div>

                    {recentTracks.length ? (
                        <div className="android-track-list">
                            {recentTracks.map(track => {
                                const image = coverUrl(track, apiBase);
                                const active = Number(track.id) === Number(currentTrack?.id);
                                return (
                                    <button className={`android-track-row${active ? ' is-active' : ''}`} type="button"
                                        key={track.id} onClick={() => playTrack(track)} data-track-id={track.id}>
                                        <span className="android-row-cover">
                                            {image ? <img src={image} alt="" loading="lazy" onError={event => { event.currentTarget.hidden = true; }} />
                                                : <i className="fa-solid fa-music" />}
                                            {active && playback.isPlaying && <span className="android-row-playing"><i /><i /><i /></span>}
                                        </span>
                                        <span className="android-row-copy">
                                            <strong>{track.title || label('untitled', 'Untitled')}</strong>
                                            <span>{track.artist || label('unknownArtist', 'Unknown artist')}</span>
                                        </span>
                                        <span className="android-row-duration">{durationLabel(track.duration)}</span>
                                        <i className="fa-solid fa-play android-row-action" />
                                    </button>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="android-empty-library">
                            <i className="fa-solid fa-headphones-simple" />
                            <span>{label('emptyLibrary', 'Your library is empty')}</span>
                            <button type="button" onClick={() => callPlayerAction('handleImport')}>
                                <i className="fa-solid fa-plus" /> {label('importFirstTrack', 'Import your first track')}
                            </button>
                        </div>
                    )}
                </section>
            </div>

            {fullPlayerOpen && (
                <section className="android-full-player" role="dialog" aria-modal="true"
                    aria-label={label('nowPlaying', 'Now playing')}>
                    {currentCover && <img className="android-full-player-backdrop" src={currentCover} alt="" aria-hidden="true" />}
                    <div className="android-full-player-scrim" aria-hidden="true" />
                    <div className="android-full-player-top">
                        <button type="button" aria-label={label('close', 'Close')} onClick={() => setFullPlayerOpen(false)}>
                            <i className="fa-solid fa-chevron-down" />
                        </button>
                        <span>{label('nowPlaying', 'NOW PLAYING')}</span>
                        <button type="button" aria-label={label('openQueue', 'Play queue')} onClick={toggleQueue}>
                            <i className="fa-solid fa-list-ul" />
                        </button>
                    </div>
                    <div className="android-full-player-art">
                        {currentCover
                            ? <img src={currentCover} alt="" onError={event => { event.currentTarget.hidden = true; }} />
                            : <span><i className="fa-solid fa-music" /></span>}
                    </div>
                    <div className="android-full-player-meta">
                        <div>
                            <strong>{currentTrack?.title || label('nothingPlaying', 'Nothing playing')}</strong>
                            <span>{currentTrack?.artist || label('chooseTrack', 'Choose a track from your library')}</span>
                        </div>
                        <button className={`android-favorite-button${currentTrack?.isLiked ? ' is-liked' : ''}`} type="button"
                            disabled={!currentTrack}
                            aria-label={currentTrack?.isLiked ? label('removeFromFavorites', 'Remove from favorites') : label('addToFavorites', 'Add to favorites')}
                            onClick={() => callPlayerAction('toggleLike')}>
                            <i className={`fa-${currentTrack?.isLiked ? 'solid' : 'regular'} fa-heart`} />
                        </button>
                    </div>
                    <div className="android-progress">
                        <input type="range" min="0" max={Math.max(playback.duration, 1)}
                            value={Math.min(playback.currentTime, playback.duration || 0)}
                            aria-label={label('playbackPosition', 'Playback position')}
                            disabled={!currentTrack || !playback.duration} onChange={seek} />
                        <div><span>{durationLabel(playback.currentTime)}</span><span>{durationLabel(playback.duration)}</span></div>
                    </div>
                    <div className="android-full-player-controls">
                        <button type="button" aria-label={label('shuffle', 'Shuffle')}
                            aria-pressed={Boolean(playbackModes.shuffle)} disabled={tracks.length < 2}
                            className={playbackModes.shuffle ? 'is-active' : ''} onClick={toggleShuffle}>
                            <i className="fa-solid fa-shuffle" />
                        </button>
                        <button type="button" aria-label={label('previousTrack', 'Previous track')} disabled={!currentTrack}
                            onClick={() => callPlayerAction('prevTrack')}><i className="fa-solid fa-backward-step" /></button>
                        <button className="android-main-play" type="button" aria-label={playback.isPlaying ? label('pause', 'Pause') : label('play', 'Play')}
                            disabled={!currentTrack && !tracks.length} onClick={playCurrent}>
                            <i className={`fa-solid fa-${playback.isPlaying ? 'pause' : 'play'}`} />
                        </button>
                        <button type="button" aria-label={label('nextTrack', 'Next track')} disabled={!currentTrack}
                            onClick={() => callPlayerAction('nextTrack')}><i className="fa-solid fa-forward-step" /></button>
                        <button type="button"
                            aria-label={playbackModes.repeat === 'one' ? label('repeatOne', 'Repeat one') : label('repeat', 'Repeat')}
                            aria-pressed={playbackModes.repeat !== 'off'}
                            className={playbackModes.repeat !== 'off' ? 'is-active' : ''}
                            disabled={!currentTrack} onClick={toggleRepeat}>
                            <span className="android-repeat-icon">
                                <i className="fa-solid fa-rotate" />
                                {playbackModes.repeat === 'one' && <small>1</small>}
                            </span>
                        </button>
                    </div>
                    <VolumeControl volume={playback.volume} onChange={event => changeVolume(event.target.value)}
                        onToggleMute={toggleMute} />
                    <div className="android-player-quick-actions">
                        <button type="button" onClick={toggleQueue}>
                            <i className="fa-solid fa-list-ul" /> {label('openQueue', 'Play queue')}
                        </button>
                        <button type="button" onClick={() => window.switchSection?.('library')}>
                            <i className="fa-solid fa-music" /> {label('navLibText', 'Library')}
                        </button>
                    </div>
                </section>
            )}
        </main>
    );
}

export default AndroidHome;
