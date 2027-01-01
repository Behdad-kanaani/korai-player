
function renderHomePremium() {
    const data = {
        tracks: [...(window.tracks || [])],
        currentTrack: window.currentTrack || null,
        currentTrackId: window.currentTrackId ?? null,
        isPlaying: Boolean(window.isPlaying),
        playbackModes: window.getPlaybackModes?.() || { shuffle: false, repeat: 'off' },
        volume: Number(window.audioElement?.volume ?? 0.7),
        apiPort: window.apiPort || 3000,
        language: document.documentElement.lang || 'en',
        welcomeMessage: typeof getDynamicWelcomeMessage === 'function' ? getDynamicWelcomeMessage() : 'Welcome',
        greeting: typeof getTimeBasedGreeting === 'function' ? getTimeBasedGreeting() : ''
    };
    if (window.KoraiPlayerReact?.renderHome) {
        window.KoraiPlayerReact.renderHome(data);
    } else {
        window.dispatchEvent(new CustomEvent('korai:render-home', { detail: data }));
    }
}
function playRandomHomeMix() {
    try {
        const source = [...(window.tracks || [])];
        if (!source.length) {
            if (typeof showNotification === 'function') showNotification(currentLanguage === 'fa' ? 'کتابخانه هنوز آهنگی ندارد' : 'Your library is empty', 'info');
            return;
        }
        for (let i = source.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [source[i], source[j]] = [source[j], source[i]];
        }
        const mix = source.slice(0, Math.min(12, source.length));
        if (typeof playTrack === 'function') playTrack(mix[0].id, 'playlist', 'home-shuffle', mix);
        if (typeof showNotification === 'function') showNotification(currentLanguage === 'fa' ? 'میکس تصادفی شروع شد' : 'Shuffle mix started', 'success');
    } catch (error) {
        console.warn('playRandomHomeMix error', error);
    }
}
window.playRandomHomeMix = playRandomHomeMix;

function getDynamicWelcomeMessage() {
    const hour = new Date().getHours();
    const baseMessage = hour >= 5 && hour < 12 ? t('goodMorning')
        : hour >= 12 && hour < 17 ? t('goodAfternoon')
            : hour >= 17 && hour < 21 ? t('goodEvening') : t('goodNight');

    let userName = '';
    if (window.electronAPI && typeof window.electronAPI.getSystemUser === 'function') {
        userName = window.electronAPI.getSystemUser() || '';
    }

    if (userName) return `${baseMessage}, ${userName}`;
    return `${baseMessage}! ${t('readyToPlayQuestion')}`;
}

function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return t('morningSession');
    if (hour >= 12 && hour < 17) return t('afternoonBeats');
    if (hour >= 17 && hour < 21) return t('eveningVibes');
    return t('nightMode');
}

// Minimal animate helpers
function playTopSuggestions() {
    const suggestions = typeof getFallbackSuggestions === 'function' ? getFallbackSuggestions(window.tracks || [], 12) : [];
    if (!suggestions.length) {
        if (typeof showNotification === 'function') showNotification(typeof t === 'function' ? (t('emptyLibrary') || 'No tracks available') : 'No tracks available', 'warning');
        return;
    }
    const firstTrack = suggestions[0];
    if (typeof playTrack === 'function') playTrack(firstTrack.id, 'playlist', 'daily-mix', suggestions);
    if (typeof showNotification === 'function') showNotification(`${t('shuffleMix')} — ${t('playingArtist')}`, 'success');
}

// Expose as default renderer
window.renderHome = renderHomePremium;
