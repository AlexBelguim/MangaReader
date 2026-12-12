/**
 * Assisted solve: pass a site's human-verification check from inside the
 * app, in the scraper's own browser.
 *
 * The server opens the site in a page of the scraper browser and streams
 * that page here as JPEG frames over the admin-only `/assist` socket
 * namespace (see server: services/assistedChallenge.js). Pointer and
 * keyboard events on the picture are sent back and replayed on the page,
 * so the person drags, clicks and types as if it were local. Once the site
 * accepts the check, the server keeps the cookies as the site's session,
 * lifts the block and closes the page; every download or check that was
 * waiting for the site resumes by itself.
 *
 * This is preferable to pasting cookies: the site then trusts exactly the
 * browser, identity and network address that the scrapers use.
 */

import { io } from 'socket.io-client';
import { api } from './api.js';
import { session } from './session.js';
import { showToast } from './utils/toast.js';
import { openCookieImportModal, openSite } from './site-challenge.js';

const MODAL_ID = 'site-assist-modal';
const NAMESPACE = '/assist';
// Modifier bits as CDP expects them
const MOD_ALT = 1, MOD_CTRL = 2, MOD_META = 4, MOD_SHIFT = 8;
const BUTTON_NAMES = ['left', 'middle', 'right'];

let current = null; // { site, socket, modal, ... } while a modal is open

function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function modifiersOf(e) {
    return (e.altKey ? MOD_ALT : 0) | (e.ctrlKey ? MOD_CTRL : 0) | (e.metaKey ? MOD_META : 0) | (e.shiftKey ? MOD_SHIFT : 0);
}

export function closeAssistModal() {
    if (!current) return;
    const { socket, modal, site, onKey, onCleanup } = current;
    current = null;
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('keyup', onKey, true);
    if (typeof onCleanup === 'function') {
        try { onCleanup(); } catch (e) { /* ignore */ }
    }
    if (socket) {
        try { socket.emit('assist:stop', { site }); } catch (e) { /* already gone */ }
        try { socket.disconnect(); } catch (e) { /* already gone */ }
    }
    modal.remove();
}

const KNOWN_NATIVE_DEFAULTS = {
    'comix.li': {
        assistUrl: 'https://comix.li/@waf/challenge?return=/',
        challengePath: '/@waf/challenge',
        requiredCookies: ['waf_pass']
    },
    'nhentai.net': {
        assistUrl: 'https://nhentai.net/',
        challengePath: null,
        requiredCookies: ['cf_clearance', 'age_verified']
    }
};

