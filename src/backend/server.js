// Backend server for the KORAI music player.

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const http = require('http');
const https = require('https');
const { URL, fileURLToPath } = require('url');
const mm = require('music-metadata');
const { initDatabase, getDb } = require('./database');
const { analyzeAudioFile } = require('./analyzer');
const { 
    getPersonalizedRecommendations, 
    calculateContentSimilarity,
    generateListenerProfile,
    updateUserHistory, 
    loadUserHistory, 
    getDiscoveryRecommendations 
} = require('./recommender');
const { analyzeBPM, decodeAudioToMono } = require('./bpmDetector');
const { detectMusicalKey } = require('./keyDetector');
const { analyzeVoiceFile, compareVoiceFingerprints } = require('./voiceAnalyzer');
const { findDuplicateGroups } = require('./duplicateDetector');
const { exportToM3U, exportToPLS, exportLibraryToCSV, exportPlaylistToCSV, 
        importFromM3U, importFromPLS, importFromXSPF, importFromASX, 
        importFromWPL, importFromJSON } = require('./playlistExporter');
const { getTracksFromCue, generateCueSheet } = require('./cueParser');
const AudioSeparator = require('./audioSeparator');
const os = require('os');
const { spawn } = require('child_process');
const PluginManager = require('./pluginManager');
const PluginHost = require('./pluginHost');
const { setupPluginRoutes } = require('./pluginRoutes');
const PluginSettings = require('./pluginSettings');
const PluginPerformanceMonitor = require('./pluginPerformanceMonitor');
const { createRateLimiter, assertSafeUrl, fetchSafeUrl, resolveSafePath, resolveExistingFile } = require('./securityUtils');
const { filterAvailableTracks } = require('./trackAvailability');
const { planAudioImport } = require('./libraryImport');
const { normalizeTagUpdates, normalizeTrackIds } = require('./tagUpdates');
const { rangeFromHeader } = require('./byteRange');
const { MOODS, buildListeningOverview, buildBehaviorOverview, getLibraryHealth, discoverTracks, filterPlaylist, parseLrc, measurePcmDiagnostics, measureStandardLoudness } = require('./intelligence');

const MAX_REMOTE_AUDIO_BYTES = 250 * 1024 * 1024;
const MAX_PROXY_HTML_BYTES = 5 * 1024 * 1024;

async function fetchWithTimeout(url, options = {}, timeoutMs = 30_000) {
    // Never use the ambient Fetch implementation for user-influenced URLs:
    // fetchSafeUrl validates every redirect and pins the DNS result to the
    // socket, preventing DNS rebinding between validation and connection.
    return fetchSafeUrl(String(url), {
        allowHttp: true,
        headers: options.headers || {},
        allowHosts: options.allowHosts,
        timeoutMs,
        maxRedirects: 5
    });
}

async function streamRemoteAudio(response, res) {
    if (!response.body) throw new Error('Remote response has no body');
    const contentLength = Number(response.headers.get('content-length'));
    if (Number.isFinite(contentLength) && contentLength > MAX_REMOTE_AUDIO_BYTES) {
        throw new Error('Remote audio file exceeds size limit');
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', response.headers.get('content-type') || 'audio/mpeg');
    res.setHeader('Content-Disposition', `attachment; filename=\"musicdel_${Date.now()}.mp3\"`);
    if (Number.isFinite(contentLength)) res.setHeader('Content-Length', String(contentLength));

    const reader = response.body.getReader();
    let bytes = 0;
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            bytes += value.byteLength;
            if (bytes > MAX_REMOTE_AUDIO_BYTES) {
                await reader.cancel();
                if (!res.headersSent) res.status(413);
                break;
            }
            if (!res.write(Buffer.from(value))) {
                await new Promise(resolve => res.once('drain', resolve));
            }
        }
    } finally {
        try { await reader.cancel(); } catch {}
        if (!res.writableEnded) res.end();
    }
}

async function responseTextBounded(response, maxBytes) {
    const declared = Number(response.headers.get('content-length'));
    if (Number.isFinite(declared) && declared > maxBytes) throw new Error('Remote response exceeds size limit');
    let bytes = 0;
    const chunks = [];
    if (!response.body) return '';
    const reader = response.body.getReader();
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > maxBytes) {
            await reader.cancel();
            throw new Error('Remote response exceeds size limit');
        }
        chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks).toString('utf8');
}

async function writeResponseToFile(response, destPath, maxBytes = MAX_REMOTE_AUDIO_BYTES) {
    const declared = Number(response.headers.get('content-length'));
    if (Number.isFinite(declared) && declared > maxBytes) throw new Error('Remote file exceeds size limit');
    if (!response.body) throw new Error('Remote response has no body');
    const tempPath = `${destPath}.part`;
    let bytes = 0;
    try {
        await fs.promises.rm(tempPath, { force: true });
        const output = fs.createWriteStream(tempPath, { flags: 'wx' });
        const reader = response.body.getReader();
        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                bytes += value.byteLength;
                if (bytes > maxBytes) {
                    await reader.cancel();
                    throw new Error('Remote file exceeds size limit');
                }
                if (!output.write(Buffer.from(value))) await new Promise(resolve => output.once('drain', resolve));
            }
            await new Promise((resolve, reject) => output.end(err => err ? reject(err) : resolve()));
        } catch (error) {
            try { output.destroy(); } catch {}
            throw error;
        }
        await fs.promises.rename(tempPath, destPath);
        return { bytes };
    } catch (error) {
        try { await fs.promises.rm(tempPath, { force: true }); } catch {}
        throw error;
    }
}

function extensionFromContentType(contentType, fallback = '.mp3') {
    const value = String(contentType || '').toLowerCase().split(';')[0].trim();
    const map = {
        'audio/mpeg': '.mp3', 'audio/mp3': '.mp3', 'audio/wav': '.wav', 'audio/x-wav': '.wav',
        'audio/ogg': '.ogg', 'audio/mp4': '.m4a', 'audio/x-m4a': '.m4a', 'audio/flac': '.flac',
        'audio/aac': '.aac', 'audio/x-ms-wma': '.wma'
    };
    return map[value] || fallback;
}

// Arbitrary media URLs are fetched only through fetchSafeUrl. Delegating
// untrusted URLs to yt-dlp would bypass DNS pinning and redirect validation.

const app = express();
let serverUserDataPath = null;
let userHistory = {};
const perfDiagnostics = [];
const MAX_PERF_DIAGNOSTICS = 500;

const { safeAssign } = require('./securityUtils');

app.use(cors({
    origin: (origin, cb) => {
        // Allow the local KORAI renderer, loopback API clients, and no-origin requests.
        if (!origin) return cb(null, true);
        const allowed = [
            'http://localhost',
            'http://127.0.0.1',
            'https://localhost',
            'https://127.0.0.1',
            'korai://app'
        ];
        try {
            const url = new URL(origin);
            const base = `${url.protocol}//${url.hostname}`;
            if (allowed.includes(base)) return cb(null, true);
        } catch (e) {}
        cb(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Range', 'Authorization', 'Cache-Control']
}));
// Apply coarse and endpoint-specific API limits before body parsing so request
// bursts are rejected before JSON/form parsing consumes CPU or memory.
const diagnosticsLimiter = createRateLimiter(20, 60_000);
app.use('/api', createRateLimiter(200, 60_000));
app.use('/api/diagnostics/perf', diagnosticsLimiter);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Independent budgets for network, analysis, state-changing, diagnostics, and
// lightweight health endpoints. These complement the API-wide ceiling.
// They complement the coarse API-wide limiter and prevent expensive endpoints
// from monopolizing the local service.
const expensiveOperationLimiter = createRateLimiter(6, 60_000);
const mediaAnalysisLimiter = createRateLimiter(3, 60_000);
const networkOperationLimiter = createRateLimiter(8, 60_000);
const mutationLimiter = createRateLimiter(30, 60_000);
const mediaStreamLimiter = createRateLimiter(120, 60_000);
const healthLimiter = createRateLimiter(120, 60_000);

// =============================================================================
// MUSICDEL PROXY ENDPOINTS
// =============================================================================

/**
 * Proxy endpoint for MusicDel search and page fetching
 * POST /api/proxy/musicdel
 * 
 * Request body: { url: "https://musicdel.ir/..." }
 * Response: HTML content of the requested page
 */
app.post('/api/proxy/musicdel', networkOperationLimiter, async (req, res) => {
    try {
        const { url } = req.body;
        
        if (!url) {
            return res.status(400).json({ error: 'URL is required' });
        }

        const targetUrl = await assertSafeUrl(url, {
            allowHosts: ['musicdel.ir', 'www.musicdel.ir', 'dl.musicdel.ir']
        });

        console.debug(`Proxy request to: ${targetUrl.toString()}`);

        

        const response = await fetchSafeUrl(targetUrl.href, {
            allowHosts: ['musicdel.ir', 'www.musicdel.ir', 'dl.musicdel.ir'],
            timeoutMs: 30_000,
            maxRedirects: 5,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'fa-IR,fa;q=0.9,en-US;q=0.8,en;q=0.7',
                'Cache-Control': 'no-cache'
            }
        });

        if (!response.ok) {
            if (response.body) await response.body.cancel();
            console.warn(`Proxy response not OK: ${response.status} for ${url}`);
            return res.status(response.status).json({ 
                error: `Server responded with status ${response.status}` 
            });
        }

        const html = await responseTextBounded(response, MAX_PROXY_HTML_BYTES);
        
        // Add cache control headers to prevent caching
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(html);

    } catch (error) {
        console.error(' Proxy error:', error.message);
        
        // Specific error handling
        let statusCode = 500;
        let errorMessage = 'Internal server error';
        
        if (error.code === 'ECONNREFUSED') {
            statusCode = 503;
            errorMessage = 'Could not connect to musicdel.ir. Please check your internet connection.';
        } else if (error.code === 'ENOTFOUND') {
            statusCode = 404;
            errorMessage = 'musicdel.ir could not be resolved. Please check your DNS settings.';
        } else if (error.message.includes('timeout')) {
            statusCode = 408;
            errorMessage = 'Request to musicdel.ir timed out. Please try again.';
        }
        
        res.status(statusCode).json({ error: errorMessage });
    }
});

/**
 * Proxy endpoint for direct MusicDel file download
 * GET /api/proxy/musicdel/download?url=...
 * 
 * Query param: url - Direct download URL from musicdel.ir
 * Response: Audio file with proper headers
 */
app.get('/api/proxy/musicdel/download', networkOperationLimiter, async (req, res) => {
    try {
        const { url } = req.query;
        
        if (!url) {
            return res.status(400).json({ error: 'URL is required' });
        }

        const targetUrl = await assertSafeUrl(url, {
            allowHosts: ['musicdel.ir', 'www.musicdel.ir', 'dl.musicdel.ir']
        });

        console.debug(`Proxy download from: ${targetUrl.toString()}`);

        
        const response = await fetchSafeUrl(targetUrl.href, {
            allowHosts: ['musicdel.ir', 'www.musicdel.ir', 'dl.musicdel.ir'],
            timeoutMs: 60_000,
            maxRedirects: 5,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Accept': '*/*',
                'Accept-Language': 'fa-IR,fa;q=0.9,en-US;q=0.8,en;q=0.7'
            }
        });
        if (!response.ok) {
            if (response.body) await response.body.cancel();
            throw new Error(`Download failed: ${response.status}`);
        }
        return streamRemoteAudio(response, res);

    } catch (error) {
        console.error(' Proxy download error:', error.message);
        res.status(500).json({ error: error.message });
    }
});

/**
 * Search MusicDel using the official search-html.php API
 * POST /api/search/musicdel
 *
 * Request body: { query: "song name" }
 * Response: { results: [ { title, subtitle, thumbnail, url } ] }
 */
app.post('/api/search/musicdel', networkOperationLimiter, async (req, res) => {
    try {
        const { query } = req.body;

        if (!query || query.trim().length < 2) {
            return res.status(400).json({ error: 'Search query must be at least 2 characters' });
        }

        const MUSICDEL_SEARCH_API = 'https://musicdel.ir/wp-content/themes/musicdel2/api/search-html.php';
        const encodedQuery = encodeURIComponent(query.trim());

        console.debug(`Searching MusicDel for: ${encodedQuery}`);

        
        const searchUrl = new URL(MUSICDEL_SEARCH_API);
        searchUrl.searchParams.set('q', query.trim());
        const safeSearchUrl = await assertSafeUrl(searchUrl.toString(), {
            allowHosts: ['musicdel.ir', 'www.musicdel.ir']
        });

        const response = await fetchSafeUrl(safeSearchUrl.href, {
            allowHosts: ['musicdel.ir', 'www.musicdel.ir'],
            timeoutMs: 30_000,
            maxRedirects: 5,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'fa-IR,fa;q=0.9,en-US;q=0.8,en;q=0.7'
            }
        });

        if (!response.ok) {
            if (response.body) await response.body.cancel();
            console.warn(`MusicDel search failed with status: ${response.status}`);
            return res.status(response.status).json({ error: `MusicDel search failed with status ${response.status}` });
        }

        const html = await response.text();

        // Extract result items using regex (since we want to avoid adding cheerio just for this)
        const results = [];
        const figureRegex = /<figure class="result">(.*?)<\/figure>/gs;
        let figureMatch;

        while ((figureMatch = figureRegex.exec(html)) !== null) {
            const figureHtml = figureMatch[1];
            const linkMatch = figureHtml.match(/<a href="([^"]+)"/);
            const titleMatch = figureHtml.match(/<figcaption>.*?<span>(.*?)<\/span>/);
            const artistMatch = figureHtml.match(/<figcaption>.*?<span>(.*?)<\/span>.*?<span>(.*?)<\/span>/s);
            const imgMatch = figureHtml.match(/<img[^>]+src="([^"]+)"/);

            let link = linkMatch ? linkMatch[1] : null;
            if (link && link.startsWith('/')) {
                link = 'https://musicdel.ir' + link;
            }

            let title = titleMatch ? titleMatch[1].trim() : 'Unknown Title';
            let artist = artistMatch ? artistMatch[2].trim() : 'Unknown Artist';

            let thumbnail = imgMatch ? imgMatch[1] : null;
            if (thumbnail && !thumbnail.startsWith('http')) {
                thumbnail = 'https://musicdel.ir' + thumbnail;
            }

            if (link) {
                results.push({
                    id: link,
                    url: link,
                    title: title,
                    subtitle: artist,
                    thumbnail: thumbnail || ''
                });
            }
        }

        console.debug(` MusicDel search found ${results.length} results`);

        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.json({ results });

    } catch (error) {
        console.error(' MusicDel search error:', error.message);
        res.status(500).json({ error: 'Failed to search MusicDel: ' + error.message });
    }
});

// =============================================================================
// GLOBAL SEARCH PROXY
// =============================================================================

/**
 * GET /api/search/global
 * Proxies KORAI's public music search without exposing a third-party HTTP
 * endpoint directly to the renderer. If the upstream is unavailable we return
 * a clear 503 instead of demo/fake results.
 */
app.get('/api/search/global', networkOperationLimiter, async (req, res) => {
    const query = String(req.query.query || '').trim();
    const filter = String(req.query.filter || 'songs').trim().toLowerCase();
    const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit || '24', 10) || 24));
    const allowedFilters = new Set(['songs', 'albums', 'artists', 'playlists']);

    if (query.length < 2 || query.length > 160) {
        return res.status(400).json({ error: 'Search query must be between 2 and 160 characters' });
    }
    if (!allowedFilters.has(filter)) {
        return res.status(400).json({ error: 'Invalid search filter' });
    }

    try {
        const upstream = new URL('http://music.korai.ir/');
        upstream.searchParams.set('action', 'search');
        upstream.searchParams.set('q', query);
        upstream.searchParams.set('filter', filter);
        upstream.searchParams.set('limit', String(limit));

        const safeUrl = await assertSafeUrl(upstream.toString(), {
            allowHosts: ['music.korai.ir'],
            allowHttp: true
        });
        const response = await fetchWithTimeout(safeUrl, {
            headers: {
                'User-Agent': 'KORAI-Player/1.6.2',
                'Accept': 'application/json'
            },
            allowHosts: ['music.korai.ir']
        }, 15_000);

        if (!response.ok) {
            return res.status(503).json({ error: `Global search service responded with ${response.status}` });
        }

        const text = await responseTextBounded(response, 2 * 1024 * 1024);
        let payload;
        try {
            payload = JSON.parse(text);
        } catch {
            return res.status(502).json({ error: 'Global search returned invalid JSON' });
        }

        const results = Array.isArray(payload?.results)
            ? payload.results.slice(0, limit)
            : Array.isArray(payload?.items)
                ? payload.items.slice(0, limit)
                : [];

        res.setHeader('Cache-Control', 'no-store');
        res.json({ results });
    } catch (error) {
        console.warn('[global-search] upstream unavailable:', error.message);
        res.status(503).json({ error: 'Global search is temporarily unavailable' });
    }
});

