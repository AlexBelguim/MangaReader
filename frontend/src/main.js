/**
 * Manga Reader - Main Entry Point
 * Initializes the application, socket connection, and routing
 */

import { api } from './api.js';
import { socket, SocketEvents } from './socket.js';
import { router } from './router.js';
import { setSessionUser } from './session.js';
import { initSiteChallengeBanner } from './site-challenge.js';

class App {
    constructor() {
        this.currentView = null;
        this.mangaCache = new Map();
    }

    /**
     * Initialize the application
     */
    async init() {
        console.log('[App] Initializing...');

        // Who this is comes from the server: a token of the app's own (a dev
        // machine), or Home's cookie where the app is hosted, which the page
        // can't see. Without either the answer is 401, and api.request goes to
        // the right login.

        // Load the current user (role + permissions) for role-aware UI.
        // Only a 401 (token invalid/expired, account deleted) ends the
        // session, and api.request has already cleared the token and gone to
        // the login page for it. Offline (the service worker answers 503), a
        // proxy 502 while the server restarts, a 500: keep the token, start
        // with the user recorded in it, and ask again until the server answers.
        try {
            const { user } = await api.me();
            setSessionUser(user);
        } catch (e) {
            if (e.status === 401) return;
            console.warn('[App] Could not load the current user, using the token until the server answers:', e.message);
            setSessionUser(api.tokenUser() || api.lastUser());
            this.retryLoadUser();
        }

        // Connect to Socket.io
        socket.connect();

        // Setup global socket event listeners
        this.setupSocketListeners();

        // "This site wants a human check" banner (live events + current state)
        initSiteChallengeBanner();

        // Initialize router
        router.init();

        // Hide loading screen
        this.hideLoading();

        console.log('[App] Ready');
    }

    /**
     * Retry /auth/me with backoff (5s doubling to 5 min) after it failed at
     * boot for a reason other than a 401, then swap in the real user.
     */
    retryLoadUser(delay = 5000) {
        setTimeout(async () => {
            try {
                const { user } = await api.me();
                setSessionUser(user);
            } catch (e) {
                if (e.status !== 401) this.retryLoadUser(Math.min(delay * 2, 5 * 60 * 1000));
            }
        }, delay);
    }

    /**
     * Setup Socket.io event listeners for real-time updates
     */
    setupSocketListeners() {
        // Chapter events
        socket.on(SocketEvents.CHAPTER_DOWNLOADED, (data) => {
            console.log('[Socket] Chapter downloaded:', data);
            this.onChapterUpdate(data);
        });

        socket.on(SocketEvents.CHAPTER_HIDDEN, (data) => {
            console.log('[Socket] Chapter hidden:', data);
            this.onChapterUpdate(data);
        });

        socket.on(SocketEvents.CHAPTER_UNHIDDEN, (data) => {
            console.log('[Socket] Chapter unhidden:', data);
            this.onChapterUpdate(data);
        });

        // Manga events
        socket.on(SocketEvents.MANGA_UPDATED, (data) => {
            console.log('[Socket] Manga updated:', data);
            this.onMangaUpdate(data);
        });

        // Download events
        socket.on(SocketEvents.DOWNLOAD_PROGRESS, (data) => {
            this.onDownloadProgress(data);
        });

        socket.on(SocketEvents.DOWNLOAD_COMPLETED, (data) => {
            console.log('[Socket] Download completed:', data);
            this.showToast(`Downloaded: ${data.chapterNumber}`, 'success');
        });

        // Queue events
        socket.on(SocketEvents.QUEUE_UPDATED, (data) => {
            this.onQueueUpdate(data);
        });

        // Action events (for undo UI)
        socket.on(SocketEvents.ACTION_RECORDED, (data) => {
            console.log('[Socket] Action recorded:', data);
            this.updateUndoButton();
        });

        socket.on(SocketEvents.ACTION_UNDONE, (data) => {
            console.log('[Socket] Action undone:', data);
            this.showToast('Action undone', 'info');
            this.updateUndoButton();
        });
    }

    /**
     * Handle chapter updates
     */
    onChapterUpdate(data) {
        // Emit custom event for views to handle
        window.dispatchEvent(new CustomEvent('chapter:update', { detail: data }));
    }

    /**
     * Handle manga updates
     */
    onMangaUpdate(data) {
        // Invalidate cache
        this.mangaCache.delete(data.mangaId);
        // Emit custom event
        window.dispatchEvent(new CustomEvent('manga:update', { detail: data }));
    }

    /**
     * Handle download progress
     */
    onDownloadProgress(data) {
        window.dispatchEvent(new CustomEvent('download:progress', { detail: data }));
    }

    /**
     * Handle queue updates
     */
    onQueueUpdate(data) {
        window.dispatchEvent(new CustomEvent('queue:update', { detail: data }));
    }

    /**
     * Update undo button state
     */
    async updateUndoButton() {
        try {
            const { undoableCount } = await api.getActions({ limit: 1 });
            const undoBtn = document.getElementById('undo-btn');
            if (undoBtn) {
                undoBtn.style.display = undoableCount > 0 ? 'flex' : 'none';
                const countEl = undoBtn.querySelector('.count');
                if (countEl) countEl.textContent = undoableCount;
            }
        } catch (e) {
            // Ignore
        }
    }

    /**
     * Show a toast notification
     */
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;

        document.body.appendChild(toast);

        // Trigger animation
        requestAnimationFrame(() => toast.classList.add('show'));

        // Remove after delay
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    /**
     * Hide loading screen
     */
    hideLoading() {
        const loading = document.querySelector('.loading-screen');
        if (loading) {
            loading.classList.add('hidden');
            setTimeout(() => loading.remove(), 300);
        }
    }
}

// Initialize app when DOM is ready
const app = new App();
document.addEventListener('DOMContentLoaded', () => app.init());

// Export for use in other modules
export { app };
