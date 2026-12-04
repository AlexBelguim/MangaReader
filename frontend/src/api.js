/**
 * API Client
 * Centralized API communication with auth token handling
 */

const TOKEN_KEY = 'manga_auth_token';
const USER_KEY = 'manga_user';

/**
 * An Error that carries the HTTP status, so callers can tell "the session is
 * over" (401) from "the server is down/restarting" (5xx) or "no network at
 * all" (no status: fetch itself rejected).
 */
function httpError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
}

/**
 * The payload of a JWT, or null. Not verified (the server does that); only
 * used to compare our own tokens and as a stand-in user while offline.
 */
function tokenClaims(token) {
    try {
        const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
        return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
        return null;
    }
}

class ApiClient {
    constructor() {
        this.baseUrl = '/api';
        // What to do when the server says 401. Default: drop the token and go
        // to the login page. The demo page overrides this to silently re-fetch
        // a demo token instead.
        // Where the app is hosted, signing in is Home's (the home's one login): the
        // server's 401 then says where (`login`), and /_home/login goes there and
        // comes back to this page.
        this.onUnauthorized = (answer) => {
            this.clearToken();
            if (answer?.login) {
                const here = window.location.pathname + window.location.search + window.location.hash;
                window.location.href = `/_home/login?to=${encodeURIComponent(here)}`;
            } else {
                window.location.href = '/login.html';
            }
        };
    }

    /**
     * Get stored auth token
     */
    getToken() {
        return localStorage.getItem(TOKEN_KEY);
    }

    /**
     * Set auth token
     */
    setToken(token) {
        localStorage.setItem(TOKEN_KEY, token);
    }

    /**
     * Clear auth token (logout)
     */
    clearToken() {
        localStorage.removeItem(TOKEN_KEY);
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!this.getToken();
    }

    /**
     * Keep a renewed token the server sent in X-Refreshed-Token (it does once
     * the current one is a day old). Only a newer token for the same user
     * replaces the stored one: the service worker replays cached API
     * responses offline, headers included, and a late response must not
     * bring back a token after logout.
     */
    adoptRefreshedToken(token) {
        if (!token) return;
        const current = tokenClaims(this.getToken());
        const next = tokenClaims(token);
        if (!current || !next || next.id !== current.id) return;
        if ((next.iat || 0) <= (current.iat || 0)) return;
        this.setToken(token);
    }

    /**
     * The user as recorded in the stored token (role + flags when it was
     * signed, so at most about a day old). A stand-in for /auth/me while the
     * server can't be reached; the server still checks everything.
     */
    tokenUser() {
        const claims = tokenClaims(this.getToken());
        if (!claims) return null;
        const { id, username, role, canDownload, canEdit } = claims;
        return { id, username, role, canDownload: !!canDownload, canEdit: !!canEdit };
    }

