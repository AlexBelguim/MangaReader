/**
 * AniList Routes - OAuth connect/callback, media search, bookmark mapping,
 * and pull-sync of reading progress from AniList.
 *
 * Mounted at /api/anilist. All routes sit behind the global JWT auth except
 * /callback, which is whitelisted in middleware/auth.js and identifies the
 * user via the OAuth `state` parameter (their JWT, echoed back by AniList).
 */

import express from 'express';
import jwt from 'jsonwebtoken';
import { CONFIG } from '../config.js';
import { logger } from '../logger.js';
import { anilistDb } from '../db/anilist.js';
import { anilistService } from '../services/anilistService.js';
import { signToken } from '../controllers/auth_controller.js';
import { bookmarkDb } from '../database.js';

const router = express.Router();

const notConfigured = (res) =>
    res.status(400).json({ error: 'AniList is not configured. Set ANILIST_CLIENT_ID and ANILIST_CLIENT_SECRET in .env' });

const requireConnection = (req, res) => {
    if (!anilistService.isConfigured()) { notConfigured(res); return null; }
    const tokenRow = anilistDb.getToken(req.user.id);
    if (!tokenRow) { res.status(400).json({ error: 'AniList account not connected' }); return null; }
    return tokenRow;
};

// Connection status for the acting user
router.get('/status', (req, res) => {
    const tokenRow = anilistDb.getToken(req.user.id);
    res.json({
        configured: anilistService.isConfigured(),
        connected: !!tokenRow,
        anilistUsername: tokenRow?.anilist_username || null
    });
});

// Build the AniList authorize URL; state says who asked, signed and good for a quarter of an hour, so the
// callback knows who it is for. (It used to be the person's own 30-day sign-in, which then went to AniList.)
router.get('/auth', (req, res) => {
    if (!anilistService.isConfigured()) return notConfigured(res);
    res.json({ url: anilistService.getAuthUrl(signToken(req.user, '15m')) });
});

// OAuth callback — whitelisted in middleware/auth.js (no Bearer header on the
// external redirect). state = the user's JWT from /auth.
router.get('/callback', async (req, res) => {
    try {
        const { code, state } = req.query;
        if (!code || !state) return res.status(400).send('Missing code or state');

        let decoded;
        try {
            decoded = jwt.verify(state, CONFIG.auth.jwtSecret);
        } catch {
            return res.status(401).send('Invalid or expired state — try connecting again');
        }

        const redirectUri = `${req.protocol}://${req.get('host')}/api/anilist/callback`;
        const tokenData = await anilistService.exchangeCode(code, redirectUri);
        const viewer = await anilistService.getViewer(tokenData.access_token);
        anilistDb.saveToken(decoded.id, tokenData.access_token, viewer);

        logger.info(`[AniList] User ${decoded.username || decoded.id} connected as ${viewer.name}`);
        res.redirect('/#/settings?anilist=connected');
    } catch (error) {
        logger.error(`[AniList] OAuth callback failed: ${error.message}`);
        res.status(500).send(`AniList connection failed: ${error.message}`);
    }
});

router.post('/disconnect', (req, res) => {
    anilistDb.deleteToken(req.user.id);
    res.json({ success: true });
});

// Search AniList for mapping candidates
router.get('/search', async (req, res) => {
    if (!requireConnection(req, res)) return;
    const q = (req.query.q || '').trim();
    if (!q) return res.status(400).json({ error: 'Missing search query' });
    try {
        res.json({ results: await anilistService.searchManga(q) });
    } catch (error) {
        res.status(502).json({ error: error.message });
    }
});

// Current mapping for one bookmark
router.get('/map/:bookmarkId', (req, res) => {
    const bookmark = bookmarkDb.getById(req.params.bookmarkId, req.user.id);
    if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
    res.json({ mapping: anilistDb.getMapping(req.params.bookmarkId) });
});

// Link a bookmark to an AniList media entry, then reconcile progress in both
// directions: pull into the app when AniList is ahead, push when the app is.
router.post('/map', async (req, res) => {
    const tokenRow = requireConnection(req, res);
    if (!tokenRow) return;
    const { bookmarkId, anilistId } = req.body || {};
    if (!bookmarkId || !anilistId) return res.status(400).json({ error: 'bookmarkId and anilistId required' });
    const bookmark = bookmarkDb.getById(bookmarkId, req.user.id);
    if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
    try {
        const media = await anilistService.getMedia(parseInt(anilistId, 10));
        if (!media) return res.status(404).json({ error: 'AniList media not found' });
        anilistDb.setMapping(bookmarkId, media);

        // Pull first when AniList is ahead (clamped to chapters the app knows)
        let pull = null;
        const entry = await anilistService.getListEntry(tokenRow.access_token, tokenRow.anilist_user_id, media.id);
        const anilistProgress = Math.floor(entry?.progress || 0);
        const localHighest = anilistDb.highestReadChapter(bookmarkId, req.user.id);
        if (anilistProgress > localHighest) {
            const target = Math.min(anilistProgress, anilistDb.maxKnownChapter(bookmarkId));
            if (target > localHighest) {
                bookmarkDb.markChaptersReadBelow(req.user.id, bookmarkId, target);
                anilistDb.setLastPushed(req.user.id, bookmarkId,
                    Math.max(anilistDb.getLastPushed(req.user.id, bookmarkId), target));
                pull = { markedUpTo: target };
            }
        }

        // Push covers the opposite case (and no-ops when we just pulled)
        const push = await anilistService.pushProgress(req.user.id, bookmarkId);
        res.json({ success: true, mapping: anilistDb.getMapping(bookmarkId), push, pull });
    } catch (error) {
        res.status(502).json({ error: error.message });
    }
});

