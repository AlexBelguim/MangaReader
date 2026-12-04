import crypto from 'crypto';
import { getDb } from '../db/connection.js';
import { logger } from '../logger.js';
import { homeGuard } from '../home-guard.mjs';

/**
 * Signing in with Home's login, where the app is hosted (NODE_ENV=production, or HOME_LOGIN=1; HOME_LOGIN=0
 * keeps the app's own accounts, for a dev machine).
 *
 * home-guard.mjs is a copy of Home's guard/home-guard.mjs. Home is where the home's people sign in for every
 * app; who has Manga Reader, and at which level, is set there under People:
 *
 *   read      reading only
 *   download  also downloads, checks and scans
 *   edit      also changes to the library
 *   admin     also the queue, settings, sites and the admin pages
 *
 * The app has no password, login or user management of its own then. Each person on Home is one row in `users`
 * (users.home_id), so everything kept per user id stays theirs: on a first visit the first admin of Home gets
 * the admin account that was here (the library is its), anyone else the account of their own name from before,
 * else a new one. The row's role and switches follow the level on Home on every request.
 *
 * Behind the sign-in: everything under /api (the public image routes too), the downloads and covers folders, the
 * socket, and opening a page. The app's own files (scripts, styles, icons, the service worker) need none: they
 * hold nothing of the library, and an installed app has to be able to update itself signed out. The guard also
 * refuses a request for a name that isn't the app's (DNS rebinding) and a POST from another site's page.
 */
export const HOME_LOGIN = process.env.HOME_LOGIN ? process.env.HOME_LOGIN === '1' : process.env.NODE_ENV === 'production';

function needs(req, url) {
    const p = url.pathname;
    if (p.startsWith('/api/') || p.startsWith('/downloads/') || p.startsWith('/covers/') || p.startsWith('/socket.io/')) return 1;
    if (req.method !== 'GET' && req.method !== 'HEAD') return 1;
    // opening a page: the login first
    const mode = req.headers['sec-fetch-mode'];
    if (mode === 'navigate' || (!mode && /text\/html/.test(req.headers.accept || ''))) return 1;
    return 0;
}

const guard = HOME_LOGIN
    ? homeGuard({
        app: 'manga',
        needs,
        // the public name is given by hand, so it is known even while Home isn't answering
        hosts: ['manga.apsonater.win', ...(process.env.LOGIN_HOSTS || '').split(',').map(s => s.trim()).filter(Boolean)]
    })
    : null;

/** Express: before everything. On with who is asking (req.who), or the guard has answered (the login, 401, 403, 421). */
export function homeLogin(req, res, next) {
    if (!guard) return next();
    guard(req, res).then((who) => {
        if (!who) return;
        req.who = who;
        next();
    }, next);
}

// what a level on Home means here
const RIGHTS = [
    null,
    { role: 'user', can_download: 0, can_edit: 0 }, // read
    { role: 'user', can_download: 1, can_edit: 0 }, // download
    { role: 'user', can_download: 1, can_edit: 1 }, // edit
    { role: 'admin', can_download: 1, can_edit: 1 } // admin
];

let columnReady = false;
function ready() {
    const db = getDb();
    if (!columnReady) {
        if (!db.prepare("SELECT 1 FROM pragma_table_info('users') WHERE name = 'home_id'").get()) db.exec('ALTER TABLE users ADD COLUMN home_id TEXT');
        columnReady = true;
    }
    return db;
}

function freeName(db, name, mine = null) {
    for (let n = 1; ; n++) {
        const candidate = n === 1 ? name : `${name} ${n}`;
        const row = db.prepare('SELECT id FROM users WHERE username = ? COLLATE NOCASE').get(candidate);
        if (!row || row.id === mine) return candidate;
    }
}

/**
 * The account of someone signed in on Home who has the app: { id, username, role, canDownload, canEdit }, the
 * shape the routes read as req.user. Null when Home gave them no level here.
 */
export function accountOf(who) {
    const person = who?.user;
    const rights = RIGHTS[Math.min(who?.rank || 0, RIGHTS.length - 1)];
    if (!person || !rights) return null;
    const db = ready();
    let row = db.prepare('SELECT * FROM users WHERE home_id = ?').get(person.id);
    if (!row) {
        // The first visit. Home's admin takes over the admin account that was here, with the library on it (once);
        // anyone else the account of their own name, from before there was one login; else a new one.
        const claim = (id) => db.prepare('UPDATE users SET home_id = ? WHERE id = ? AND home_id IS NULL').run(person.id, id).changes > 0;
        const firstAdmin = person.admin && !db.prepare("SELECT 1 FROM users WHERE role = 'admin' AND home_id IS NOT NULL").get()
            && db.prepare("SELECT id FROM users WHERE role = 'admin' AND home_id IS NULL ORDER BY id LIMIT 1").get();
        const sameName = db.prepare('SELECT id FROM users WHERE username = ? COLLATE NOCASE AND home_id IS NULL').get(person.name);
        if (!(firstAdmin && claim(firstAdmin.id)) && !(sameName && claim(sameName.id))) {
            // no password works on it: there is no login here to try one on
            db.prepare("INSERT INTO users (username, password_hash, role, can_download, can_edit, created_at, home_id) VALUES (?, ?, ?, ?, ?, datetime('now'), ?)")
                .run(freeName(db, person.name), `!home:${crypto.randomBytes(12).toString('hex')}`, rights.role, rights.can_download, rights.can_edit, person.id);
        }
        row = db.prepare('SELECT * FROM users WHERE home_id = ?').get(person.id);
        logger.info(`[Login] ${person.name} is user ${row.id} (${row.username})`);
    }
    // the name and the rights are Home's
    const name = row.username === person.name ? row.username : freeName(db, person.name, row.id);
    if (name !== row.username || row.role !== rights.role || row.can_download !== rights.can_download || row.can_edit !== rights.can_edit) {
        db.prepare('UPDATE users SET username = ?, role = ?, can_download = ?, can_edit = ? WHERE id = ?').run(name, rights.role, rights.can_download, rights.can_edit, row.id);
    }
    return { id: row.id, username: name, role: rights.role, canDownload: !!rights.can_download, canEdit: !!rights.can_edit };
}

/** For a socket's handshake (no Express there): the account, or null. */
export async function accountOfHandshake(request) {
    if (!guard) return null;
    const who = await guard.peek(request);
    return who ? accountOf(who) : null;
}