async function openNativeAssistModal({ site, url, reason, onSolved } = {}) {
    const desktop = window.__HOME_DESKTOP__;
    closeAssistModal();

    const modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.className = 'modal open site-assist-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>Solve ${esc(site)}'s check</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="site-assist-body">
                <p class="site-assist-intro">
                    ${reason === 'expired'
                        ? `${esc(site)}'s verification cookies ran out, so downloads are on hold.`
                        : `${esc(site)} is asking for a human check before downloads can continue.`}
                    A real desktop browser window will open for ${esc(site)}. Complete the check there — as soon as it passes,
                    the desktop app reads its <code>HttpOnly</code> cookies and hands them to MangaReader automatically.
                </p>
                <div class="site-assist-status" id="site-assist-status" data-status="connecting">Opening ${esc(site)} in a desktop browser window…</div>
                <div class="site-assist-hint">
                    Already solved in the popup? Click <strong>Send cookies now</strong> below.
                    Want the old view? <a href="#" data-act="server">Use server browser instead</a>,
                    or <a href="#" data-act="paste">paste cookies manually</a>.
                </div>
            </div>
            <div class="site-assist-footer">
                <button type="button" class="btn btn-secondary" data-act="reopen">Reopen window</button>
                <button type="button" class="btn btn-primary" data-act="send-cookies">Send cookies now</button>
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const statusEl = modal.querySelector('#site-assist-status');
    const sendBtn = modal.querySelector('[data-act="send-cookies"]');
    const reopenBtn = modal.querySelector('[data-act="reopen"]');
    const setStatus = (status, message) => {
        statusEl.dataset.status = status;
        statusEl.textContent = message || '';
    };

    let closed = false;
    let busy = false;
    let runToken = 0;

    const onKey = (e) => {
        if (!current || current.modal !== modal) return;
        if (e.key === 'Escape' && e.type === 'keydown') {
            closeAssistModal();
        }
    };
    document.addEventListener('keydown', onKey, true);

    modal.querySelector('.modal-overlay').addEventListener('click', closeAssistModal);
    modal.querySelectorAll('[data-act="close"]').forEach(b => b.addEventListener('click', closeAssistModal));
    modal.querySelector('[data-act="server"]').addEventListener('click', (e) => {
        e.preventDefault();
        closeAssistModal();
        openAssistModal({ site, url, reason, onSolved, forceServer: true });
    });
    modal.querySelector('[data-act="paste"]').addEventListener('click', (e) => {
        e.preventDefault();
        closeAssistModal();
        openCookieImportModal({ site, url, stale: reason === 'expired' || reason === 'rejected', onImported: onSolved });
    });

    current = {
        site,
        socket: null,
        modal,
        onKey,
        onCleanup: () => {
            closed = true;
            desktop.closeSiteCheck?.().catch(() => { });
        }
    };

    const submitCookies = async (cookies) => {
        if (closed || busy) return;
        if (!Array.isArray(cookies) || cookies.length === 0) {
            setStatus('error', `No ${site} cookies found yet in the desktop browser. Complete the check in the popup window first.`);
            return;
        }
        busy = true;
        sendBtn.disabled = true;
        reopenBtn.disabled = true;
        setStatus('connecting', `Sending ${cookies.length} cookies to MangaReader and testing…`);
        try {
            const res = await api.importSiteSession(site, JSON.stringify(cookies), navigator.userAgent || '');
            if (closed) return;
            if (res?.probe?.ok) {
                setStatus('solved', `${site} accepted the cookies (${cookies.length} saved). Waiting work resumes by itself.`);
                showToast(`${site}: check passed, waiting work resumes`, 'success');
                if (typeof onSolved === 'function') onSolved(res);
                setTimeout(closeAssistModal, 1500);
            } else if (res?.probe?.blocked) {
                setStatus('error', `${site} still asked for the check on the server (${cookies.length} cookies sent). Reopen the window and complete it, then click "Send cookies now".`);
            } else {
                const count = res?.session?.cookieCount ?? cookies.length;
                setStatus('ended', `Saved ${count} cookies, but the server could not verify them${res?.probe?.error ? `: ${res.probe.error}` : '.'}`);
                if (typeof onSolved === 'function') onSolved(res);
            }
        } catch (err) {
            if (!closed) setStatus('error', err?.message || 'Failed to hand cookies to MangaReader');
        } finally {
            busy = false;
            sendBtn.disabled = false;
            reopenBtn.disabled = false;
        }
    };

    let gateInfo = null;
    try {
        const statusData = await api.getSiteStatus();
        gateInfo = statusData?.gated?.find(g => g.site === site) || null;
    } catch { /* fallback below */ }
    if (closed) return;

    const defaults = KNOWN_NATIVE_DEFAULTS[site] || {};
    const startUrl = gateInfo?.assistUrl || defaults.assistUrl || url || gateInfo?.url || `https://${site}/`;
    const requiredCookies = gateInfo?.cookieNames?.length ? gateInfo.cookieNames : (defaults.requiredCookies || []);
    const challengePath = startUrl.includes('/@waf/challenge')
        ? '/@waf/challenge'
        : (defaults.challengePath ?? null);

    const launchCheckWindow = async () => {
        const token = ++runToken;
        setStatus('streaming', `Complete ${site}'s check in the popup window…`);
        try {
            const result = await desktop.solveSiteCheck({
                site,
                url: startUrl,
                challengePath,
                requiredCookies
            });
            if (closed || token !== runToken) return;
            if (result?.ok && Array.isArray(result.cookies) && result.cookies.length > 0) {
                await submitCookies(result.cookies);
            } else if (result?.cancelled) {
                setStatus('ended', result.message || 'Check window closed. Click "Reopen window" to try again.');
            } else if (result?.message) {
                setStatus('error', result.message);
            }
        } catch (err) {
            if (!closed && token === runToken) {
                setStatus('error', typeof err === 'string' ? err : (err?.message || 'Failed to open check window'));
            }
        }
    };

    sendBtn.addEventListener('click', async () => {
        if (busy) return;
        try {
            const cookies = await desktop.getSiteCookies(site);
            await submitCookies(cookies);
        } catch (err) {
            setStatus('error', typeof err === 'string' ? err : (err?.message || 'Could not read desktop cookies'));
        }
    });

    reopenBtn.addEventListener('click', () => {
        if (!busy) launchCheckWindow();
    });

    launchCheckWindow();
}