// =============================================================================
// END OF MUSICDEL PROXY ENDPOINTS
// =============================================================================

// ... (بقیه کدهای server.js - همه اندپوینت‌های موجود بدون تغییر می‌مانند)

const SYSTEM_FOLDERS_TO_SKIP = new Set([
    '$recycle.bin', 'recycle.bin', 'system volume information', 'windows', 
    'programdata', 'program files', 'program files (x86)', 'boot', 
    'perflogs', 'recovery', 'msocache', 'config.msi', 'cache', 
    'temp', 'tmp', 'appdata', 'local settings', 'winnt',
    'windows defender', 'windows nt', 'microsoft shared', 
    'common files', 'reference assemblies', 'assembly',
    'package cache', 'installer', 'servicing', 'speech', 
    'fonts', 'infusedapps', 'system32', 'syswow64', 'winsxs'
]);

const SKIP_PATH_PATTERNS = [
    /[\\/]ProgramData[\\/]Microsoft[\\/]Windows[\\/]WER/i,
    /[\\/]ProgramData[\\/]Microsoft[\\/]Windows[\\/]WindowsApps/i,
    /[\\/]ProgramData[\\/]Microsoft[\\/]Windows Defender/i,
    /[\\/]System32[\\/]/i,
    /[\\/]SysWOW64[\\/]/i,
    /[\\/]Windows[\\/]System32/i,
    /[\\/]Windows[\\/]SysWOW64/i,
    /[\\/]Windows[\\/]winsxs/i,
    /[\\/]Windows[\\/]Boot/i,
    /[\\/]Windows[\\/]Fonts/i,
    /[\\/]Windows[\\/]Installer/i,
    /[\\/]Windows[\\/]servicing/i,
    /[\\/]Windows[\\/]SoftwareDistribution/i,
    /[\\/]Windows[\\/]CSC/i,
    /[\\/]Windows[\\/]Prefetch/i,
    /[\\/]Windows[\\/]ServiceProfiles/i,
    /[\\/]Config[\\/]SystemProfile/i,
    /[\\/]AppData[\\/]Local[\\/]Temp/i,
    /[\\/]AppData[\\/]Local[\\/]Microsoft[\\/]Windows[\\/]INetCache/i,
    /[\\/]AppData[\\/]Local[\\/]Microsoft[\\/]Windows[\\/]Caches/i,
    /[\\/]AppData[\\/]Local[\\/]Microsoft[\\/]Windows[\\/]Explorer/i,
];

function shouldSkipDirectory(dirPath) {
    const normalizedPath = dirPath.toLowerCase();
    const pathParts = normalizedPath.split(/[\\/]/);
    for (const part of pathParts) {
        if (SYSTEM_FOLDERS_TO_SKIP.has(part)) return true;
    }
    for (const pattern of SKIP_PATH_PATTERNS) {
        if (pattern.test(dirPath)) return true;
    }
    return false;
}

async function scanDirectoryRecursively(dirPath, audioExtensions, files, maxDepth = 100, currentDepth = 0, silent = true) {
    try {
        if (shouldSkipDirectory(dirPath)) return;
        await fs.promises.access(dirPath, fs.constants.R_OK);
        const entries = await fs.promises.readdir(dirPath, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(dirPath, entry.name);
            try {
                if (entry.isDirectory()) {
                    if (entry.name.startsWith('.') || entry.name.startsWith('$')) continue;
                    if (currentDepth < maxDepth) {
                        await scanDirectoryRecursively(fullPath, audioExtensions, files, maxDepth, currentDepth + 1, silent);
                    }
                } else if (entry.isFile()) {
                    const ext = path.extname(entry.name).toLowerCase();
                    if (audioExtensions.includes(ext)) {
                        files.push(fullPath);
                        if (!silent) console.debug(`[scan] Found audio file: ${fullPath}`);
                    }
                }
            } catch (entryErr) {
                if (!silent && entryErr.code !== 'EPERM' && entryErr.code !== 'EACCES') {
                    console.warn(`[scan] Cannot access: ${fullPath}`, entryErr.message);
                }
            }
        }
    } catch (err) {
        if (!silent && err.code !== 'EPERM' && err.code !== 'EACCES') {
            console.error(`[scan] Error scanning directory ${dirPath}:`, err.message);
        }
    }
}

async function downloadFile(fileUrl, destPath, redirectCount = 0) {
    if (redirectCount > 5) throw new Error('Too many redirects');
    const urlObj = await assertSafeUrl(fileUrl, { allowHttp: true });
    const response = await fetchWithTimeout(urlObj, { redirect: 'manual' }, 30_000);
    if (response.status >= 300 && response.status < 400 && response.headers.get('location')) {
        const redirectUrl = new URL(response.headers.get('location'), urlObj).href;
        return downloadFile(redirectUrl, destPath, redirectCount + 1);
    }
    if (!response.ok) throw new Error(`Server responded with status code: ${response.status}`);
    await writeResponseToFile(response, destPath, MAX_REMOTE_AUDIO_BYTES);
}