    /**
     * Make an API request
     */
    async request(endpoint, options = {}) {
        const url = endpoint.startsWith('/') ? `${this.baseUrl}${endpoint}` : `${this.baseUrl}/${endpoint}`;

        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        // If body is FormData, browser MUST set Content-Type with boundary automatically
        if (options.body instanceof FormData) {
            delete headers['Content-Type'];
        }

        // Add auth token if available
        const token = this.getToken();
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers
            });

            // Sliding session: the server renews a day-old token on any request
            this.adoptRefreshedToken(response.headers.get('X-Refreshed-Token'));

            // Handle auth errors. The server keeps 401 for "invalid, expired or
            // deleted session" (anything else is 403/5xx), so this is the one
            // status that logs out.
            if (response.status === 401) {
                this.onUnauthorized(await response.clone().json().catch(() => null));
                throw httpError('Authentication required', 401);
            }

            // A non-JSON answer (a proxy error page, an HTML error) is reported
            // with its status instead of as a parse error
            const text = await response.text();
            let data;
            try {
                data = text ? JSON.parse(text) : {};
            } catch (e) {
                const snippet = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
                throw httpError(`Server answered HTTP ${response.status}${snippet ? `: ${snippet}` : ''}`, response.status);
            }

            if (!response.ok) {
                throw httpError(data.error || `Request failed: ${response.status}`, response.status);
            }

            return data;
        } catch (error) {
            // A request the caller aborted on purpose (a panel closed while
            // it was still loading) is not a failure worth logging.
            if (error?.name !== 'AbortError') {
                console.error(`[API] ${options.method || 'GET'} ${endpoint}:`, error);
            }
            throw error;
        }
    }

    // Convenience methods
    get(endpoint, options = {}) {
        return this.request(endpoint, { ...options, method: 'GET' });
    }

    post(endpoint, body) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(body)
        });
    }

    patch(endpoint, body) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(body)
        });
    }

    put(endpoint, body) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body)
        });
    }

    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    // ==================== AUTH ====================

    async login(username, password) {
        let response;
        try {
            response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
        } catch {
            // fetch itself rejected — no server on the other end at all
            throw new Error('Cannot reach the server. Is the backend running?');
        }

        // Read as text first. Going straight to .json() turns any empty or
        // non-JSON reply (backend down, proxy error, gateway timeout) into
        // "Unexpected end of JSON input", which says nothing useful.
        const raw = await response.text();
        let data = null;
        if (raw) {
            try {
                data = JSON.parse(raw);
            } catch {
                throw new Error(`Server returned a non-JSON response (HTTP ${response.status}).`);
            }
        }

        if (!data) {
            throw new Error(
                response.ok
                    ? 'Server returned an empty response.'
                    : `Login failed: HTTP ${response.status}. Is the backend running?`
            );
        }

        if (data.token) {
            this.setToken(data.token);
            return true;
        }

        throw new Error(data.error || `Login failed (HTTP ${response.status})`);
    }

    logout() {
        this.clearToken();
        window.location.href = '/login.html';
    }

    /**
     * Current user info (role + permission flags). Kept in the browser too, as
     * the stand-in while the server can't be reached when there is no token to
     * read it from (signed in through Home).
     */
    async me() {
        const answer = await this.get('/auth/me');
        try { localStorage.setItem(USER_KEY, JSON.stringify(answer.user)); } catch { /* private mode: no stand-in */ }
        return answer;
    }

    /** The user as the server last described them, or null. */
    lastUser() {
        try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; }
    }

    /**
     * Public demo login — no credentials, returns a short-lived read-only
     * token. Used by demo.html.
     */
    async demoLogin() {
        const response = await fetch('/api/auth/demo', { method: 'POST' });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.token) {
            throw new Error(data?.error || `Demo unavailable (HTTP ${response.status})`);
        }
        this.setToken(data.token);
        return true;
    }

    // ==================== USER MANAGEMENT (admin) ====================

    listUsers() {
        return this.get('/users');
    }

    createUser({ username, password, role, canDownload, canEdit }) {
        return this.post('/users', { username, password, role, canDownload, canEdit });
    }

    updateUser(id, updates) {
        return this.patch(`/users/${id}`, updates);
    }

    deleteUser(id) {
        return this.delete(`/users/${id}`);
    }

    /** Flag/unflag a bookmark as visible on the public demo page (admin). */
    toggleDemo(bookmarkId, isDemo) {
        return this.post(`/bookmarks/${bookmarkId}/demo`, { isDemo });
    }

    // ==================== BOOKMARKS ====================

    getBookmarks() {
        return this.get('/bookmarks');
    }

    getSeries() {
        return this.get('/series');
    }

    createSeries(title, alias = null) {
        return this.post('/series', { title, alias });
    }

    getAvailableBookmarksForSeries() {
        return this.get('/series/available-bookmarks');
    }

    addSeriesEntry(seriesId, bookmarkId) {
        return this.post(`/series/${seriesId}/entries`, { bookmarkId });
    }

    removeSeriesEntry(seriesId, entryId) {
        return this.delete(`/series/${seriesId}/entries/${entryId}`);
    }

    setSeriesCover(seriesId, entryId) {
        return this.post(`/series/${seriesId}/cover`, { entryId });
    }

    getBookmark(id) {
        return this.get(`/bookmarks/${id}`);
    }

    // All volumes across the library, grouped per manga (only manga with volumes)
    getAllVolumes() {
        return this.get('/volumes');
    }

    getChapters(bookmarkId, { page = 0, limit = 50, filter = 'all' } = {}) {
        return this.get(`/bookmarks/${bookmarkId}/chapters?page=${page}&limit=${limit}&filter=${filter}`);
    }

    // ==================== VOLUMES ====================

    createVolume(bookmarkId, name, chapters = []) {
        return this.post(`/bookmarks/${bookmarkId}/volumes`, { name, chapters });
    }

    renameVolume(bookmarkId, volumeId, name) {
        return this.put(`/bookmarks/${bookmarkId}/volumes/${volumeId}/rename`, { name });
    }

    deleteVolume(bookmarkId, volumeId) {
        return this.delete(`/bookmarks/${bookmarkId}/volumes/${volumeId}`);
    }

    uploadVolumeCover(bookmarkId, volumeId, file) {
        const formData = new FormData();
        formData.append('cover', file);
        return this.request(`/bookmarks/${bookmarkId}/volumes/${volumeId}/cover`, {
            method: 'POST',
            body: formData,
            headers: {} // Don't set Content-Type, browser will set it with boundary
        });
    }

    setVolumeCoverFromChapter(bookmarkId, volumeId, chapterNumber, filename) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/${volumeId}/cover/from-chapter`, { chapterNumber, filename });
    }

    setMangaCoverFromVolume(bookmarkId, volumeId) {
        // Not implemented yet, user asked for "change the manga main cover" which might mean from chapter
    }

    setMangaCoverFromChapter(bookmarkId, chapterNumber, filename) {
        return this.post(`/bookmarks/${bookmarkId}/covers/from-chapter`, { chapterNumber, filename });
    }

    // Page URLs of a downloaded chapter version (what the reader loads)
    getReaderImages(bookmarkId, chapterNumber, version = null) {
        const query = version ? `?version=${encodeURIComponent(version)}` : '';
        return this.get(`/bookmarks/${bookmarkId}/chapters/${chapterNumber}/reader-images${query}`);
    }

    getChapterImages(bookmarkId, chapterNumber) {
        return this.get(`/bookmarks/${bookmarkId}/chapters/${chapterNumber}/images`);
    }

    // ==================== VOLUMES ====================

    getVolumeChapters(bookmarkId, volumeId) {
        return this.get(`/bookmarks/${bookmarkId}/volumes/${volumeId}/chapters`);
    }

    updateVolumeChapters(bookmarkId, volumeId, chapterNumbers) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/${volumeId}/chapters`, { chapterNumbers });
    }

    // `seriesId`: file the new manga in that series once scraped;
    // `copyFromBookmarkId`: copy that bookmark's tags and check settings.
    addBookmarkToSeries(url, { seriesId, copyFromBookmarkId = null }) {
        return this.post('/bookmarks', { url, seriesId, copyFromBookmarkId });
    }

    addBookmark(url) {
        return this.post('/bookmarks', { url });
    }

    updateBookmark(id, updates) {
        return this.patch(`/bookmarks/${id}`, updates);
    }

    setBookmarkArtists(bookmarkId, artists) {
        return this.post(`/bookmarks/${bookmarkId}/artists`, { artists });
    }

    setBookmarkCategories(bookmarkId, categories) {
        return this.post(`/bookmarks/${bookmarkId}/categories`, { categories });
    }

    deleteBookmark(id, deleteFolder = false) {
        return this.delete(`/bookmarks/${id}?deleteFolder=${deleteFolder}`);
    }

    migrateSource(id, newUrl) {
        return this.post(`/bookmarks/${id}/migrate-source`, { newUrl });
    }

    // ==================== CHAPTERS ====================

    lockChapter(bookmarkId, chapterNumber) {
        return this.post(`/chapters/${bookmarkId}/${chapterNumber}/lock`);
    }

    unlockChapter(bookmarkId, chapterNumber) {
        return this.post(`/chapters/${bookmarkId}/${chapterNumber}/unlock`);
    }

    getLockStatus(bookmarkId, chapterNumber) {
        return this.get(`/chapters/${bookmarkId}/${chapterNumber}/lock-status`);
    }

    excludeChapter(bookmarkId, chapterNumber) {
        return this.post(`/bookmarks/${bookmarkId}/exclude-chapter`, { chapterNumber });
    }

    // Combine downloaded chapters (e.g. 12.1, 12.2) into one chapter
    mergeChapters(bookmarkId, { sources, target, title, deleteSources }) {
        return this.post(`/chapters/${bookmarkId}/merge`, { sources, target, title, deleteSources });
    }

    // Undo a combine: the combined chapter goes, its sources come back
    unmergeChapter(bookmarkId, chapterNumber) {
        return this.post(`/chapters/${bookmarkId}/${chapterNumber}/unmerge`, {});
    }

    unexcludeChapter(bookmarkId, chapterNumber) {
        return this.post(`/bookmarks/${bookmarkId}/unexclude-chapter`, { chapterNumber });
    }

    hideVersion(bookmarkId, chapterNumber, url) {
        return this.post(`/chapters/${bookmarkId}/hide-version`, { chapterNumber, url });
    }

    unhideVersion(bookmarkId, chapterNumber, url) {
        return this.post(`/chapters/${bookmarkId}/unhide-version`, { chapterNumber, url });
    }

    getProtectedChapters(bookmarkId) {
        return this.get(`/chapters/${bookmarkId}/protected`);
    }

    bulkLockChapters(bookmarkId, chapterNumbers, lock = true) {
        return this.post(`/chapters/${bookmarkId}/bulk-lock`, { chapterNumbers, lock });
    }

    getChapterSettings(bookmarkId, chapterNumber) {
        return this.get(`/chapters/${bookmarkId}/${chapterNumber}/settings`);
    }

    updateChapterSettings(bookmarkId, chapterNumber, settings) {
        return this.post(`/chapters/${bookmarkId}/${chapterNumber}/settings`, settings);
    }

    // ==================== ADMIN/UNDO ====================

    getActions({ bookmarkId, limit = 50 } = {}) {
        const params = new URLSearchParams();
        if (bookmarkId) params.append('bookmarkId', bookmarkId);
        if (limit) params.append('limit', limit);
        return this.get(`/admin/actions?${params}`);
    }

    undoAction(actionId) {
        return this.post(`/admin/actions/${actionId}/undo`);
    }

    // ==================== DATABASE VIEWER ====================

    getTables() {
        return this.get('/admin/tables');
    }

    getTableRows(tableName, { page = 0, limit = 50 } = {}) {
        return this.get(`/admin/tables/${tableName}?page=${page}&limit=${limit}`);
    }

    getTableSchema(tableName) {
        return this.get(`/admin/tables/${tableName}/schema`);
    }

    // ==================== QUEUE ====================

    getQueueStatus() {
        return this.get('/queue/status');
    }

    getQueueTasks() {
        return this.get('/queue/tasks');
    }

    getQueueHistory(limit = 100) {
        return this.get(`/queue/history?limit=${limit}`);
    }

    clearQueueHistory() {
        return this.delete('/queue/history');
    }

    // ==================== DOWNLOADS ====================

    getDownloads() {
        return this.get('/downloads');
    }

    getDownloadProgress(taskId) {
        return this.get(`/downloads/${taskId}`);
    }

    pauseDownload(taskId) {
        return this.post(`/downloads/${taskId}/pause`);
    }

    resumeDownload(taskId) {
        return this.post(`/downloads/${taskId}/resume`);
    }

    cancelDownload(taskId) {
        return this.post(`/downloads/${taskId}/cancel`);
    }

    // Re-queue the failed / unreached chapters of a finished download task
    retryDownload(taskId) {
        return this.post(`/downloads/${taskId}/retry`);
    }

    // ==================== AUTO-CHECK ====================

    getAutoCheckStatus() {
        return this.get('/auto-check/status');
    }

    runAutoCheck() {
        return this.post('/auto-check/run');
    }

    toggleAutoCheck(bookmarkId, enabled) {
        return this.post(`/bookmarks/${bookmarkId}/auto-check`, { enabled });
    }

    updateAutoCheckSchedule(bookmarkId, { enabled, schedule, day, time, autoDownload }) {
        return this.post(`/bookmarks/${bookmarkId}/auto-check`, { enabled, schedule, day, time, autoDownload });
    }

    // ==================== SYSTEM ACTIONS ====================

    scanLibrary() {
        return this.post('/scan-local');
    }

    importLocalManga(folderName) {
        return this.post('/local-manga', { folderName });
    }

    getLocalManga() {
        return this.get('/local-manga');
    }

    // ==================== CBZ METHODS ====================

    getCbzFiles(bookmarkId) {
        return this.get(`/bookmarks/${bookmarkId}/cbz`);
    }

    extractCbz(bookmarkId, cbzPath, chapterNumber, options = {}) {
        const { deleteAfter = false, forceReExtract = false } = options;
        return this.post(`/bookmarks/${bookmarkId}/cbz/extract`, {
            cbzPath,
            chapterNumber,
            deleteAfter,
            forceReExtract
        });
    }

    getFolderImages(bookmarkId) {
        return this.get(`/bookmarks/${bookmarkId}/folder-images`);
    }

    setBookmarkCover(bookmarkId, coverPath) {
        return this.patch(`/bookmarks/${bookmarkId}`, { localCover: coverPath });
    }

    // Set cover from selected image path (copies to covers folder)
    setBookmarkCoverFromImage(bookmarkId, imagePath) {
        return this.post(`/bookmarks/${bookmarkId}/covers/from-image`, { imagePath });
    }

    getAllArtists() {
        return this.get('/bookmarks/artists/all');
    }

    getAllCategories() {
        return this.get('/bookmarks/categories/all');
    }

    scanBookmark(bookmarkId) {
        return this.post(`/bookmarks/${bookmarkId}/scan-local`);
    }

    quickCheck() {
        return this.post('/check-all');
    }

    // ==================== FAVORITES ====================

    getFavorites() {
        return this.get('/favorites');
    }

    createFavoriteList(name) {
        return this.post('/favorites/lists', { name });
    }

    deleteFavoriteList(name) {
        return this.delete(`/favorites/lists/${encodeURIComponent(name)}`);
    }

    addFavoriteItem(listName, item) {
        return this.post(`/favorites/lists/${encodeURIComponent(listName)}/items`, item);
    }

    removeFavoriteItem(listName, index) {
        return this.delete(`/favorites/lists/${encodeURIComponent(listName)}/items/${index}`);
    }

    // ==================== READING PROGRESS ====================

    updateReadingProgress(bookmarkId, chapter, page, totalPages) {
        return this.post(`/bookmarks/${bookmarkId}/reading-progress`, { chapter, page, totalPages });
    }

    markChapterRead(bookmarkId, chapterNumber, isRead = true) {
        return this.post(`/bookmarks/${bookmarkId}/chapters/${chapterNumber}/read`, { isRead });
    }

    // Everything up to and including a chapter (long-press actions)
    markChaptersReadUpTo(bookmarkId, chapterNumber) {
        return this.post(`/bookmarks/${bookmarkId}/chapters/${chapterNumber}/read-below`, {});
    }

    bulkHideChapters(bookmarkId, upTo) {
        return this.post(`/chapters/${bookmarkId}/bulk-hide`, { upTo });
    }

    bulkDeleteChapters(bookmarkId, upTo, hide = false) {
        return this.post(`/chapters/${bookmarkId}/bulk-delete`, { upTo, hide });
    }

    // ==================== VOLUME RELEASE PAGE EDITS ====================

    rotateVolumePage(bookmarkId, volumeId, filename, degrees = 90) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/${volumeId}/pages/rotate`, { filename, degrees });
    }

    swapVolumePages(bookmarkId, volumeId, filenameA, filenameB) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/${volumeId}/pages/swap`, { filenameA, filenameB });
    }

    splitVolumePage(bookmarkId, volumeId, filename) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/${volumeId}/pages/split`, { filename });
    }

    deleteVolumePage(bookmarkId, volumeId, filename) {
        return this.delete(`/bookmarks/${bookmarkId}/volumes/${volumeId}/pages/${encodeURIComponent(filename)}`);
    }

    // What a finished torrent contains, with a suggested target per item
    getTorrentContents(hash) {
        return this.get(`/torrents/downloads/${hash}/contents`);
    }

    // ==================== VOLUME MANAGER ====================

    updateVolume(bookmarkId, volumeId, patch) {
        return this.put(`/bookmarks/${bookmarkId}/volumes/${volumeId}`, patch);
    }

    reorderVolume(bookmarkId, volumeId, direction) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/${volumeId}/reorder`, { direction });
    }

    bulkDeleteVolumes(bookmarkId, volumeIds) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/bulk-delete`, { volumeIds });
    }

    // ==================== ANILIST ====================

    anilistStatus() {
        return this.get('/anilist/status');
    }

    anilistAuthUrl() {
        return this.get('/anilist/auth');
    }

    anilistDisconnect() {
        return this.post('/anilist/disconnect');
    }

    anilistSearch(query) {
        return this.get(`/anilist/search?q=${encodeURIComponent(query)}`);
    }

    anilistGetMapping(bookmarkId) {
        return this.get(`/anilist/map/${bookmarkId}`);
    }

    anilistMap(bookmarkId, anilistId) {
        return this.post('/anilist/map', { bookmarkId, anilistId });
    }

    anilistSetSyncEnabled(bookmarkId, syncEnabled) {
        return this.patch(`/anilist/map/${bookmarkId}`, { syncEnabled });
    }

    anilistUnmap(bookmarkId) {
        return this.delete(`/anilist/map/${bookmarkId}`);
    }

    anilistPull() {
        return this.post('/anilist/pull');
    }

    anilistGetProgress(bookmarkId) {
        return this.get(`/anilist/progress/${bookmarkId}`);
    }

    anilistSetProgress(bookmarkId, progress) {
        return this.post('/anilist/progress', { bookmarkId, progress });
    }

    // ==================== TROPHY PAGES ====================

    getTrophyPages(mangaId, chapterNum) {
        return this.get(`/trophy-pages/${mangaId}/${chapterNum}`);
    }

    getTrophyPagesAll(mangaId) {
        return this.get(`/trophy-pages/${mangaId}/all`);
    }

    saveTrophyPages(mangaId, chapterNum, trophyMap) {
        return this.put(`/trophy-pages/${mangaId}/${chapterNum}`, trophyMap);
    }

    // ==================== PAGE MANIPULATION ====================

    // `version` is the URL of the chapter version on screen. The server uses
    // it to edit the same folder the reader loaded; without it a chapter with
    // several downloaded versions could get the edit applied to another one.
    rotatePage(bookmarkId, chapterNum, filename, degrees = 90, version = null) {
        return this.post(`/bookmarks/${bookmarkId}/chapters/${chapterNum}/pages/rotate`, { filename, degrees, version });
    }

    swapPages(bookmarkId, chapterNum, filenameA, filenameB, version = null) {
        return this.post(`/bookmarks/${bookmarkId}/chapters/${chapterNum}/pages/swap`, { filenameA, filenameB, version });
    }

    splitPage(bookmarkId, chapterNum, filename, version = null) {
        return this.post(`/bookmarks/${bookmarkId}/chapters/${chapterNum}/pages/split`, { filename, version });
    }

    deletePage(bookmarkId, chapterNum, filename, version = null) {
        const query = version ? `?version=${encodeURIComponent(version)}` : '';
        return this.delete(`/bookmarks/${bookmarkId}/chapters/${chapterNum}/pages/${encodeURIComponent(filename)}${query}`);
    }

    // ==================== VERSIONS ====================

    // On-disk details (folder, page count) per downloaded version of a chapter
    // ==================== SITE STATUS ====================

    getSiteStatus() {
        return this.get('/site-status');
    }

    // Try the cookies already saved for a site, instead of solving again
    verifySiteSession(site) {
        return this.post('/site-status/verify', { site });
    }

    clearSiteChallenge(site) {
        return this.post('/site-status/clear', { site });
    }

    // ==================== TORRENTS (Prowlarr + qBittorrent) ====================

    getTorrentStatus() {
        return this.get('/torrents/status');
    }

    getTorrentSettings() {
        return this.get('/torrents/settings');
    }

    saveTorrentSettings(settings) {
        return this.put('/torrents/settings', settings);
    }

    // service: 'prowlarr' | 'qbittorrent'; settings are the form values (unsaved)
    testTorrentService(service, settings) {
        return this.post('/torrents/settings/test', { service, settings });
    }

    searchTorrents(query) {
        return this.get(`/torrents/search?q=${encodeURIComponent(query)}`);
    }

    getTorrentDownloads() {
        return this.get('/torrents/downloads');
    }

    // Send a release to qBittorrent; bookmarkId null = a new local series
    grabTorrent(releaseId, { bookmarkId = null, newSeriesTitle = null, autoImport = null } = {}) {
        return this.post('/torrents/downloads', { releaseId, bookmarkId, newSeriesTitle, autoImport });
    }

    // A pasted magnet link or .torrent URL, handled like a grabbed release
    addMagnet(magnet, { bookmarkId = null, newSeriesTitle = null, autoImport = null } = {}) {
        return this.post('/torrents/downloads/magnet', { magnet, bookmarkId, newSeriesTitle, autoImport });
    }

    refreshTorrents() {
        return this.post('/torrents/downloads/refresh', {});
    }

    importTorrent(hash, bookmarkId = null, selection = null) {
        return this.post(`/torrents/downloads/${hash}/import`, { bookmarkId, selection });
    }

    // Releases already on disk (torrent save path / path mappings)
    browseImportFolders(path = null) {
        return this.get(`/torrents/local-downloads/browse${path ? `?path=${encodeURIComponent(path)}` : ''}`);
    }

    getFolderContents(path, bookmarkId = null) {
        return this.get(`/torrents/local-downloads/contents?path=${encodeURIComponent(path)}${bookmarkId ? `&bookmarkId=${encodeURIComponent(bookmarkId)}` : ''}`);
    }

    importFolder({ path, bookmarkId = null, newSeriesTitle = null, selection = null }) {
        return this.post('/torrents/local-downloads/import', { path, bookmarkId, newSeriesTitle, selection });
    }

    // Imports running as queue tasks (torrent or folder), with progress
    getImports() {
        return this.get('/torrents/imports');
    }

    getImport(id) {
        return this.get(`/torrents/imports/${encodeURIComponent(id)}`);
    }

    // Leftovers in the downloads folder (admin)
    getDownloadLeftovers() {
        return this.get('/admin/downloads/leftovers');
    }

    removeDownloadLeftovers(paths) {
        return this.post('/admin/downloads/leftovers/remove', { paths });
    }

    pauseTorrent(hash) {
        return this.post(`/torrents/downloads/${hash}/pause`, {});
    }

    resumeTorrent(hash) {
        return this.post(`/torrents/downloads/${hash}/resume`, {});
    }

    removeTorrent(hash, { deleteFiles = false, fromClient = true } = {}) {
        return this.delete(`/torrents/downloads/${hash}?deleteFiles=${deleteFiles}&fromClient=${fromClient}`);
    }

    // Volume releases (volumes with their own pages)
    getVolumePages(bookmarkId, volumeId) {
        return this.get(`/bookmarks/${bookmarkId}/volumes/${volumeId}/pages`);
    }

    saveVolumeProgress(bookmarkId, volumeId, page, totalPages) {
        return this.post(`/bookmarks/${bookmarkId}/volumes/${volumeId}/progress`, { page, totalPages });
    }

    // Hand a site the cookies (and browser identity) from the browser the
    // user completed its human check in. `cookies` is the pasted text.
    importSiteSession(site, cookies, userAgent) {
        return this.post('/site-status/session', { site, cookies, userAgent });
    }

    forgetSiteSession(site) {
        return this.request('/site-status/session', {
            method: 'DELETE',
            body: JSON.stringify({ site })
        });
    }

    getChapterVersions(bookmarkId, chapterNum) {
        return this.get(`/bookmarks/${bookmarkId}/chapters/${chapterNum}/versions`);
    }

    // Delete a downloaded version (files + DB); url null = every version of the chapter
    deleteChapterVersion(bookmarkId, chapterNumber, url) {
        return this.request(`/bookmarks/${bookmarkId}/chapters`, {
            method: 'DELETE',
            body: JSON.stringify({ chapterNumber, url })
        });
    }

    // Remove a leftover chapter folder on disk that no downloaded version claims
    deleteChapterFolder(bookmarkId, chapterNum, folder) {
        return this.request(`/bookmarks/${bookmarkId}/chapters/${chapterNum}/folders`, {
            method: 'DELETE',
            body: JSON.stringify({ folder })
        });
    }

    // ==================== LINK MODE ====================

    getNextChapterPreview(bookmarkId, chapterNum) {
        return this.get(`/bookmarks/${bookmarkId}/chapters/${chapterNum}/next-preview`);
    }
}

// Export singleton
export const api = new ApiClient();
export default api;
