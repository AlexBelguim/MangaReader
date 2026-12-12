/**
 * Database migrations runner
 * Manages schema changes and tracks applied migrations
 */

import { getDb } from '../database.js';
import { normalizeComixUrl } from '../scrapers/sites/comix.js';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Run all pending migrations
 */
export async function runMigrations() {
    const db = getDb();

    // Create migrations tracking table
    db.exec(`
    CREATE TABLE IF NOT EXISTS migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      applied_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);

    // Get applied migrations
    const applied = new Set(
        db.prepare('SELECT name FROM migrations').all().map(r => r.name)
    );

    console.log('📦 Checking database migrations...');

    // Run in-code migrations (safer for ALTER TABLE)
    await runInCodeMigrations(db, applied);

    console.log('📦 Migrations complete');
}

/**
 * In-code migrations for ALTER TABLE statements
 * (SQLite doesn't support all ALTER TABLE operations, so we handle carefully)
 */
async function runInCodeMigrations(db, applied) {
    const migrations = [
        {
            name: '001_action_history',
            run: () => {
                db.exec(`
          CREATE TABLE IF NOT EXISTS action_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            action_type TEXT NOT NULL,
            entity_type TEXT NOT NULL,
            entity_id TEXT NOT NULL,
            bookmark_id TEXT,
            before_state TEXT,
            after_state TEXT,
            description TEXT,
            created_at TEXT NOT NULL DEFAULT (datetime('now')),
            undone_at TEXT,
            FOREIGN KEY (bookmark_id) REFERENCES bookmarks(id) ON DELETE CASCADE
          );
          
          CREATE INDEX IF NOT EXISTS idx_action_history_bookmark ON action_history(bookmark_id);
          CREATE INDEX IF NOT EXISTS idx_action_history_type ON action_history(action_type);
          CREATE INDEX IF NOT EXISTS idx_action_history_created ON action_history(created_at DESC);
        `);
            }
        },
        {
            name: '002_chapter_protection',
            run: () => {
                // Add locked column to chapters
                try {
                    db.prepare('ALTER TABLE chapters ADD COLUMN locked INTEGER DEFAULT 0').run();
                    console.log('  ✓ Added locked column to chapters');
                } catch (e) {
                    // Column likely exists
                }

                // Add in_volume_id column to chapters
                try {
                    db.prepare('ALTER TABLE chapters ADD COLUMN in_volume_id TEXT').run();
                    console.log('  ✓ Added in_volume_id column to chapters');
                } catch (e) {
                    // Column likely exists
                }

                // Create index
                db.exec('CREATE INDEX IF NOT EXISTS idx_chapters_volume ON chapters(in_volume_id)');

                // Sync volume associations from volume_chapters table
                const volumes = db.prepare('SELECT id, bookmark_id FROM volumes').all();
                for (const volume of volumes) {
                    const chapters = db.prepare(
                        'SELECT chapter_number FROM volume_chapters WHERE volume_id = ?'
                    ).all(volume.id);

                    for (const ch of chapters) {
                        db.prepare(`
              UPDATE chapters 
              SET in_volume_id = ? 
              WHERE bookmark_id = ? AND number = ?
            `).run(volume.id, volume.bookmark_id, ch.chapter_number);
                    }
                }
                console.log('  ✓ Synced volume associations');
            }
        },
        {
            name: '003_pin_auth',
            run: () => {
                // Add PIN column to users table for additional verification
                try {
                    db.prepare('ALTER TABLE users ADD COLUMN pin_hash TEXT').run();
                    console.log('  ✓ Added pin_hash column to users');
                } catch (e) {
                    // Column likely exists
                }

                // Add trusted_ips table for PIN-based device trust
                db.exec(`
          CREATE TABLE IF NOT EXISTS trusted_devices (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            device_hash TEXT NOT NULL,
            ip_address TEXT,
            user_agent TEXT,
            trusted_at TEXT NOT NULL DEFAULT (datetime('now')),
            last_used TEXT,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            UNIQUE(user_id, device_hash)
          );
        `);
            }
        },
        {
            name: '004_multiuser',
            run: () => {
                // Multi-user support: role + per-user permission flags.
                // role: 'admin' (everything) or 'user' (read + toggles below).
                try {
                    db.prepare("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'").run();
                    console.log('  ✓ Added role column to users');
                } catch (e) {
                    // Column likely exists
                }
                try {
                    db.prepare('ALTER TABLE users ADD COLUMN can_download INTEGER DEFAULT 1').run();
                    console.log('  ✓ Added can_download column to users');
                } catch (e) {
                    // Column likely exists
                }
                try {
                    db.prepare('ALTER TABLE users ADD COLUMN can_edit INTEGER DEFAULT 1').run();
                    console.log('  ✓ Added can_edit column to users');
                } catch (e) {
                    // Column likely exists
                }

                // Marks bookmarks shown on the public read-only demo page
                try {
                    db.prepare('ALTER TABLE bookmarks ADD COLUMN is_demo INTEGER DEFAULT 0').run();
                    console.log('  ✓ Added is_demo column to bookmarks');
                } catch (e) {
                    // Column likely exists
                }
            }
        },
        {
            name: '005_volume_releases',
            run: () => {
                // Volumes with their own pages (imported from a torrent or an
                // archive) next to the original chapter-grouping volumes.
                const columns = [
                    ['kind', "TEXT DEFAULT 'chapters'"],
                    ['number', 'REAL'],
                    ['folder', 'TEXT'],
                    ['page_count', 'INTEGER DEFAULT 0'],
                    ['source', 'TEXT'],
                    ['release_name', 'TEXT']
                ];
                for (const [name, type] of columns) {
                    try {
                        db.prepare(`ALTER TABLE volumes ADD COLUMN ${name} ${type}`).run();
                        console.log(`  ✓ Added ${name} column to volumes`);
                    } catch (e) {
                        // Column likely exists
                    }
                }
            }
        },
        {
            name: '006_series_owner',
            run: () => {
                // A series used to belong to a user only through its entries,
                // so a freshly created empty one was invisible to everyone.
                // Give it an owner; existing series take the owner of their
                // first entry.
                try {
                    db.prepare('ALTER TABLE series ADD COLUMN user_id INTEGER').run();
                    console.log('  ✓ Added user_id column to series');
                } catch (e) {
                    // Column likely exists
                }
                const r = db.prepare(`
                    UPDATE series SET user_id = (
                        SELECT b.user_id FROM series_entries se
                        JOIN bookmarks b ON b.id = se.bookmark_id
                        WHERE se.series_id = series.id
                        ORDER BY se.entry_order, se.created_at
                        LIMIT 1
                    ) WHERE user_id IS NULL
                `).run();
                console.log(`  ✓ Assigned owners to ${r.changes} series`);
            }
        },
        {
            name: '007_comix_li',
            run: () => {
                // comix.to moved to comix.li: update stored bookmark, chapter,
                // version, favorite, and queued-job URLs while guarding against
                // pre-existing UNIQUE/PRIMARY KEY collisions.
                const counts = {
                    bookmarks: 0,
                    chapters: 0,
                    downloadedVersions: 0,
                    deletedChapterUrls: 0,
                    updatedChapters: 0,
                    favorites: 0,
                    jobQueue: 0
                };

                const migrate = db.transaction(() => {
                    const bmRows = db.prepare(`
                        SELECT id, user_id, url, website, cover
                        FROM bookmarks
                        WHERE url LIKE '%comix.to%'
                           OR LOWER(COALESCE(website, '')) = 'comix.to'
                           OR cover LIKE '%comix.to%'
                    `).all();
                    const findBmCollision = db.prepare('SELECT id FROM bookmarks WHERE user_id = ? AND url = ? AND id != ?');
                    const updateBm = db.prepare('UPDATE bookmarks SET url = ?, website = ?, cover = ? WHERE id = ?');
                    for (const row of bmRows) {
                        const candidateUrl = normalizeComixUrl(row.url);
                        const hasCollision = candidateUrl !== row.url && findBmCollision.get(row.user_id, candidateUrl, row.id);
                        const nextUrl = hasCollision ? row.url : candidateUrl;
                        if (hasCollision) {
                            console.warn(`  ! Keeping bookmark ${row.id} at ${row.url}: target ${candidateUrl} already exists for user ${row.user_id}`);
                        }
                        const nextWebsite = row.website?.toLowerCase() === 'comix.to' ? 'comix.li' : row.website;
                        const nextCover = row.cover ? normalizeComixUrl(row.cover) : row.cover;
                        if (nextUrl !== row.url || nextWebsite !== row.website || nextCover !== row.cover) {
                            updateBm.run(nextUrl, nextWebsite, nextCover, row.id);
                            counts.bookmarks++;
                        }
                    }

                    const chRows = db.prepare("SELECT id, bookmark_id, url FROM chapters WHERE url LIKE '%comix.to%'").all();
                    const findChCollision = db.prepare('SELECT id FROM chapters WHERE bookmark_id = ? AND url = ? AND id != ?');
                    const deleteCh = db.prepare('DELETE FROM chapters WHERE id = ?');
                    const updateCh = db.prepare('UPDATE chapters SET url = ? WHERE id = ?');
                    for (const row of chRows) {
                        const nextUrl = normalizeComixUrl(row.url);
                        if (nextUrl === row.url) continue;
                        if (findChCollision.get(row.bookmark_id, nextUrl, row.id)) {
                            deleteCh.run(row.id);
                        } else {
                            updateCh.run(nextUrl, row.id);
                        }
                        counts.chapters++;
                    }

                    const dvRows = db.prepare("SELECT bookmark_id, chapter_number, url FROM downloaded_versions WHERE url LIKE '%comix.to%'").all();
                    const insertDv = db.prepare('INSERT OR IGNORE INTO downloaded_versions (bookmark_id, chapter_number, url) VALUES (?, ?, ?)');
                    const deleteDv = db.prepare('DELETE FROM downloaded_versions WHERE bookmark_id = ? AND chapter_number = ? AND url = ?');
                    for (const row of dvRows) {
                        const nextUrl = normalizeComixUrl(row.url);
                        if (nextUrl === row.url) continue;
                        insertDv.run(row.bookmark_id, row.chapter_number, nextUrl);
                        deleteDv.run(row.bookmark_id, row.chapter_number, row.url);
                        counts.downloadedVersions++;
                    }

                    const delRows = db.prepare("SELECT bookmark_id, url FROM deleted_chapter_urls WHERE url LIKE '%comix.to%'").all();
                    const insertDel = db.prepare('INSERT OR IGNORE INTO deleted_chapter_urls (bookmark_id, url) VALUES (?, ?)');
                    const deleteDel = db.prepare('DELETE FROM deleted_chapter_urls WHERE bookmark_id = ? AND url = ?');
                    for (const row of delRows) {
                        const nextUrl = normalizeComixUrl(row.url);
                        if (nextUrl === row.url) continue;
                        insertDel.run(row.bookmark_id, nextUrl);
                        deleteDel.run(row.bookmark_id, row.url);
                        counts.deletedChapterUrls++;
                    }

                    const updRows = db.prepare("SELECT id, old_url, new_urls FROM updated_chapters WHERE old_url LIKE '%comix.to%' OR new_urls LIKE '%comix.to%'").all();
                    const updateUpd = db.prepare('UPDATE updated_chapters SET old_url = ?, new_urls = ? WHERE id = ?');
                    for (const row of updRows) {
                        const nextOldUrl = row.old_url ? normalizeComixUrl(row.old_url) : row.old_url;
                        let nextNewUrls = row.new_urls;
                        if (row.new_urls) {
                            try {
                                const parsed = JSON.parse(row.new_urls);
                                if (Array.isArray(parsed)) {
                                    nextNewUrls = JSON.stringify(parsed.map(u => typeof u === 'string' ? normalizeComixUrl(u) : u));
                                }
                            } catch { /* preserve unparseable payload */ }
                        }
                        if (nextOldUrl !== row.old_url || nextNewUrls !== row.new_urls) {
                            updateUpd.run(nextOldUrl, nextNewUrls, row.id);
                            counts.updatedChapters++;
                        }
                    }

                    const favRows = db.prepare("SELECT id, chapter_url FROM favorites WHERE chapter_url LIKE '%comix.to%'").all();
                    const updateFav = db.prepare('UPDATE favorites SET chapter_url = ? WHERE id = ?');
                    for (const row of favRows) {
                        const nextUrl = normalizeComixUrl(row.chapter_url);
                        if (nextUrl !== row.chapter_url) {
                            updateFav.run(nextUrl, row.id);
                            counts.favorites++;
                        }
                    }

                    const jobRows = db.prepare("SELECT id, data FROM job_queue WHERE status IN ('pending', 'processing') AND data LIKE '%comix.to%'").all();
                    const updateJob = db.prepare('UPDATE job_queue SET data = ? WHERE id = ?');
                    for (const row of jobRows) {
                        try {
                            const parsed = JSON.parse(row.data);
                            let changed = false;
                            for (const key of ['url', 'chapterUrl']) {
                                if (typeof parsed[key] === 'string') {
                                    const next = normalizeComixUrl(parsed[key]);
                                    if (next !== parsed[key]) {
                                        parsed[key] = next;
                                        changed = true;
                                    }
                                }
                            }
                            if (changed) {
                                updateJob.run(JSON.stringify(parsed), row.id);
                                counts.jobQueue++;
                            }
                        } catch { /* ignore malformed job JSON */ }
                    }
                });

                migrate();
                console.log(
                    `  ✓ Migrated comix.to -> comix.li (` +
                    `bookmarks: ${counts.bookmarks}, chapters: ${counts.chapters}, ` +
                    `versions: ${counts.downloadedVersions}, deleted: ${counts.deletedChapterUrls}, ` +
                    `updates: ${counts.updatedChapters}, favorites: ${counts.favorites}, jobs: ${counts.jobQueue})`
                );
            }
        }
    ];

    for (const migration of migrations) {
        if (!applied.has(migration.name)) {
            console.log(`  Running migration: ${migration.name}`);
            try {
                migration.run();
                db.prepare('INSERT INTO migrations (name) VALUES (?)').run(migration.name);
                console.log(`  ✓ ${migration.name} applied`);
            } catch (error) {
                console.error(`  ✗ ${migration.name} failed:`, error.message);
                throw error;
            }
        }
    }
}

export default { runMigrations };
