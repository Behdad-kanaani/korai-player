import React, { useEffect, useState } from 'react';

export default function PlaybackMetadata() {
    const [playback, setPlayback] = useState({ track: null, coverUrl: null, isPlaying: false });
    const [coverFailed, setCoverFailed] = useState(false);

    useEffect(() => {
        const handlePlayback = event => {
            setPlayback(event.detail);
            setCoverFailed(false);
        };
        window.addEventListener('korai:player-state', handlePlayback);
        return () => window.removeEventListener('korai:player-state', handlePlayback);
    }, []);

    const track = playback.track;
    return (
        <div className="player-left-song-info player-zone player-zone-now">
            <div className={`song-cover-frame${playback.isPlaying ? ' playing' : ''}`} id="playerAlbumArt">
                {track && playback.coverUrl && !coverFailed
                    ? <img src={playback.coverUrl} alt={track.title || 'Cover'} onError={() => setCoverFailed(true)} />
                    : <i className="fa-solid fa-music fallback-icon" />}
            </div>
            <div className="song-metadata">
                <h4 id="playerTitle" className="truncate-text" data-translate={!track ? 'readyToPlay' : undefined}>
                    {track?.title || 'Ready to Play'}
                </h4>
                <p id="playerArtist" className="truncate-text" data-translate={!track ? 'selectTrack' : undefined}>
                    {track?.artist || 'Select a track'}
                </p>
            </div>
        </div>
    );
}