/**
 * Open the streamed check for a site (or native desktop popup when inside Home Desktop).
 * @param {{ site: string, url?: string, reason?: string, onSolved?: () => void, forceServer?: boolean }} opts
 */
export function openAssistModal({ site, url, reason, onSolved, forceServer = false } = {}) {
    if (!site) return;
    if (!session.isAdmin) {
        showToast('Only an admin can solve a site check for the scraper', 'error');
        return;
    }
    if (!forceServer && typeof window.__HOME_DESKTOP__?.solveSiteCheck === 'function') {
        openNativeAssistModal({ site, url, reason, onSolved });
        return;
    }
    closeAssistModal();

    const modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.className = 'modal open site-assist-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>Solve ${esc(site)}'s check here</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="site-assist-body">
                <p class="site-assist-intro">
                    ${reason === 'expired'
                        ? `${esc(site)}'s verification cookies ran out, so its work is on hold.`
                        : `${esc(site)} wants a person to pass its check before the scraper may continue.`}
                    Below is the scraper's own browser on the server. Complete the check in it, the way you would
                    in your browser (drag, click, type). When ${esc(site)} accepts it, the scraper keeps the cookies and
                    every waiting download or check resumes by itself.
                </p>
                <div class="site-assist-status" id="site-assist-status" data-status="connecting">Connecting…</div>
                <div class="site-assist-stage" id="site-assist-stage">
                    <canvas id="site-assist-canvas" width="1024" height="720" tabindex="0" aria-label="${esc(site)} in the scraper's browser"></canvas>
                    <div class="site-assist-overlay" id="site-assist-overlay">Waiting for the first picture…</div>
                </div>
                <div class="site-assist-hint">
                    Click the picture first so your keyboard goes to it. Escape closes this window.
                    Not working? <a href="#" data-act="paste">Paste cookies from your own browser</a> instead,
                    or <a href="#" data-act="open">open ${esc(site)}</a> yourself.
                </div>
            </div>
            <div class="site-assist-footer">
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const canvas = modal.querySelector('#site-assist-canvas');
    const ctx = canvas.getContext('2d');
    const statusEl = modal.querySelector('#site-assist-status');
    const overlay = modal.querySelector('#site-assist-overlay');

    const setStatus = (status, message) => {
        statusEl.dataset.status = status;
        statusEl.textContent = message || '';
    };

    // ── Streaming ──
    const socket = io(NAMESPACE, {
        auth: { token: api.getToken() },
        reconnection: true,
        reconnectionAttempts: 3,
        reconnectionDelay: 1000
    });

    let live = false;   // frames arriving and input accepted
    let ended = false;
    let hasFrame = false;
    const img = new Image();
    let pendingFrame = null;
    img.onload = () => {
        if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
        }
        ctx.drawImage(img, 0, 0);
        if (!hasFrame) {
            hasFrame = true;
            if (!ended) overlay.hidden = true;
        }
        if (pendingFrame) { const next = pendingFrame; pendingFrame = null; img.src = next; }
    };
    img.onerror = () => { pendingFrame = null; };

    socket.on('connect', () => {
        setStatus('connecting', `Opening ${site} in the scraper's browser…`);
        socket.emit('assist:start', { site }, (reply) => {
            if (!reply || !reply.ok) {
                setStatus('error', reply?.error || 'The check could not be opened');
                overlay.textContent = reply?.error || 'The check could not be opened';
                overlay.hidden = false;
            }
        });
    });
    socket.on('connect_error', (err) => {
        setStatus('error', `Not connected: ${err.message}`);
        overlay.textContent = `Not connected: ${err.message}`;
        overlay.hidden = false;
    });
    socket.on('assist:state', (state) => {
        if (!state || state.site !== site) return;
        if (state.status === 'streaming') {
            live = true;
            if (hasFrame) overlay.hidden = true;
        }
        setStatus(state.status, state.message);
        if (state.status === 'solved') {
            live = false;
            showToast(`${site}: check passed, waiting work resumes`, 'success');
            if (typeof onSolved === 'function') onSolved();
            setTimeout(closeAssistModal, 2500);
        } else if (state.status === 'ended') {
            live = false;
            ended = true;
            overlay.textContent = state.message || 'The window was closed.';
            overlay.hidden = false;
            if (state.reason !== 'solved') {
                setStatus('ended', state.message);
            }
        } else if (state.status === 'error') {
            overlay.textContent = state.message;
            overlay.hidden = false;
        }
    });
    socket.on('assist:frame', (frame) => {
        if (!frame || frame.site !== site || ended) return;
        const src = `data:image/jpeg;base64,${frame.data}`;
        // Draw the newest frame; skip intermediates while one is decoding
        if (img.complete && !pendingFrame) img.src = src;
        else pendingFrame = src;
        if (!live) { live = true; }
    });

    // ── Input ──
    // Pointer positions are in the page's own pixels (the canvas bitmap
    // size), whatever size the canvas is displayed at.
    const toPage = (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);
        return { x: Math.round(x), y: Math.round(y) };
    };
    const send = (ev) => { if (live && !ended) socket.emit('assist:input', { site, ...ev }); };

    let moveQueued = null;
    const flushMove = () => {
        if (moveQueued) { send(moveQueued); moveQueued = null; }
    };
    canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        canvas.focus();
        canvas.setPointerCapture(e.pointerId);
        const { x, y } = toPage(e);
        send({ type: 'mousedown', x, y, button: BUTTON_NAMES[e.button] || 'left', buttons: e.buttons, clickCount: 1, modifiers: modifiersOf(e) });
    });
    canvas.addEventListener('pointermove', (e) => {
        const { x, y } = toPage(e);
        const first = !moveQueued;
        moveQueued = { type: 'mousemove', x, y, button: e.buttons & 1 ? 'left' : e.buttons & 2 ? 'right' : 'none', buttons: e.buttons, modifiers: modifiersOf(e) };
        if (first) requestAnimationFrame(flushMove);
    });
    canvas.addEventListener('pointerup', (e) => {
        e.preventDefault();
        flushMove();
        const { x, y } = toPage(e);
        send({ type: 'mouseup', x, y, button: BUTTON_NAMES[e.button] || 'left', buttons: e.buttons, clickCount: 1, modifiers: modifiersOf(e) });
        try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* not captured */ }
    });
    canvas.addEventListener('pointercancel', (e) => {
        const { x, y } = toPage(e);
        send({ type: 'mouseup', x, y, button: 'left', buttons: 0, clickCount: 1 });
    });
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const { x, y } = toPage(e);
        send({ type: 'wheel', x, y, deltaX: e.deltaX, deltaY: e.deltaY, modifiers: modifiersOf(e) });
    }, { passive: false });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Keys go to the page while the picture has focus; Escape closes.
    const onKey = (e) => {
        if (!current || current.modal !== modal) return;
        if (e.key === 'Escape') {
            if (e.type === 'keydown') closeAssistModal();
            return;
        }
        if (document.activeElement !== canvas) return;
        e.preventDefault();
        e.stopPropagation();
        const printable = e.key.length === 1 && !e.ctrlKey && !e.metaKey;
        send({ type: e.type, key: e.key, code: e.code, keyCode: e.keyCode, text: printable ? e.key : undefined, modifiers: modifiersOf(e) });
    };
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('keyup', onKey, true);

    // ── Chrome ──
    modal.querySelector('.modal-overlay').addEventListener('click', closeAssistModal);
    modal.querySelectorAll('[data-act="close"]').forEach(b => b.addEventListener('click', closeAssistModal));
    modal.querySelector('[data-act="paste"]').addEventListener('click', (e) => {
        e.preventDefault();
        closeAssistModal();
        openCookieImportModal({ site, url, stale: reason === 'expired' || reason === 'rejected' });
    });
    modal.querySelector('[data-act="open"]').addEventListener('click', (e) => {
        e.preventDefault();
        openSite(site, url);
    });

    current = { site, socket, modal, onKey };
    canvas.focus();
}

export default { openAssistModal, closeAssistModal };