// Update mapping flags (sync on/off)
router.patch('/map/:bookmarkId', (req, res) => {
    const bookmark = bookmarkDb.getById(req.params.bookmarkId, req.user.id);
    if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
    const { syncEnabled } = req.body || {};
    if (typeof syncEnabled !== 'boolean') return res.status(400).json({ error: 'syncEnabled (boolean) required' });
    anilistDb.setSyncEnabled(req.params.bookmarkId, syncEnabled);
    res.json({ mapping: anilistDb.getMapping(req.params.bookmarkId) });
});

// Where the tracker stands for one bookmark: AniList's own progress, the
// highest chapter read here, and what was last pushed.
router.get('/progress/:bookmarkId', async (req, res) => {
    const tokenRow = requireConnection(req, res);
    if (!tokenRow) return;
    const bookmark = bookmarkDb.getById(req.params.bookmarkId, req.user.id);
    if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
    const mapping = anilistDb.getMapping(req.params.bookmarkId);
    if (!mapping) return res.status(404).json({ error: 'Not linked to AniList' });
    try {
        const entry = await anilistService.getListEntry(tokenRow.access_token, tokenRow.anilist_user_id, mapping.anilist_id);
        res.json({
            anilist: entry ? Math.floor(entry.progress || 0) : null,
            anilistStatus: entry?.status || null,
            local: anilistDb.highestReadChapter(req.params.bookmarkId, req.user.id),
            lastPushed: anilistDb.getLastPushed(req.user.id, req.params.bookmarkId),
            maxKnown: anilistDb.maxKnownChapter(req.params.bookmarkId),
            chaptersTotal: mapping.chapters_total ?? null
        });
    } catch (error) {
        res.status(502).json({ error: error.message });
    }
});

// Set the tracker by hand - for progress made outside chapters, such as
// reading volume releases. Writes the chapter to AniList, marks the
// chapters up to it read here (as far as the app knows them), and
// remembers it as the last push so reading on from there syncs as usual.
router.post('/progress', async (req, res) => {
    const tokenRow = requireConnection(req, res);
    if (!tokenRow) return;
    const { bookmarkId, progress } = req.body || {};
    const chapter = Math.floor(Number(progress));
    if (!bookmarkId || !Number.isFinite(chapter) || chapter < 0) return res.status(400).json({ error: 'bookmarkId and a chapter number (progress) are required' });
    const bookmark = bookmarkDb.getById(bookmarkId, req.user.id);
    if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
    const mapping = anilistDb.getMapping(bookmarkId);
    if (!mapping) return res.status(404).json({ error: 'Not linked to AniList' });
    try {
        const saved = await anilistService.saveProgress(tokenRow.access_token, mapping.anilist_id, chapter, mapping.chapters_total);
        const known = Math.min(chapter, anilistDb.maxKnownChapter(bookmarkId));
        if (known > 0) bookmarkDb.markChaptersReadBelow(req.user.id, bookmarkId, known);
        anilistDb.setLastPushed(req.user.id, bookmarkId, chapter);
        logger.info(`[AniList] Progress set by hand to ${chapter} for "${mapping.anilist_title}" (${mapping.anilist_id})`);
        res.json({ success: true, progress: saved.progress, status: saved.status, markedReadUpTo: known > 0 ? known : null });
    } catch (error) {
        res.status(502).json({ error: error.message });
    }
});

router.delete('/map/:bookmarkId', (req, res) => {
    const bookmark = bookmarkDb.getById(req.params.bookmarkId, req.user.id);
    if (!bookmark) return res.status(404).json({ error: 'Bookmark not found' });
    anilistDb.deleteMapping(req.params.bookmarkId);
    res.json({ success: true });
});

/**
 * Pull progress from AniList into the app for every mapped bookmark.
 * Union policy: only ever marks chapters read, never unreads. Progress is
 * clamped to the highest chapter number the app knows about.
 */
router.post('/pull', async (req, res) => {
    const tokenRow = requireConnection(req, res);
    if (!tokenRow) return;
    try {
        const list = await anilistService.getMangaList(tokenRow.access_token, tokenRow.anilist_user_id);
        const byMediaId = new Map(list.map(e => [e.mediaId, e]));

        const updated = [];
        const skipped = [];

        for (const mapping of anilistDb.listMappings(req.user.id)) {
            if (!mapping.sync_enabled) { skipped.push({ bookmarkId: mapping.bookmark_id, reason: 'sync-disabled' }); continue; }
            const entry = byMediaId.get(mapping.anilist_id);
            if (!entry || !entry.progress) { skipped.push({ bookmarkId: mapping.bookmark_id, reason: 'no-progress' }); continue; }

            const maxKnown = anilistDb.maxKnownChapter(mapping.bookmark_id);
            const target = Math.min(Math.floor(entry.progress), maxKnown);
            if (target <= 0) { skipped.push({ bookmarkId: mapping.bookmark_id, reason: 'no-known-chapters' }); continue; }

            const before = anilistDb.highestReadChapter(mapping.bookmark_id, req.user.id);
            bookmarkDb.markChaptersReadBelow(req.user.id, mapping.bookmark_id, target);
            anilistDb.setLastPushed(req.user.id, mapping.bookmark_id, Math.max(anilistDb.getLastPushed(req.user.id, mapping.bookmark_id), target));

            if (target > before) {
                updated.push({ bookmarkId: mapping.bookmark_id, title: mapping.bookmark_title, markedUpTo: target });
            } else {
                skipped.push({ bookmarkId: mapping.bookmark_id, reason: 'already-read' });
            }
        }

        logger.info(`[AniList] Pull by user ${req.user.id}: ${updated.length} updated, ${skipped.length} skipped`);
        res.json({ success: true, updated, skipped });
    } catch (error) {
        res.status(502).json({ error: error.message });
    }
});

export default router;