function setupRoutes() {
    const fileOperationLimiter = createRateLimiter(20, 60_000);
    const getAvailableTracks = (db) => filterAvailableTracks(db.getAllTracks());
    const duplicateScans = new Map();
    let activeDuplicateScanId = null;

    app.post('/api/duplicates/scan', expensiveOperationLimiter, (req, res) => {
        try {
            if (activeDuplicateScanId) {
                const activeScan = duplicateScans.get(activeDuplicateScanId);
                if (activeScan?.status === 'running') {
                    return res.status(202).json({ scanId: activeScan.id, status: activeScan.status });
                }
                activeDuplicateScanId = null;
            }

            const db = getDb();
            const tracksToScan = getAvailableTracks(db);
            const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            const scan = {
                id,
                status: 'running',
                completed: 0,
                total: tracksToScan.length,
                phase: 'hash',
                groups: [],
                scannedTracks: 0,
                scanErrors: [],
                error: null
            };
            duplicateScans.set(id, scan);
            activeDuplicateScanId = id;
            while (duplicateScans.size > 3) duplicateScans.delete(duplicateScans.keys().next().value);
            res.status(202).json({ scanId: id, status: scan.status, total: scan.total });

            findDuplicateGroups(tracksToScan, (completed, total, phase) => {
                scan.completed = completed;
                scan.total = total;
                scan.phase = phase;
            }).then(result => {
                scan.groups = result.groups.map(group => ({
                    type: group.type,
                    evidence: group.evidence,
                    mixedEvidence: group.mixedEvidence,
                    recommendedKeepTrackId: group.recommendedKeepTrackId,
                    tracks: group.tracks.map(track => ({
                        id: track.id,
                        title: track.title,
                        artist: track.artist,
                        duration: track.duration,
                        bitrate: track.bitrate,
                        codec: track.codec,
                        playCount: track.playCount,
                        isLiked: track.isLiked,
                        hasCover: track.hasCover,
                        format: path.extname(track.filePath).slice(1).toUpperCase()
                    }))
                }));
                scan.scannedTracks = result.scannedTracks;
                scan.scanErrors = result.scanErrors.map(error => ({
                    trackId: error.trackId,
                    message: error.message
                }));
                scan.scanWarnings = result.scanWarnings;
                scan.completed = scan.total;
                scan.phase = 'complete';
                scan.status = 'complete';
                if (activeDuplicateScanId === id) activeDuplicateScanId = null;
            }).catch(error => {
                scan.status = 'failed';
                scan.error = error.message;
                if (activeDuplicateScanId === id) activeDuplicateScanId = null;
                console.error('[duplicates] Scan failed:', error);
            });
        } catch (error) {
            console.error('[duplicates] Could not start scan:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/duplicates/scan/:scanId', (req, res) => {
        const scan = duplicateScans.get(req.params.scanId);
        if (!scan) return res.status(404).json({ error: 'Duplicate scan not found' });
        res.set('Cache-Control', 'no-store');
        res.json(scan);
    });

    app.get('/api/settings', (req, res) => {
        try {
            const db = getDb();
            res.json(db.getSettings());
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/settings', mutationLimiter, (req, res) => {
        try {
            const db = getDb();
            const updated = db.updateSettings(req.body);
            res.json(updated);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/settings/export', (req, res) => {
        try {
            const db = getDb();
            const exportData = {
                version: 1,
                exportedAt: Date.now(),
                settings: db.getSettings(),
                eqPresets: req.app.locals.eqPresets || {},
                playlists: db.getPlaylists(),
                likedTracks: getAvailableTracks(db).filter(t => t.isLiked).map(t => t.id)
            };
            res.json(exportData);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/settings/import', mutationLimiter, (req, res) => {
        try {
            const { settings, eqPresets, playlists, likedTracks } = req.body;
            const db = getDb();
            if (settings) db.updateSettings(settings);
            if (eqPresets) req.app.locals.eqPresets = eqPresets;
            res.json({ success: true });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });


    // Reset all settings to defaults
    app.post('/api/settings/reset', mutationLimiter, (req, res) => {
        try {
            const db = getDb();
            const defaultSettings = {
                gaplessEnabled: true,
                crossfadeDuration: 0,
                repeatMode: 'off',
                shuffleDefault: false,
                resumeOnStart: false,
                defaultVolume: 70,
                audioOutput: 'stereo',
                direction: 'ltr',
                fontSize: 'medium',
                showAlbumArt: true,
                scanPath: '',
                formats: ['mp3', 'wav', 'flac', 'ogg', 'm4a'],
                autoScan: false,
                maxScanDepth: 100,
                autoActivatePlugins: true,
                hotReload: false,
                hookTimeout: 5000,
                pluginMemory: 64,
                aiRecommendations: true,
                discoveryMode: true,
                weightLike: 0.40,
                weightPlay: 0.12,
                weightSkip: 0.30,
                weightRepeat: 0.25,
                weightPlaylistAdd: 0.15,
                diversityBoost: 0.85,
                stayInTray: true,
                trayNotification: true,
                autoUpdate: true,
                updateInterval: 24,
                performanceMode: false,
                debugLogs: false,
                eq: [0, 0, 0, 0, 0]
            };
            db.updateSettings(defaultSettings);
            res.json({ success: true, settings: defaultSettings });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Clear cache
    app.post('/api/settings/clear-cache', mutationLimiter, (req, res) => {
        try {
            const userDataPath = serverUserDataPath;
            if (!userDataPath) throw new Error('User data path not set');
            
            // Clear in-memory performance diagnostics. No telemetry is persisted to disk.
            perfDiagnostics.length = 0;

            // Clear temp files
            const tempDir = path.join(userDataPath, 'temp_extract');
            if (fs.existsSync(tempDir)) {
                fs.rmSync(tempDir, { recursive: true, force: true });
                fs.mkdirSync(tempDir, { recursive: true });
            }
            
            // The downloads directory contains audio files referenced by library tracks.
            // It is persistent user data, not disposable cache.
            res.json({ success: true });
        } catch (error) {
            console.error('Clear cache error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/health', healthLimiter, (req, res) => {
        res.json({ status: 'ok', timestamp: Date.now() });
    });

    app.post('/api/diagnostics/perf', express.json({ limit: '256kb' }), (req, res) => {
        try {
            const payload = req.body && (req.body.metrics || req.body);
            if (!payload) return res.status(400).json({ error: 'No metrics provided' });
            const entries = (Array.isArray(payload) ? payload : [payload]).slice(0, 50);
            for (const entry of entries) {
                if (!entry || typeof entry !== 'object') continue;
                perfDiagnostics.push(safeAssign({ receivedAt: Date.now() }, entry));
            }
            if (perfDiagnostics.length > MAX_PERF_DIAGNOSTICS) {
                perfDiagnostics.splice(0, perfDiagnostics.length - MAX_PERF_DIAGNOSTICS);
            }
            res.json({ success: true, persisted: false, count: entries.length });
        } catch (error) {
            console.error('Performance diagnostics endpoint error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/tracks', (req, res) => {
        res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.set('Pragma', 'no-cache');
        res.set('Expires', '0');
        try {
            const db = getDb();
            const tracks = getAvailableTracks(db)
                .map(track => ({
                    ...track,
                    filePath: undefined,
                    coverPath: undefined,
                    coverUrl: track.hasCover ? `/api/tracks/${track.id}/cover` : null,
                    isAvailable: true
                }));
            res.json(tracks);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/tracks/liked-status', (req, res) => {
        res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.set('Pragma', 'no-cache');
        res.set('Expires', '0');
        try {
            const db = getDb();
            const likedMap = {};
            const all = getAvailableTracks(db);
            all.forEach(t => {
                if (t.isLiked) likedMap[t.id] = true;
            });
            res.json(likedMap);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/tracks/:id/cover', mediaStreamLimiter, (req, res) => {
        try {
            const db = getDb();
            const track = getAvailableTracks(db).find(item => item.id === parseInt(req.params.id));
            const safeCoverPath = track && track.coverPath
                ? resolveSafePath(track.coverPath, serverUserDataPath || os.homedir())
                : null;
            if (!track || !track.hasCover || !track.coverPath || !safeCoverPath || !fs.existsSync(safeCoverPath)) {
                return res.status(404).json({ error: 'Cover not found' });
            }
            res.sendFile(safeCoverPath);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/tracks/:id/stream', mediaStreamLimiter, (req, res) => {
        try {
            const db = getDb();
            const trackId = parseInt(req.params.id);
            const track = db.getTrackById(trackId);

            // FIX: Check if track exists and has a valid filePath
            if (!track) {
                console.warn(`[stream] Track ${trackId} not found in database`);
                return res.status(404).json({ error: 'Track not found in database' });
            }

            if (!track.filePath || track.filePath.trim() === '') {
                console.warn(`[stream] Track ${trackId} has no file path`);
                return res.status(400).json({ error: 'Track has no file path' });
            }

            // FIX: Normalize path and check if file exists
            const normalizedPath = resolveExistingFile(track.filePath, {
                allowedExtensions: ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma']
            });
            if (!normalizedPath) {
                console.warn(`[stream] File not found: ${track.filePath}`);
                return res.status(404).json({ error: 'Audio file not found on disk' });
            }

            const stat = fs.statSync(normalizedPath);
            const fileSize = stat.size;

            if (fileSize === 0) {
                console.warn(`[stream] File is empty: ${normalizedPath}`);
                return res.status(400).json({ error: 'Audio file is empty' });
            }

            const range = req.headers.range;
            const ext = path.extname(normalizedPath).toLowerCase();

            let contentType = 'audio/mpeg';
            if (ext === '.wav') contentType = 'audio/wav';
            else if (ext === '.ogg') contentType = 'audio/ogg';
            else if (ext === '.m4a') contentType = 'audio/mp4';
            else if (ext === '.flac') contentType = 'audio/flac';
            else if (ext === '.aac') contentType = 'audio/aac';
            else if (ext === '.wma') contentType = 'audio/x-ms-wma';

            if (range) {
                let parsedRange;
                try { parsedRange = rangeFromHeader(range, fileSize); } catch (rangeError) {
                    return res.status(416).set('Content-Range', `bytes */${fileSize}`).json({ error: rangeError.message });
                }
                const { start, end } = parsedRange;
                const chunksize = (end - start) + 1;

                const file = fs.createReadStream(normalizedPath, { start, end });
                const stopFileOnDisconnect = () => {
                    if (!res.writableFinished && !file.destroyed) file.destroy();
                };
                res.once('close', stopFileOnDisconnect);
                file.once('close', () => res.removeListener('close', stopFileOnDisconnect));
                file.on('error', (streamErr) => {
                    console.error('[stream] Read error:', streamErr.message);
                    if (res.destroyed) return;
                    if (res.headersSent) res.destroy(streamErr);
                    else res.status(500).json({ error: 'Audio stream failed' });
                });

                const head = {
                    'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                    'Accept-Ranges': 'bytes',
                    'Content-Length': chunksize,
                    'Content-Type': contentType,
                    'Cache-Control': 'private, max-age=3600'
                };
                res.writeHead(206, head);
                file.pipe(res);
            } else {
                const head = {
                    'Content-Length': fileSize,
                    'Content-Type': contentType,
                    'Accept-Ranges': 'bytes',
                    'Cache-Control': 'private, max-age=3600'
                };
                res.writeHead(200, head);
                const file = fs.createReadStream(normalizedPath);
                const stopFileOnDisconnect = () => {
                    if (!res.writableFinished && !file.destroyed) file.destroy();
                };
                res.once('close', stopFileOnDisconnect);
                file.once('close', () => res.removeListener('close', stopFileOnDisconnect));
                file.on('error', (streamErr) => {
                    console.error('[stream] Read error:', streamErr.message);
                    if (res.destroyed) return;
                    if (res.headersSent) res.destroy(streamErr);
                    else res.status(500).json({ error: 'Audio stream failed' });
                });
                file.pipe(res);
            }
        } catch (error) {
            console.error('[stream] Error:', error.message);
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/tracks/import', fileOperationLimiter, expensiveOperationLimiter, async (req, res) => {
        try {
            const { filePaths } = req.body;
            console.debug(' /api/tracks/import received', Array.isArray(filePaths) ? filePaths.length : typeof filePaths, 'items');
            if (!filePaths || !Array.isArray(filePaths) || filePaths.length === 0) {
                return res.status(400).json({ error: 'No file paths provided' });
            }

            const normalizedPaths = Array.from(new Set(filePaths.map((rawPath) => {
                if (!rawPath || typeof rawPath !== 'string') return null;
                let fp = rawPath.trim();
                if (fp.startsWith('file://')) {
                    try {
                        const parsed = new URL(fp);
                        // fileURLToPath correctly handles drive letters, spaces,
                        // Unicode and UNC paths on the current platform.
                        fp = fileURLToPath(parsed);
                    } catch (err) {
                        fp = fp.replace(/^file:\/\//, '');
                    }
                }
                // Music folders may live on any mounted drive, including USB and
                // network shares. Resolve to a real existing audio file instead
                // of restricting imports to the app/user-data directory.
                const safePath = resolveExistingFile(fp, {
                    allowedExtensions: ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma']
                });
                return safePath || null;
            }).filter(Boolean)));

            if (normalizedPaths.length === 0) {
                return res.status(422).json({
                    error: 'No readable supported audio files were found. Check that the selected drive is connected and that the files are accessible.'
                });
            }

            const db = getDb();
            if (normalizedPaths.length === 0) {
                return res.status(422).json({
                    error: 'The selected audio files are no longer accessible. Check the USB/removable drive connection and try again.'
                });
            }
            const importPlan = planAudioImport(normalizedPaths, db.getAllTracks());
            const results = [];
            const updatedTracks = [];
            const failures = [];
            const CONCURRENCY = 3;
            async function processOne(item) {
                const { filePath, existingTrackId } = item;
                try {
                    const startedStats = fs.statSync(filePath);
                    if (!startedStats.isFile()) throw new Error('Path is no longer a regular file');
                    console.debug(` Analyzing: ${path.basename(filePath)}`);
                    const analysis = await analyzeAudioFile(filePath);
                    const completedStats = fs.statSync(filePath);
                    if (startedStats.size !== completedStats.size ||
                        startedStats.mtimeMs !== completedStats.mtimeMs) {
                        throw new Error('File changed while it was being analyzed; scan it again to import a consistent version.');
                    }
                    const analyzedTrack = {
                        title: analysis.title || path.basename(filePath, path.extname(filePath)),
                        artist: analysis.artist || '',
                        filePath: filePath,
                        fileSize: completedStats.size,
                        fileMtimeMs: completedStats.mtimeMs,
                        duration: analysis.duration,
                        bpm: analysis.bpm,
                        bpmConfidence: analysis.bpmConfidence,
                        bpmSource: analysis.bpmSource,
                        musicalKey: analysis.musicalKey,
                        keyConfidence: analysis.keyConfidence,
                        keySource: analysis.keySource,
                        energy: analysis.energy,
                        rmsLevel: analysis.rmsLevel,
                        energySource: analysis.energySource,
                        loudness: analysis.loudness,
                        genre: analysis.genre,
                        genreSource: analysis.genreSource,
                        genreConfidence: analysis.genreConfidence,
                        album: analysis.album,
                        replayGainTrackDb: analysis.replayGainTrackDb,
                        replayGainTrackPeak: analysis.replayGainTrackPeak,
                        replayGainAlbumDb: analysis.replayGainAlbumDb,
                        replayGainAlbumPeak: analysis.replayGainAlbumPeak,
                        coverImage: analysis.coverImage,
                        lyrics: analysis.lyrics,
                        sampleRate: analysis.sampleRate,
                        bitrate: analysis.bitrate,
                        codec: analysis.codec,
                        analysisVersion: analysis.analysisVersion,
                        featureVector: analysis.featureVector,
                        rawFeatures: analysis.rawFeatures,
                        voiceFingerprint: analysis.voiceFingerprint
                    };
                    if (existingTrackId !== null) {
                        const current = db.getMutableTrackById(existingTrackId);
                        if (!current) throw new Error('The existing library record disappeared during import.');
                        const persistedAnalysis = { ...analyzedTrack };
                        delete persistedAnalysis.coverImage;
                        Object.assign(current, persistedAnalysis, {
                            id: existingTrackId,
                            playCount: current.playCount || 0,
                            likeCount: current.likeCount || 0,
                            isLiked: Boolean(current.isLiked),
                            createdAt: current.createdAt
                        });
                        current.updatedAt = Date.now();
                        updatedTracks.push({ id: current.id, filePath: current.filePath, title: current.title });
                        console.debug(` Refreshed: ${current.title}`);
                    } else {
                        const track = db.addTrack(analyzedTrack, false);
                        results.push(track);
                        console.debug(` Imported: ${track.title}`);
                    }
                } catch (err) {
                    failures.push({ filePath, error: err.message || 'Audio analysis failed' });
                    console.error(` Failed to import ${filePath}:`, err.message);
                }
            }
            async function run() {
                const workers = [];
                for (let i = 0; i < importPlan.toAnalyze.length; i++) {
                    const task = processOne(importPlan.toAnalyze[i]);
                    workers.push(task);
                    if (workers.length >= CONCURRENCY || i === importPlan.toAnalyze.length - 1) {
                        await Promise.all(workers);
                        workers.length = 0;
                    }
                }
                if (results.length > 0 || updatedTracks.length > 0) db.save();
                if (results.length === 0 && updatedTracks.length === 0 &&
                    importPlan.unchanged.length === 0 && failures.length > 0) {
                    const sampleErrors = failures.slice(0, 3).map(item => `${path.basename(item.filePath)}: ${item.error}`).join('; ');
                    return res.status(422).json({
                        error: sampleErrors
                            ? `No tracks could be imported. Check that the audio files are readable. ${sampleErrors}`
                            : 'No readable audio files could be imported. Check that the selected drive is still connected.'
                    });
                }
                const importedTracks = results.map(r => ({ id: r.id, filePath: r.filePath, title: r.title }));
                res.json({
                    success: true,
                    imported: results.length,
                    updated: updatedTracks.length,
                    unchanged: importPlan.unchanged.length,
                    total: normalizedPaths.length,
                    skipped: importPlan.unchanged.length,
                    failed: failures.length,
                    importedTracks: importedTracks.concat(updatedTracks)
                });
            }
            run().catch(err => {
                console.error('Import processing error:', err);
                if (!res.headersSent) {
                    res.status(500).json({ error: err.message });
                }
            });
        } catch (error) {
            console.error('Import endpoint error:', error);
            if (!res.headersSent) {
                res.status(500).json({ error: error.message });
            }
        }
    });

    app.post('/api/tracks/download', fileOperationLimiter, networkOperationLimiter, async (req, res) => {
        try {
            const { url } = req.body;
            if (!url) return res.status(400).json({ error: 'URL is required' });
            let safeUrl;
            try {
                safeUrl = await assertSafeUrl(url, { allowHttp: true });
            } catch (error) {
                return res.status(400).json({ error: error.message });
            }
            const downloadsDir = path.join(serverUserDataPath, 'downloads');
            if (!fs.existsSync(downloadsDir)) fs.mkdirSync(downloadsDir, { recursive: true });
            const tempFileName = `download_${Date.now()}.mp3`;
            const tempFilePath = path.join(downloadsDir, tempFileName);
            await downloadFile(safeUrl.href, tempFilePath);
            const { Worker } = require('worker_threads');
            const workerPath = path.join(__dirname, 'worker', 'analyzer.worker.js');
            const worker = new Worker(workerPath);
            const analysisResult = await new Promise((resolve, reject) => {
                const timeout = setTimeout(() => reject(new Error('Worker timeout')), 60000);
                worker.on('message', (msg) => {
                    if (msg && msg.type === 'result' && msg.data && msg.data.analysis) {
                        clearTimeout(timeout);
                        resolve(msg.data.analysis);
                    } else if (msg && msg.type === 'error') {
                        clearTimeout(timeout);
                        reject(new Error(msg.data && msg.data.error ? msg.data.error : 'Worker error'));
                    }
                });
                worker.on('error', (err) => { clearTimeout(timeout); reject(err); });
                worker.postMessage({ type: 'analyze', data: { filePath: tempFilePath, fileIndex: 0, totalFiles: 1 } });
            }).finally(() => { try { worker.terminate(); } catch {} });
            const db = getDb();
            const newTrack = db.addTrack({
                title: analysisResult.title || path.basename(tempFileName, '.mp3'),
                artist: analysisResult.artist || '',
                filePath: tempFilePath,
                duration: analysisResult.duration,
                bpm: analysisResult.bpm,
                bpmConfidence: analysisResult.bpmConfidence,
                bpmSource: analysisResult.bpmSource,
                musicalKey: analysisResult.musicalKey,
                keyConfidence: analysisResult.keyConfidence,
                keySource: analysisResult.keySource,
                energy: analysisResult.energy,
                rmsLevel: analysisResult.rmsLevel,
                energySource: analysisResult.energySource,
                loudness: analysisResult.loudness,
                genre: analysisResult.genre,
                genreSource: analysisResult.genreSource,
                album: analysisResult.album,
                replayGainTrackDb: analysisResult.replayGainTrackDb,
                replayGainTrackPeak: analysisResult.replayGainTrackPeak,
                replayGainAlbumDb: analysisResult.replayGainAlbumDb,
                replayGainAlbumPeak: analysisResult.replayGainAlbumPeak,
                coverImage: analysisResult.coverImage,
                analysisVersion: analysisResult.analysisVersion,
                featureVector: analysisResult.featureVector,
                rawFeatures: analysisResult.rawFeatures,
                voiceFingerprint: analysisResult.voiceFingerprint
            });
            res.json({ success: true, track: newTrack });
        } catch (error) {
            console.error('Download error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/tracks/import-from-url', fileOperationLimiter, networkOperationLimiter, async (req, res) => {
        try {
            const { url, title } = req.body;
            if (!url) return res.status(400).json({ error: 'URL is required' });
            
            // Validate URL protocol
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                return res.status(400).json({ error: 'Invalid URL protocol' });
            }

            const downloadsDir = path.join(serverUserDataPath, 'downloads');
            if (!fs.existsSync(downloadsDir)) fs.mkdirSync(downloadsDir, { recursive: true });
            
            const timestamp = Date.now();
            let downloadedFile = null;
            let finalPath = null;

            const safeUrl = await assertSafeUrl(url, { allowHttp: true });
            const urlPathExt = path.extname(safeUrl.pathname).toLowerCase();
            const directExtensions = new Set(['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma']);
            const isDirectLink = directExtensions.has(urlPathExt);

            if (isDirectLink) {
                const fileName = `import_${timestamp}${urlPathExt}`;
                finalPath = path.join(downloadsDir, fileName);
                console.debug(`Downloading direct audio URL: ${safeUrl.href}`);
                await downloadFile(safeUrl.href, finalPath);
                downloadedFile = fileName;
            } else {
                // Do not invoke external downloaders on arbitrary URLs: their
                // own DNS/redirect handling cannot inherit this process's SSRF
                // protections. A non-extension URL is accepted only when the
                // safely fetched final response is itself an audio resource.
                const response = await fetchWithTimeout(safeUrl, {}, 30_000);
                const contentType = response.headers.get('content-type') || '';
                if (!response.ok) throw new Error(`Server responded with status: ${response.status}`);
                if (!contentType.toLowerCase().startsWith('audio/')) {
                    throw new Error('This URL does not resolve directly to an audio file. Use a direct audio download URL.');
                }
                finalPath = path.join(downloadsDir, `import_${timestamp}${extensionFromContentType(contentType, '.mp3')}`);
                await writeResponseToFile(response, finalPath, MAX_REMOTE_AUDIO_BYTES);
                downloadedFile = path.basename(finalPath);
            }

            // Verify file was downloaded
            if (!downloadedFile || !finalPath || !fs.existsSync(finalPath)) {
                throw new Error('Downloaded file not found');
            }

            const stats = fs.statSync(finalPath);
            if (stats.size === 0) {
                throw new Error('Downloaded file is empty');
            }

            console.debug(` File size: ${stats.size} bytes`);

            // Analyze the audio file
            let analysis;
            try {
                analysis = await analyzeAudioFile(finalPath);
            } catch (analysisErr) {
                console.warn('Audio analysis failed, using fallback metadata:', analysisErr.message);
                analysis = {
                    duration: 0,
                    bpm: null,
                    bpmConfidence: 0,
                    bpmSource: 'unavailable',
                    energy: null,
                    rmsLevel: null,
                    energySource: 'unavailable',
                    loudness: null,
                    sampleRate: 44100,
                    bitrate: 0,
                    codec: path.extname(finalPath).replace('.', '') || 'mp3',
                    genre: 'Downloaded',
                    title: title || path.basename(finalPath, path.extname(finalPath)),
                    artist: null,
                    album: null,
                    featureVector: null,
                    rawFeatures: null,
                    coverImage: null
                };
            }

            if (title) analysis.title = title;

            // Add track to database
            const db = getDb();
            const newTrack = db.addTrack({
                title: analysis.title || path.basename(finalPath, path.extname(finalPath)),
                artist: analysis.artist || 'Unknown Artist',
                filePath: finalPath,
                duration: analysis.duration,
                bpm: analysis.bpm,
                bpmConfidence: analysis.bpmConfidence,
                bpmSource: analysis.bpmSource,
                musicalKey: analysis.musicalKey,
                keyConfidence: analysis.keyConfidence,
                keySource: analysis.keySource,
                energy: analysis.energy,
                rmsLevel: analysis.rmsLevel,
                energySource: analysis.energySource,
                loudness: analysis.loudness,
                genre: analysis.genre || 'Downloaded',
                genreSource: analysis.genreSource,
                album: analysis.album || '',
                replayGainTrackDb: analysis.replayGainTrackDb,
                replayGainTrackPeak: analysis.replayGainTrackPeak,
                replayGainAlbumDb: analysis.replayGainAlbumDb,
                replayGainAlbumPeak: analysis.replayGainAlbumPeak,
                coverImage: analysis.coverImage,
                analysisVersion: analysis.analysisVersion,
                featureVector: analysis.featureVector,
                rawFeatures: analysis.rawFeatures,
                voiceFingerprint: analysis.voiceFingerprint,
                sampleRate: analysis.sampleRate,
                bitrate: analysis.bitrate,
                codec: analysis.codec,
            });

            console.debug(` Imported track: ${newTrack.title} (ID: ${newTrack.id})`);

            res.json({ success: true, track: newTrack });

        } catch (error) {
            console.error('Import from URL error:', error);
            res.status(500).json({ error: error.message || 'Failed to import track from URL' });
        }
    });

    app.get('/api/playlists', (req, res) => {
        try {
            const db = getDb();
            res.json(db.getPlaylists());
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    });

    app.post('/api/playlists', (req, res) => {
        try {
            const db = getDb();
            const { name } = req.body;
            const newPl = db.createPlaylist(name);
            res.json(newPl);
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    });

    app.post('/api/playlists/smart', (req, res) => {
        try {
            if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
                return res.status(400).json({ error: 'A smart playlist definition is required.' });
            }
            const { name, criteria } = req.body;
            const playlist = getDb().createSmartPlaylist(name, criteria);
            res.status(201).json(playlist);
        } catch (error) {
            res.status(400).json({ error: error.message || 'Could not create smart playlist.' });
        }
    });

    app.delete('/api/playlists/:id', (req, res) => {
        try {
            const db = getDb();
            const deleted = db.deletePlaylist(parseInt(req.params.id));
            res.json({ success: deleted });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    });

    app.post('/api/playlists/:id/tracks', (req, res) => {
        try {
            const db = getDb();
            const { trackId } = req.body;
            const numericTrackId = parseInt(trackId);
            const added = db.addTrackToPlaylist(parseInt(req.params.id), numericTrackId);
            if (added && serverUserDataPath) {
                updateUserHistory(userHistory, numericTrackId, 'playlist_add', serverUserDataPath);
            }
            res.json({ success: added });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    });

    app.delete('/api/playlists/:id/tracks/:trackId', (req, res) => {
        try {
            const db = getDb();
            const removed = db.removeTrackFromPlaylist(parseInt(req.params.id), parseInt(req.params.trackId));
            res.json({ success: removed });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    });

    app.delete('/api/tracks/:id', async (req, res) => {
        try {
            const db = getDb();
            const deleted = db.deleteTrack(parseInt(req.params.id));
            res.json({ success: deleted });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/tracks/:id/play', (req, res) => {
        try {
            const db = getDb();
            db.addPlayHistory(parseInt(req.params.id));
            if (serverUserDataPath) {
                updateUserHistory(userHistory, parseInt(req.params.id), 'play', serverUserDataPath);
            }
            res.json({ success: true });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/tracks/:id/like', (req, res) => {
        try {
            const db = getDb();
            const liked = db.likeTrack(parseInt(req.params.id));
            if (serverUserDataPath && liked) {
                updateUserHistory(userHistory, parseInt(req.params.id), 'like', serverUserDataPath);
            }
            res.json({ success: true, isLiked: liked });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.delete('/api/tracks/:id/like', (req, res) => {
        try {
            const db = getDb();
            const unliked = db.unlikeTrack(parseInt(req.params.id));
            if (serverUserDataPath && unliked) {
                updateUserHistory(userHistory, parseInt(req.params.id), 'unlike', serverUserDataPath);
            }
            res.json({ success: true, isLiked: !unliked });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/tracks/:id/liked', (req, res) => {
        try {
            const db = getDb();
            const liked = db.isLiked(parseInt(req.params.id));
            res.json({ liked });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/tracks/:id/extract-vocal', mediaAnalysisLimiter, async (req, res) => {
        try {
            const db = getDb();
            const track = getAvailableTracks(db).find(item => item.id === parseInt(req.params.id));
            const sourceAudioPath = track?.filePath ? resolveExistingFile(track.filePath, {
                allowedExtensions: ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma', '.opus']
            }) : null;
            if (!track || !sourceAudioPath) {
                return res.status(404).json({ error: 'Track not found or audio file is unavailable' });
            }
            const { mode = 'vocal' } = req.body;
            if (mode !== 'vocal') {
                return res.status(400).json({ error: 'Only "vocal" mode is supported' });
            }
            const extractedDir = path.join(serverUserDataPath, 'extracted_vocals');
            if (!fs.existsSync(extractedDir)) fs.mkdirSync(extractedDir, { recursive: true });
            const ext = path.extname(sourceAudioPath);
            const baseName = path.basename(track.filePath, ext);
            const outputFileName = `${baseName}_vocals_${Date.now()}.wav`;
            const outputFilePath = path.join(extractedDir, outputFileName);
            console.debug(` Extracting vocals from: ${track.filePath}`);
            await AudioSeparator.extractVocal(sourceAudioPath, outputFilePath);
            let analysis;
            try {
                analysis = await analyzeAudioFile(outputFilePath);
            } catch (analysisErr) {
                console.warn('Audio analysis failed for extracted file, using fallback metadata:', analysisErr.message);
                analysis = {
                    duration: 0,
                    bpm: null,
                    bpmConfidence: 0,
                    bpmSource: 'unavailable',
                    energy: null,
                    rmsLevel: null,
                    energySource: 'unavailable',
                    loudness: null,
                    sampleRate: 22050,
                    bitrate: 0,
                    codec: 'wav',
                    genre: track.genre || 'Extracted Vocal',
                    title: `${track.title} (Vocals)`,
                    artist: track.artist,
                    album: track.album,
                    featureVector: null,
                    rawFeatures: null,
                    coverImage: null
                };
            }
            let coverImage = null;
            if (track.coverPath && fs.existsSync(track.coverPath)) {
                try {
                    coverImage = fs.readFileSync(track.coverPath);
                } catch (err) {
                    console.warn('Could not read cover image:', err.message);
                }
            }
            const newTrack = db.addTrack({
                title: `${track.title} (Vocals)`,
                artist: track.artist,
                filePath: outputFilePath,
                duration: analysis.duration,
                bpm: analysis.bpm,
                bpmConfidence: analysis.bpmConfidence,
                bpmSource: analysis.bpmSource,
                musicalKey: analysis.musicalKey,
                keyConfidence: analysis.keyConfidence,
                keySource: analysis.keySource,
                energy: analysis.energy,
                rmsLevel: analysis.rmsLevel,
                energySource: analysis.energySource,
                loudness: analysis.loudness,
                genre: analysis.genre,
                genreSource: analysis.genreSource,
                album: track.album,
                replayGainTrackDb: analysis.replayGainTrackDb,
                replayGainTrackPeak: analysis.replayGainTrackPeak,
                replayGainAlbumDb: analysis.replayGainAlbumDb,
                replayGainAlbumPeak: analysis.replayGainAlbumPeak,
                coverImage: coverImage,
                lyrics: track.lyrics,
                sampleRate: analysis.sampleRate,
                bitrate: analysis.bitrate,
                codec: analysis.codec,
                analysisVersion: analysis.analysisVersion,
                featureVector: analysis.featureVector,
                rawFeatures: analysis.rawFeatures,
                voiceFingerprint: analysis.voiceFingerprint
            });
            console.debug(` Extracted vocal track added: ${newTrack.title} (ID: ${newTrack.id})`);
            res.json({ success: true, track: newTrack });
        } catch (error) {
            console.error('Vocal extraction error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/ai/history', (req, res) => {
        try {
            res.json(userHistory);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/ai/interaction', mutationLimiter, (req, res) => {
        try {
            const { trackId, action } = req.body;
            const updated = updateUserHistory(userHistory, trackId, action, serverUserDataPath);
            res.json({ success: true, history: updated });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/ai/profile', (req, res) => {
        try {
            const db = getDb();
            const profile = generateListenerProfile(getAvailableTracks(db), userHistory, db.getSettings());
            res.json({ profile });
        } catch (error) {
            console.error('AI listener profile error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/ai/voice-match/:trackId', expensiveOperationLimiter, async (req, res) => {
        try {
            const db = getDb();
            const allTracks = getAvailableTracks(db);
            const trackId = Number(req.params.trackId);
            const sourceTrack = allTracks.find(track => track.id === trackId);
            if (!sourceTrack) return res.status(404).json({ error: 'Track not found or audio file is unavailable' });

            const persistFingerprint = (track, fingerprint) => {
                const mutableTrack = db.getMutableTrackById(track.id);
                if (!mutableTrack) throw new Error(`Track ${track.id} is no longer available`);
                mutableTrack.voiceFingerprint = fingerprint;
                db.save();
                track.voiceFingerprint = fingerprint;
            };

            let sourceFingerprint = sourceTrack.voiceFingerprint;
            if (!sourceFingerprint) {
                sourceFingerprint = await analyzeVoiceFile(sourceTrack.filePath, sourceTrack.duration);
                if (sourceFingerprint) persistFingerprint(sourceTrack, sourceFingerprint);
            }
            if (!sourceFingerprint) {
                return res.json({
                    matches: [],
                    analyzedReferences: 0,
                    message: 'No sufficiently voiced segment was found in the selected sample.'
                });
            }

            const sourceArtist = String(sourceTrack.artist || '').trim().toLocaleLowerCase();
            const artistReferences = new Map();
            for (const candidate of allTracks) {
                const artist = String(candidate.artist || '').trim();
                const key = artist.toLocaleLowerCase();
                if (!artist || key === sourceArtist || candidate.id === sourceTrack.id) continue;
                const existing = artistReferences.get(key);
                if (!existing || (!existing.voiceFingerprint && candidate.voiceFingerprint) ||
                    (Boolean(existing.voiceFingerprint) === Boolean(candidate.voiceFingerprint) &&
                        (Number(candidate.playCount) || 0) > (Number(existing.playCount) || 0))) {
                    artistReferences.set(key, candidate);
                }
            }

            const references = [...artistReferences.values()];
            const missingReferences = references
                .filter(track => !track.voiceFingerprint)
                .sort((a, b) => (Number(b.playCount) || 0) - (Number(a.playCount) || 0))
                .slice(0, 8);
            let analyzedReferences = 0;

            for (const candidate of missingReferences) {
                try {
                    const fingerprint = await analyzeVoiceFile(candidate.filePath, candidate.duration);
                    if (fingerprint) {
                        persistFingerprint(candidate, fingerprint);
                        analyzedReferences++;
                    }
                } catch (error) {
                    console.warn(`[voice-match] Could not analyze ${candidate.title}: ${error.message}`);
                }
            }

            const scoresByArtist = new Map();
            for (const candidate of references) {
                if (!candidate.voiceFingerprint || Number(candidate.voiceFingerprint.confidence) < 0.15) continue;
                const similarity = compareVoiceFingerprints(sourceFingerprint, candidate.voiceFingerprint);
                if (similarity === null) continue;
                const key = String(candidate.artist).trim().toLocaleLowerCase();
                const current = scoresByArtist.get(key) || {
                    artist: String(candidate.artist).trim(),
                    scores: [],
                    referenceTracks: 0,
                    representative: null,
                    representativeSimilarity: -1
                };
                current.scores.push(similarity);
                current.referenceTracks++;
                if (similarity > current.representativeSimilarity) {
                    current.representative = candidate;
                    current.representativeSimilarity = similarity;
                }
                scoresByArtist.set(key, current);
            }

            const matches = [...scoresByArtist.values()]
                .map(match => ({
                    artist: match.artist,
                    similarity: Math.round(match.scores.sort((a, b) => b - a).slice(0, 3).reduce((sum, score) => sum + score, 0) /
                        Math.min(3, match.scores.length)),
                    referenceTracks: match.referenceTracks,
                    track: match.representative ? {
                        id: match.representative.id,
                        title: match.representative.title,
                        duration: match.representative.duration,
                        hasCover: Boolean(match.representative.hasCover),
                        format: match.representative.format
                    } : null
                }))
                .sort((a, b) => b.similarity - a.similarity)
                .slice(0, 8);

            res.json({
                matches,
                analyzedReferences,
                availableReferences: references.filter(track => track.voiceFingerprint).length,
                pendingReferences: Math.max(0, references.filter(track => !track.voiceFingerprint).length),
                message: 'Offline acoustic similarity only; this is not proof of singer identity.'
            });
        } catch (error) {
            console.error('Voice similarity analysis failed:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/ai/recommendations', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const allTracks = getAvailableTracks(db);
            const settings = db.getSettings();
            const requestedTrackId = Number(req.query.trackId);
            const sourceTrack = Number.isInteger(requestedTrackId)
                ? allTracks.find(item => item.id === requestedTrackId) || null
                : null;
            const recommendations = settings.aiRecommendations === false
                ? []
                : getPersonalizedRecommendations(allTracks, sourceTrack, userHistory, 12, settings);
            const profile = generateListenerProfile(allTracks, userHistory, settings);
            const safeRecs = recommendations.map(track => ({
                id: track.id,
                title: track.title,
                artist: track.artist,
                duration: track.duration,
                bpm: track.bpm,
                energy: track.energy,
                similarity: track.similarity,
                reason: track.reason,
                genre: track.genre,
                hasCover: track.hasCover,
                coverUrl: track.hasCover ? `/api/tracks/${track.id}/cover` : null
            }));
            res.json({ recommendations: safeRecs, profile, enabled: settings.aiRecommendations !== false });
        } catch (error) {
            console.error('AI recommendation error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/ai/recommend/personal/:trackId', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const allTracks = getAvailableTracks(db);
            const track = allTracks.find(item => item.id === parseInt(req.params.trackId));
            if (!track) return res.status(404).json({ error: 'Track not found or audio file is unavailable' });
            const settings = db.getSettings();
            const recommendations = settings.aiRecommendations === false
                ? []
                : getPersonalizedRecommendations(allTracks, track, userHistory, 12, settings);
            const safeRecs = recommendations.map(r => ({
                id: r.id,
                title: r.title,
                artist: r.artist,
                duration: r.duration,
                bpm: r.bpm,
                energy: r.energy,
                similarity: r.similarity,
                reason: r.reason,
                similarityIcon: r.similarityIcon || '',
                genre: r.genre,
                hasCover: r.hasCover,
                coverUrl: r.hasCover ? `/api/tracks/${r.id}/cover` : null
            }));
            res.json({ 
                recommendations: safeRecs, 
                sourceTrack: { id: track.id, title: track.title, artist: track.artist } 
            });
        } catch (error) {
            console.error('AI recommendation error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/ai/discover', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const allTracks = getAvailableTracks(db);
            const settings = db.getSettings();
            if (settings.discoveryMode === false) return res.json({ recommendations: [], enabled: false });
            const discoveries = getDiscoveryRecommendations(allTracks, userHistory, 15, settings);
            const safeDisc = discoveries.map(d => ({
                id: d.id,
                title: d.title,
                artist: d.artist,
                duration: d.duration,
                bpm: d.bpm,
                genre: d.genre,
                hasCover: d.hasCover,
                coverUrl: d.hasCover ? `/api/tracks/${d.id}/cover` : null
            }));
            res.json({ recommendations: safeDisc, enabled: true });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/recommend/:trackId', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const allTracks = getAvailableTracks(db);
            const track = allTracks.find(item => item.id === parseInt(req.params.trackId));
            if (!track) return res.status(404).json({ error: 'Track not found or audio file is unavailable' });
            const settings = db.getSettings();
            const recommendations = settings.aiRecommendations === false
                ? []
                : getPersonalizedRecommendations(allTracks, track, userHistory, 10, settings);
            const safeRecs = recommendations.map(r => ({
                id: r.id,
                title: r.title,
                artist: r.artist,
                duration: r.duration,
                bpm: r.bpm,
                energy: r.energy,
                similarity: r.similarity,
                reason: r.reason,
                hasCover: r.hasCover,
                coverUrl: r.hasCover ? `/api/tracks/${r.id}/cover` : null
            }));
            res.json({ recommendations: safeRecs });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/playlists/similar', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const { trackId } = req.body;
            const sourceTrack = getAvailableTracks(db).find(item => item.id === parseInt(trackId));
            if (!sourceTrack) {
                return res.status(404).json({ error: 'Track not found' });
            }
            const allTracks = getAvailableTracks(db);
            const otherTracks = allTracks.filter(t => t.id !== sourceTrack.id);
            if (otherTracks.length === 0) {
                return res.json({ success: false, message: 'No other tracks in library' });
            }
            const scored = otherTracks.map(track => {
                let similarity = 0;
                similarity = calculateContentSimilarity(sourceTrack, track);
                return { track, similarity };
            });
            const similarTracks = scored
                .filter(item => item.similarity > 0.2)
                .sort((a, b) => b.similarity - a.similarity)
                .slice(0, 30)
                .map(item => item.track);
            if (similarTracks.length === 0) {
                return res.json({ success: false, message: 'No similar tracks found' });
            }
            const shortTitle = sourceTrack.title ? sourceTrack.title.substring(0, 30) : 'Track';
            const playlistName = `Similar to ${shortTitle}`;
            const newPlaylist = db.createPlaylist(playlistName);
            for (const track of similarTracks) {
                db.addTrackToPlaylist(newPlaylist.id, track.id);
            }
            res.json({
                success: true,
                playlist: newPlaylist,
                trackCount: similarTracks.length
            });
        } catch (error) {
            console.error('Create similar playlist error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    // KORAI 1.8 local-first intelligence endpoints.
    app.get('/api/intelligence/overview', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const tracks = getAvailableTracks(db);
            const raw = buildListeningOverview(tracks, db.getPlayHistory?.() || []);
            res.json({ ...raw, behavior: buildBehaviorOverview(userHistory), moods: Object.entries(MOODS).map(([id, value]) => ({ id, label: value.label })) });
        } catch (error) { res.status(500).json({ error: error.message }); }
    });

    app.get('/api/intelligence/discover', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const tracks = getAvailableTracks(db);
            const items = discoverTracks(tracks, db.getPlayHistory(), {
                mood: String(req.query.mood || ''), limit: 100
            });
            const tasteRank = new Map(getDiscoveryRecommendations(tracks, userHistory, 100, db.getSettings())
                .map(item => [Number(item.id), Number(item.similarity) || 0]));
            const ranked = items.map(item => ({
                ...item,
                score: item.score + (tasteRank.get(Number(item.track.id)) || 0) / 20,
                reason: tasteRank.has(Number(item.track.id)) ? item.reason + ' · Taste profile match' : item.reason
            })).sort((a,b)=>b.score-a.score)
              .slice(0, Math.min(100, Math.max(1, Number(req.query.limit) || 20)));
            res.json({ success: true, items: ranked });
        } catch (error) { res.status(500).json({ error: error.message }); }
    });

    app.get('/api/library/health', expensiveOperationLimiter, async (req, res) => {
        try { res.json(await getLibraryHealth(getDb().getAllTracks())); }
        catch (error) { res.status(500).json({ error: error.message }); }
    });

    app.post('/api/playlists/preview', expensiveOperationLimiter, (req, res) => {
        try {
            const db = getDb();
            const history = db.getPlayHistory();
            const lastPlayed = new Map();
            for (const item of history) lastPlayed.set(Number(item.trackId), Math.max(lastPlayed.get(Number(item.trackId)) || 0, Number(item.playedAt) || 0));
            const tracks = getAvailableTracks(db).map(track => ({ ...track, lastPlayedAt: lastPlayed.get(Number(track.id)) || 0 }));
            const result = filterPlaylist(tracks, req.body || {});
            res.json({ success: true, count: result.length, tracks: result.slice(0, 200) });
        } catch (error) { res.status(400).json({ error: error.message }); }
    });

    app.get('/api/tracks/:id/diagnostics', expensiveOperationLimiter, async (req, res) => {
        try {
            const track = getDb().getTrackById(req.params.id);
            if (!track) return res.status(404).json({ error: 'Track not found.' });
            if (!track.filePath || !fs.existsSync(track.filePath)) return res.status(404).json({ error: 'Audio file is unavailable.' });
            const stat = await fs.promises.stat(track.filePath);
            const metadata = await mm.parseFile(track.filePath, { duration: true, skipCovers: true });
            const format = metadata.format || {};
            res.json({
                success: true, fileSize: stat.size, modifiedAt: stat.mtimeMs,
                codec: format.codec || track.codec || 'Unknown',
                container: format.container || 'Unknown',
                bitrate: Number(format.bitrate || track.bitrate) || null,
                sampleRate: Number(format.sampleRate || track.sampleRate) || null,
                bitsPerSample: Number(format.bitsPerSample) || null,
                numberOfChannels: Number(format.numberOfChannels) || null,
                channelLayout: format.numberOfChannels ? `${format.numberOfChannels} channel(s)` : 'Unknown',
                duration: Number(format.duration || track.duration) || null,
                replayGainTrackDb: track.replayGainTrackDb ?? null,
                replayGainTrackPeak: track.replayGainTrackPeak ?? null,
                loudness: track.loudness ?? null,
                pcm: await measurePcmDiagnostics(track.filePath, 30),
                loudnessMeasurement: await measureStandardLoudness(track.filePath),
                loudnessStandard: 'EBU R128 / ITU-R BS.1770 when measurement status is measured',
                truePeak: 'Oversampled true-peak measurement via FFmpeg ebur128 when available'
            });
        } catch (error) { res.status(422).json({ error: `Audio diagnostics failed: ${error.message}` }); }
    });

    app.get('/api/tracks/:id/lyrics', expensiveOperationLimiter, async (req, res) => {
        try {
            const track = getDb().getTrackById(req.params.id);
            if (!track) return res.status(404).json({ error: 'Track not found.' });
            // Embedded lyrics are preferred after an explicit in-app save; otherwise
            // the adjacent LRC sidecar is the best local source for timed lyrics.
            const embeddedLyrics = String(track.lyrics || '');
            if (embeddedLyrics.trim()) {
                return res.json({ success: true, source: embeddedLyrics, sourceKind: 'embedded' });
            }
            const safeAudioPath = track.filePath ? resolveExistingFile(track.filePath, {
                allowedExtensions: ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma', '.opus']
            }) : null;
            const sidecarCandidate = safeAudioPath
                ? path.join(path.dirname(safeAudioPath), `${path.parse(safeAudioPath).name}.lrc`)
                : '';
            const sidecar = sidecarCandidate ? resolveExistingFile(sidecarCandidate, { allowedExtensions: ['.lrc'] }) : null;
            if (sidecar) {
                try {
                    const stat = await fs.promises.stat(sidecar);
                    if (!stat.isFile()) return res.json({ success: true, source: '', sourceKind: 'empty' });
                    if (stat.size > 100 * 1024) return res.status(413).json({ error: 'LRC sidecar exceeds 100 KB.' });
                    return res.json({ success: true, source: await fs.promises.readFile(sidecar, 'utf8'), sourceKind: 'sidecar', path: sidecar });
                } catch (error) {
                    if (error.code !== 'ENOENT') throw error;
                }
            }
            return res.json({ success: true, source: '', sourceKind: 'empty' });
        } catch (error) { res.status(500).json({ error: error.message }); }
    });

    app.post('/api/lyrics/parse', expensiveOperationLimiter, (req, res) => {
        try {
            const source = typeof req.body?.lyrics === 'string' ? req.body.lyrics : '';
            if (source.length > 1024 * 1024) return res.status(413).json({ error: 'Lyrics file is too large.' });
            res.json({ success: true, lines: parseLrc(source) });
        } catch (error) { res.status(400).json({ error: error.message }); }
    });

    app.get('/api/stats', (req, res) => {
        try {
            const db = getDb();
            const tracks = getAvailableTracks(db);
            const mostPlayed = [...tracks].sort((a, b) => (b.playCount || 0) - (a.playCount || 0))[0];
            res.json({
                ...db.getStats(),
                totalTracks: tracks.length,
                totalPlayCount: tracks.reduce((sum, track) => sum + (track.playCount || 0), 0),
                totalLikes: tracks.filter(track => track.isLiked).length,
                mostPlayed: mostPlayed ? {
                    title: mostPlayed.title,
                    artist: mostPlayed.artist,
                    playCount: mostPlayed.playCount
                } : null
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.put('/api/tracks/:id/tags', mutationLimiter, async (req, res) => {
        try {
            const db = getDb();
            const trackId = Number(req.params.id);
            if (!Number.isSafeInteger(trackId) || trackId <= 0) return res.status(400).json({ error: 'Track ID is invalid.' });
            const track = db.getMutableTrackById(trackId);
            if (!track) return res.status(404).json({ error: 'Track not found' });
            const updates = normalizeTagUpdates(req.body);
            Object.assign(track, updates);
            track.updatedAt = Date.now();
            db.save();
            res.json({ success: true, track });
        } catch (error) {
            console.error('Tag update error:', error);
            res.status(400).json({ error: error.message });
        }
    });

    app.put('/api/tracks/tags/batch', mutationLimiter, (req, res) => {
        try {
            if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
                return res.status(400).json({ error: 'Batch tag update body is invalid.' });
            }
            const ids = normalizeTrackIds(req.body.trackIds);
            const updates = normalizeTagUpdates(req.body.updates);
            const db = getDb();
            const selectedTracks = ids.map(id => db.getMutableTrackById(id));
            if (selectedTracks.some(track => !track)) {
                return res.status(404).json({ error: 'One or more selected tracks no longer exist; no tags were changed.' });
            }
            const updatedAt = Date.now();
            for (const track of selectedTracks) Object.assign(track, updates, { updatedAt });
            db.save();
            res.json({ success: true, updatedCount: selectedTracks.length, trackIds: ids });
        } catch (error) {
            res.status(400).json({ error: error.message || 'Could not update tags.' });
        }
    });

    app.post('/api/playlists/:id/export', fileOperationLimiter, async (req, res) => {
        try {
            const db = getDb();
            const playlist = db.getPlaylists().find(p => p.id === parseInt(req.params.id));
            if (!playlist) return res.status(404).json({ error: 'Playlist not found' });
            const { format, outputPath } = req.body;
            const allTracks = getAvailableTracks(db);
            let resultPath;
            switch (format) {
                case 'm3u':
                    resultPath = exportToM3U(playlist, allTracks, outputPath || `${playlist.name}.m3u`);
                    break;
                case 'm3u8':
                    resultPath = exportToM3U(playlist, allTracks, outputPath || `${playlist.name}.m3u8`, true);
                    break;
                case 'pls':
                    resultPath = exportToPLS(playlist, allTracks, outputPath || `${playlist.name}.pls`);
                    break;
                case 'csv':
                    resultPath = exportPlaylistToCSV(playlist, allTracks, outputPath || `${playlist.name}.csv`);
                    break;
                default:
                    return res.status(400).json({ error: 'Invalid format' });
            }
            res.json({ success: true, path: resultPath });
        } catch (error) {
            console.error('Export error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/playlists/import', fileOperationLimiter, expensiveOperationLimiter, async (req, res) => {
        try {
            const db = getDb();
            const { filePath, format } = req.body;
            const safeFilePath = resolveSafePath(filePath, serverUserDataPath || os.homedir());
            if (!safeFilePath || !fs.existsSync(safeFilePath)) return res.status(404).json({ error: 'File not found' });
            let importedTracks;
            if (format === 'm3u' || format === 'm3u8') {
                importedTracks = await importFromM3U(safeFilePath, path.dirname(safeFilePath));
            } else if (format === 'pls') {
                importedTracks = importFromPLS(safeFilePath, path.dirname(safeFilePath));
            } else {
                return res.status(400).json({ error: 'Invalid format' });
            }
            const playlistName = path.basename(safeFilePath, path.extname(safeFilePath));
            const newPlaylist = db.createPlaylist(playlistName);
            let importedCount = 0;
            for (const imported of importedTracks) {
                const importedAudioPath = resolveExistingFile(imported.filePath, {
                    allowedExtensions: ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma', '.opus']
                });
                if (!importedAudioPath) continue;
                let existing = db.getAllTracks().find(t => t.filePath === importedAudioPath);
                if (!existing) {
                    let analysis;
                    try {
                        analysis = await analyzeAudioFile(importedAudioPath);
                    } catch (analysisErr) {
                        console.warn('Audio analysis failed for imported file, using fallback:', imported.filePath, analysisErr.message);
                        analysis = {
                            duration: 0,
                            bpm: null,
                            bpmConfidence: 0,
                            bpmSource: 'unavailable',
                            energy: null,
                            rmsLevel: null,
                            energySource: 'unavailable',
                            loudness: null,
                            sampleRate: 44100,
                            bitrate: 0,
                            codec: path.extname(importedAudioPath).replace('.', '') || 'unknown',
                            genre: imported.genre || 'Imported',
                            title: imported.title || path.basename(importedAudioPath),
                            artist: null,
                            album: null,
                            featureVector: null,
                            rawFeatures: null,
                            coverImage: null
                        };
                    }
                    existing = db.addTrack({
                        title: imported.title || analysis.title,
                        artist: imported.artist || analysis.artist,
                        filePath: importedAudioPath,
                        duration: analysis.duration,
                        bpm: analysis.bpm,
                        bpmConfidence: analysis.bpmConfidence,
                        bpmSource: analysis.bpmSource,
                        musicalKey: analysis.musicalKey,
                        keyConfidence: analysis.keyConfidence,
                        keySource: analysis.keySource,
                        energy: analysis.energy,
                        rmsLevel: analysis.rmsLevel,
                        energySource: analysis.energySource,
                        genre: analysis.genre,
                        genreSource: analysis.genreSource,
                        album: analysis.album,
                        replayGainTrackDb: analysis.replayGainTrackDb,
                        replayGainTrackPeak: analysis.replayGainTrackPeak,
                        replayGainAlbumDb: analysis.replayGainAlbumDb,
                        replayGainAlbumPeak: analysis.replayGainAlbumPeak,
                        coverImage: analysis.coverImage,
                        analysisVersion: analysis.analysisVersion,
                        featureVector: analysis.featureVector,
                        rawFeatures: analysis.rawFeatures,
                        voiceFingerprint: analysis.voiceFingerprint
                    }, false);
                }
                if (existing) {
                    db.addTrackToPlaylist(newPlaylist.id, existing.id);
                    importedCount++;
                }
            }
            db.save();
            res.json({ success: true, playlist: newPlaylist, importedCount });
        } catch (error) {
            console.error('Import error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/playlists/import-auto', fileOperationLimiter, expensiveOperationLimiter, async (req, res) => {
        try {
            const db = getDb();
            const { filePath } = req.body;
            const safeFilePath = resolveSafePath(filePath, serverUserDataPath || os.homedir());
            if (!safeFilePath || !fs.existsSync(safeFilePath)) return res.status(404).json({ error: 'File not found' });
            const ext = path.extname(safeFilePath).toLowerCase();
            let format = '';
            let importedTracks = [];
            switch (ext) {
                case '.m3u':
                    format = 'm3u';
                    importedTracks = await importFromM3U(safeFilePath, path.dirname(safeFilePath));
                    break;
                case '.m3u8':
                    format = 'm3u8';
                    importedTracks = await importFromM3U(safeFilePath, path.dirname(safeFilePath));
                    break;
                case '.pls':
                    format = 'pls';
                    importedTracks = importFromPLS(safeFilePath, path.dirname(safeFilePath));
                    break;
                case '.xspf':
                    format = 'xspf';
                    importedTracks = await importFromXSPF(safeFilePath, path.dirname(safeFilePath));
                    break;
                case '.asx':
                    format = 'asx';
                    importedTracks = await importFromASX(safeFilePath, path.dirname(safeFilePath));
                    break;
                case '.wpl':
                    format = 'wpl';
                    importedTracks = await importFromWPL(safeFilePath, path.dirname(safeFilePath));
                    break;
                case '.json':
                    format = 'json';
                    importedTracks = await importFromJSON(safeFilePath, path.dirname(safeFilePath));
                    break;
                default:
                    return res.status(400).json({ error: 'Unsupported playlist format' });
            }
            const playlistName = path.basename(safeFilePath, ext);
            const newPlaylist = db.createPlaylist(playlistName);
            let importedCount = 0;
            for (const imported of importedTracks) {
                const importedAudioPath = resolveExistingFile(imported.filePath, {
                    allowedExtensions: ['.mp3', '.wav', '.ogg', '.m4a', '.flac', '.aac', '.wma', '.opus']
                });
                if (!importedAudioPath) continue;
                let existing = db.getAllTracks().find(t => t.filePath === importedAudioPath);
                if (!existing) {
                    let analysis;
                    try {
                        analysis = await analyzeAudioFile(importedAudioPath);
                    } catch (analysisErr) {
                        console.warn('Audio analysis failed for imported file, using fallback:', imported.filePath, analysisErr.message);
                        analysis = {
                            duration: 0,
                            bpm: null,
                            bpmConfidence: 0,
                            bpmSource: 'unavailable',
                            energy: null,
                            rmsLevel: null,
                            energySource: 'unavailable',
                            loudness: null,
                            sampleRate: 44100,
                            bitrate: 0,
                            codec: path.extname(importedAudioPath).replace('.', '') || 'unknown',
                            genre: imported.genre || 'Imported',
                            title: imported.title || path.basename(importedAudioPath),
                            artist: null,
                            album: null,
                            featureVector: null,
                            rawFeatures: null,
                            coverImage: null
                        };
                    }
                    existing = db.addTrack({
                        title: imported.title || analysis.title,
                        artist: analysis.artist,
                        filePath: importedAudioPath,
                        duration: analysis.duration,
                        bpm: analysis.bpm,
                        bpmConfidence: analysis.bpmConfidence,
                        bpmSource: analysis.bpmSource,
                        musicalKey: analysis.musicalKey,
                        keyConfidence: analysis.keyConfidence,
                        keySource: analysis.keySource,
                        energy: analysis.energy,
                        rmsLevel: analysis.rmsLevel,
                        energySource: analysis.energySource,
                        genre: analysis.genre,
                        genreSource: analysis.genreSource,
                        album: analysis.album,
                        replayGainTrackDb: analysis.replayGainTrackDb,
                        replayGainTrackPeak: analysis.replayGainTrackPeak,
                        replayGainAlbumDb: analysis.replayGainAlbumDb,
                        replayGainAlbumPeak: analysis.replayGainAlbumPeak,
                        coverImage: analysis.coverImage,
                        analysisVersion: analysis.analysisVersion,
                        featureVector: analysis.featureVector,
                        rawFeatures: analysis.rawFeatures,
                        voiceFingerprint: analysis.voiceFingerprint
                    }, false);
                }
                if (existing) {
                    db.addTrackToPlaylist(newPlaylist.id, existing.id);
                    importedCount++;
                }
            }
            db.save();
            res.json({ success: true, playlist: newPlaylist, importedCount, format });
        } catch (error) {
            console.error('Auto import error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/library/export', fileOperationLimiter, async (req, res) => {
        try {
            const db = getDb();
            const tracks = getAvailableTracks(db);
            const outputPath = req.body.outputPath || `korai_library_${Date.now()}.csv`;
            const resultPath = exportLibraryToCSV(tracks, outputPath);
            res.json({ success: true, path: resultPath });
        } catch (error) {
            console.error('Library export error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/api/library/backup', fileOperationLimiter, (req, res) => {
        try {
            const backup = getDb().createBackup();
            res.set('Cache-Control', 'no-store');
            res.type('application/json');
            res.attachment(`korai-backup-${new Date().toISOString().slice(0, 10)}.json`);
            res.send(JSON.stringify(backup));
        } catch (error) {
            console.error('Library backup error:', error);
            res.status(500).json({ error: error.message || 'Could not create library backup' });
        }
    });

    app.post('/api/library/restore', fileOperationLimiter,
        express.raw({ type: 'application/octet-stream', limit: '256mb' }),
        (req, res) => {
            try {
                if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
                    return res.status(400).json({ error: 'Backup file is empty or missing.' });
                }
                let backup;
                try {
                    backup = JSON.parse(req.body.toString('utf8'));
                } catch {
                    return res.status(400).json({ error: 'Backup file is not valid JSON.' });
                }
                const result = getDb().restoreBackup(backup);
                res.json({ success: true, ...result });
            } catch (error) {
                console.error('Library restore error:', error);
                res.status(400).json({ error: error.message || 'Could not restore library backup' });
            }
        });

    app.post('/api/cue/parse', fileOperationLimiter, expensiveOperationLimiter, async (req, res) => {
        try {
            const { cuePath, audioBaseDir } = req.body;
            const safeCuePath = resolveSafePath(cuePath, serverUserDataPath || os.homedir());
            if (!safeCuePath || !fs.existsSync(safeCuePath)) return res.status(404).json({ error: 'CUE file not found' });
            const tracks = getTracksFromCue(safeCuePath, audioBaseDir);
            res.json({ success: true, tracks });
        } catch (error) {
            console.error('CUE parse error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/cue/import', fileOperationLimiter, expensiveOperationLimiter, async (req, res) => {
        try {
            const { cuePath, audioBaseDir } = req.body;
            const safeCuePath = resolveSafePath(cuePath, serverUserDataPath || os.homedir());
            if (!safeCuePath || !fs.existsSync(safeCuePath)) {
                return res.status(404).json({ error: 'CUE file not found' });
            }

            const cueTracks = getTracksFromCue(safeCuePath, audioBaseDir);
            const fileMetadata = new Map();
            const preparedTracks = [];
            for (const cueTrack of cueTracks) {
                let metadata = fileMetadata.get(cueTrack.filePath);
                if (!metadata) {
                    metadata = await mm.parseFile(cueTrack.filePath, { duration: true, native: false });
                    const duration = Number(metadata.format.duration) || 0;
                    if (!Number.isFinite(duration) || duration <= 0) {
                        throw new Error(`Could not determine source duration for ${path.basename(cueTrack.filePath)}`);
                    }
                    metadata = { duration, format: metadata.format };
                    fileMetadata.set(cueTrack.filePath, metadata);
                }

                const sourceDuration = metadata.duration;
                if (cueTrack.startTime >= sourceDuration) {
                    throw new Error(`Track ${cueTrack.trackNumber} starts beyond the source audio duration`);
                }
                if (cueTrack.endTime !== null && cueTrack.endTime > sourceDuration + (1 / 75)) {
                    throw new Error(`Track ${cueTrack.trackNumber} ends beyond the source audio duration`);
                }
                const endTime = cueTrack.endTime === null
                    ? sourceDuration
                    : Math.min(sourceDuration, cueTrack.endTime);
                if (endTime <= cueTrack.startTime) {
                    throw new Error(`Track ${cueTrack.trackNumber} has an invalid segment duration`);
                }
                preparedTracks.push({
                    ...cueTrack,
                    cueSheetPath: safeCuePath,
                    cueStartTime: cueTrack.startTime,
                    cueEndTime: endTime,
                    duration: endTime - cueTrack.startTime,
                    sampleRate: metadata.format.sampleRate || 0,
                    bitrate: metadata.format.bitrate || 0,
                    codec: metadata.format.codec || ''
                });
            }

            const db = getDb();
            const playlistName = `CUE: ${path.basename(safeCuePath, path.extname(safeCuePath))}`;
            const playlist = db.getPlaylists().find(item => item.cueSheetPath === safeCuePath)
                || db.createPlaylist(playlistName, { cueSheetPath: safeCuePath });
            const importedTracks = preparedTracks.map(track => {
                const stored = db.addTrack({
                    ...track,
                    cueTrackNumber: track.trackNumber,
                    trackNumber: track.trackNumber
                }, false);
                db.addTrackToPlaylist(playlist.id, stored.id);
                return stored;
            });
            db.save();
            res.json({ success: true, playlistId: playlist.id, tracks: importedTracks });
        } catch (error) {
            console.error('CUE import error:', error);
            res.status(400).json({ error: error.message || 'Failed to import CUE sheet' });
        }
    });

    app.post('/api/cue/generate', fileOperationLimiter, async (req, res) => {
        try {
            const db = getDb();
            const { playlistId, outputPath } = req.body;
            const playlist = db.getPlaylists().find(p => p.id === playlistId);
            if (!playlist) return res.status(404).json({ error: 'Playlist not found' });
            const tracks = getAvailableTracks(db);
            const resultPath = generateCueSheet(playlist, tracks, outputPath || `${playlist.name}.cue`);
            res.json({ success: true, path: resultPath });
        } catch (error) {
            console.error('CUE generate error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    let gaplessEnabled = true;
    let crossfadeDuration = 0;

    app.get('/api/playback/settings', (req, res) => {
        res.json({ gaplessEnabled, crossfadeDuration });
    });

    app.post('/api/playback/settings', (req, res) => {
        const { gapless, crossfade } = req.body;
        if (gapless !== undefined) gaplessEnabled = gapless;
        if (crossfade !== undefined) crossfadeDuration = Math.min(12, Math.max(0, crossfade));
        res.json({ gaplessEnabled, crossfadeDuration });
    });

    app.post('/api/tracks/:id/detect-bpm', mediaAnalysisLimiter, async (req, res) => {
        try {
            const db = getDb();
            const track = db.getMutableTrackById(parseInt(req.params.id));
            if (!track || !track.filePath) return res.status(404).json({ error: 'Track not found' });
            const bpmResult = await analyzeBPM(track.filePath);
            track.bpm = bpmResult.bpm;
            track.bpmConfidence = bpmResult.confidence;
            track.bpmSource = bpmResult.source;
            track.updatedAt = Date.now();
            db.save();
            res.json({
                success: true,
                bpm: bpmResult.bpm,
                confidence: bpmResult.confidence,
                source: bpmResult.source
            });
        } catch (error) {
            console.error('BPM detection error:', error);
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/api/tracks/:id/detect-key', mediaAnalysisLimiter, async (req, res) => {
        try {
            const trackId = Number(req.params.id);
            if (!Number.isSafeInteger(trackId) || trackId <= 0) {
                return res.status(400).json({ error: 'Invalid track ID' });
            }
            const db = getDb();
            const track = db.getMutableTrackById(trackId);
            if (!track || !track.filePath) return res.status(404).json({ error: 'Track not found' });
            if (!fs.existsSync(track.filePath)) return res.status(404).json({ error: 'Track audio file is missing' });

            const { samples, sampleRate } = await decodeAudioToMono(track.filePath, 11025, 30);
            const result = detectMusicalKey(samples, sampleRate);
            track.musicalKey = result.key;
            track.keyConfidence = result.confidence;
            track.keySource = result.source;
            track.updatedAt = Date.now();
            db.save();
            res.json({ success: true, ...result });
        } catch (error) {
            console.error('Musical key detection error:', error);
            res.status(500).json({ error: error.message });
        }
    });

}

let runningServer = null;

function resolveBundledAppRoot() {
    // Packaged builds ship plugins/ via extraResources (outside app.asar).
    try {
        if (process.resourcesPath && fs.existsSync(path.join(process.resourcesPath, 'plugins', 'registry.json'))) {
            return process.resourcesPath;
        }
    } catch (_) { /* fall through */ }
    return path.resolve(__dirname, '../..');
}

async function startServer(port, userDataPath) {
    if (runningServer && !runningServer.listening) runningServer = null;
    if (runningServer && runningServer.listening) return runningServer;

    serverUserDataPath = userDataPath;
    await initDatabase(userDataPath);
    userHistory = loadUserHistory(userDataPath);
    console.debug(` AI user history loaded: ${Object.keys(userHistory).length} tracks with interactions`);
    const pluginManager = new PluginManager({
        appRoot: path.resolve(__dirname, '../..'),
        pluginsDir: path.join(userDataPath, 'plugins'),
        database: getDb()
    });
    const pluginSettings = new PluginSettings();
    const pluginPerf = new PluginPerformanceMonitor();
    const pluginHost = new PluginHost(pluginManager.registry, {
        timeout: 5000,
        logger: console,
        pluginSettings,
        performanceMonitor: pluginPerf,
        appRoot: path.resolve(__dirname, '../..'),
        pluginsDir: path.join(userDataPath, 'plugins'),
        bundledPluginsDir: path.join(resolveBundledAppRoot(), 'plugins'),
        hotReload: false
    });
    console.debug(` Plugin system initialized: ${pluginManager.listInstalled().length} plugins available`);
    (async () => {
        const criticalPlugins = ['korai/change-logs'];
        const installed = pluginManager.listInstalled();
        for (const p of installed) {
            if (p.enabled && criticalPlugins.includes(p.id)) {
                try {
                    await pluginHost.activatePlugin(p.id);
                    console.debug(` Auto-activated critical plugin: ${p.id}`);
                } catch (e) {
                    console.warn(`Could not auto-activate critical plugin ${p.id}:`, e.message || e);
                }
            }
        }
    })();
    const extractTempDir = path.join(userDataPath, 'temp_extract');
    AudioSeparator.setTempDirectory(extractTempDir);
    setupRoutes();
    const PluginStore = require('./pluginStore');
    const pluginStore = new PluginStore({ appRoot: resolveBundledAppRoot() });
    setupPluginRoutes(app, pluginManager, pluginHost, pluginStore);

    // Fallback for API routes to return JSON instead of HTML 404 pages
    app.use((req, res, next) => {
        if (req.path.startsWith('/api/')) {
            return res.status(404).json({ error: 'API route not found' });
        }
        next();
    });

    // Global error handler to ensure JSON responses for unhandled server errors
    app.use((err, req, res, next) => {
        console.error('Unhandled server error:', err);
        if (res.headersSent) return next(err);
        if (req.path.startsWith('/api/')) {
            return res.status(500).json({ error: err.message || 'Internal server error' });
        }
        res.status(500).send('Internal server error');
    });

    return new Promise((resolve, reject) => {
        const server = app.listen(port, '127.0.0.1')
            .on('listening', () => {
                console.debug(` Server on port http://127.0.0.1:${port}`);
                console.debug(` AI recommendation engine active`);
                console.debug(` Plugin routes ready at /api/plugins`);
                runningServer = server;
                resolve(server);
            })
            .on('error', (err) => {
                console.error('Server failed to start:', err.message || err);
                reject(err);
            });
    });
}

module.exports = { startServer };