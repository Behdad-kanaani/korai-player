import React, { useEffect, useState } from 'react';

export default function TitleBar() {
    const [isMaximized, setIsMaximized] = useState(false);

    useEffect(() => {
        let disposed = false;
        let removeStateListener;

        window.electronAPI?.getWindowState?.().then(state => {
            if (!disposed) setIsMaximized(Boolean(state?.isMaximized));
        }).catch(() => {});

        removeStateListener = window.electronAPI?.onWindowStateChanged?.(state => {
            setIsMaximized(Boolean(state?.isMaximized));
        });

        return () => {
            disposed = true;
            removeStateListener?.();
        };
    }, []);

    return (
        <div className="custom-title-bar">
            <div className="title-bar-brand">
                <i className="fa-solid fa-compact-disc spin-logo titlebar-logo-icon" aria-hidden="true" />
                <span>KORAI Music Player</span>
                <span id="versionStatus" className="version-status-badge">--</span>
                <button
                    className="github-star-btn"
                    id="githubRepoBtn"
                    type="button"
                    onClick={() => window.electronAPI.openExternalLink('https://github.com/Behdad-kanaani/korai-player')}
                >
                    <span className="github-btn-content">
                        <i className="fa-brands fa-github" aria-hidden="true" />
                        <span data-translate="githubStar">Star on GitHub</span>
                    </span>
                    <span className="github-btn-glow" />
                </button>
            </div>
            <div className="title-bar-controls">
                <button
                    className="win-btn"
                    id="winMinimizeBtn"
                    type="button"
                    aria-label="Minimize window"
                    onClick={() => window.electronAPI.minimizeWindow()}
                >
                    <i className="fa-solid fa-minus" aria-hidden="true" />
                </button>
                <button
                    className="win-btn"
                    id="winMaximizeBtn"
                    type="button"
                    aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
                    onClick={() => window.electronAPI.maximizeWindow()}
                >
                    <i className={`fa-${isMaximized ? 'regular fa-window-restore' : 'regular fa-square'}`} aria-hidden="true" />
                </button>
                <button
                    className="win-btn close"
                    id="winCloseBtn"
                    type="button"
                    aria-label="Close window"
                    onClick={() => window.electronAPI.closeWindow()}
                >
                    <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
            </div>
        </div>
    );
}
