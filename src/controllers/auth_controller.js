import jwt from 'jsonwebtoken';
import { CONFIG } from '../config.js';
import { logger } from '../logger.js';
import { usersDb } from '../db/users.js';
import { HOME_LOGIN } from '../middleware/homeLogin.js';

// A login lasts 30 days and slides: once a token is a day old, the next API
// request gets a fresh one back (guardPermissions, X-Refreshed-Token), so
// anyone who opens the app at least once a month stays logged in. Demo
// tokens are a fixed 12h and never renewed.
const TOKEN_LIFETIME = '30d';
export const TOKEN_REFRESH_AFTER_SECONDS = 24 * 60 * 60;

export const signToken = (user, expiresIn = TOKEN_LIFETIME) => jwt.sign(
    {
        id: user.id,
        username: user.username,
        role: user.role,
        canDownload: user.canDownload,
        canEdit: user.canEdit
    },
    CONFIG.auth.jwtSecret,
    { expiresIn }
);

export const login = (req, res) => {
    if (HOME_LOGIN) return res.status(410).json({ error: 'Sign in on Home.' });
    const { username, password } = req.body || {};
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    const user = usersDb.verify(username, password);
    if (!user) {
        logger.warn(`[Auth] Failed login attempt for user: ${username}`);
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    logger.info(`[Auth] Successful login for user: ${username}`);
    res.json({ token: signToken(user), user });
};

/**
 * Current user info. Re-read from the DB so permission changes made in the
 * admin panel are reflected without waiting for a new token.
 */
export const me = (req, res) => {
    if (req.user.role === 'demo') {
        return res.json({ user: { username: 'demo', role: 'demo', canDownload: false, canEdit: false } });
    }
    const row = usersDb.getById(req.user.id);
    if (!row) {
        return res.status(404).json({ error: 'User no longer exists' });
    }
    res.json({
        user: {
            id: row.id,
            username: row.username,
            role: row.role || 'user',
            canDownload: !!row.can_download,
            canEdit: !!row.can_edit,
            // signing in (and out) is Home's: the page goes there instead of to its own login
            homeLogin: HOME_LOGIN
        }
    });
};

/**
 * Public demo login. No credentials — hands out a short-lived read-only
 * token. Everything a demo token can do is restricted in guardPermissions
 * (src/middleware/auth.js), not here.
 */
export const demoLogin = (req, res) => {
    logger.info('[Auth] Demo session started');
    res.json({ token: signToken({ id: 0, username: 'demo', role: 'demo', canDownload: false, canEdit: false }, '12h') });
};
