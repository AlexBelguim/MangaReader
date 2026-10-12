import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import fs from 'fs-extra';
import crypto from 'crypto';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to resolve paths relative to root if they are not absolute
const resolvePath = (envPath, defaultPath) => {
  const p = envPath || defaultPath;
  return path.isAbsolute(p) ? p : path.resolve(process.cwd(), p);
};

export const CONFIG = {
  // App settings
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Auth settings
  auth: {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD, // Warning if missing handled in auth middleware
    jwtSecret: null // set below, once dataDir exists
  },

  // Data storage paths
  dataDir: resolvePath(process.env.DATA_DIR, 'data'),
  downloadsDir: resolvePath(process.env.DOWNLOADS_DIR, 'downloads'),

  // FlareSolverr - Cloudflare bypass proxy
  flareSolverrUrl: process.env.FLARESOLVERR_URL || 'http://localhost:8191/v1',

  // AniList OAuth2 (reading-progress sync). Register a client at
  // https://anilist.co/settings/developer with redirect URI
  // http://<host>:<port>/api/anilist/callback
  anilist: {
    clientId: process.env.ANILIST_CLIENT_ID || '',
    clientSecret: process.env.ANILIST_CLIENT_SECRET || ''
  },

  puppeteer: {
    headless: true, // Always headless in production typically
    executablePath: process.env.CHROME_EXECUTABLE_PATH || undefined,
    defaultViewport: null,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu'
    ]
  },

  // Request delays (rate limiting prevention)
  delays: {
    betweenPages: 1000,
    betweenChapters: 2000,
    betweenImages: 500
  },

  // Retry settings
  retries: {
    maxAttempts: 3,
    delayBetweenRetries: 2000
  },

  // Reading direction, used when a downloaded double-page spread is split
  // into two single pages.
  //
  // 'rtl' (manga): the RIGHT half is the earlier page.
  // 'ltr' (western comics): the LEFT half is the earlier page.
  //
  // This must match how the reader pairs pages back into spreads, otherwise
  // every scraped spread reads back-to-front. The reader defaults to RTL, so
  // this does too. Only affects NEW downloads — chapters already on disk keep
  // whatever order they were split with.
  readingDirection: (process.env.READING_DIRECTION || 'rtl').toLowerCase() === 'ltr' ? 'ltr' : 'rtl'
};

// Ensure directories exist
fs.ensureDirSync(CONFIG.dataDir);
fs.ensureDirSync(CONFIG.downloadsDir);

// Values that have been published as examples. A token signed with any of
// them could be forged by anyone, so they count as "not set".
const PUBLIC_JWT_SECRETS = new Set([
  'dev-secret-do-not-use-in-prod',
  'change_this_to_a_long_random_string_12345',
  'change_me'
]);

// JWT_SECRET from the environment, or else a random one generated on first
// start and kept in DATA_DIR so logins survive restarts.
function resolveJwtSecret() {
  const fromEnv = process.env.JWT_SECRET;
  if (fromEnv && !PUBLIC_JWT_SECRETS.has(fromEnv)) return fromEnv;
  if (fromEnv) console.warn('[Config] JWT_SECRET is a published example value; ignoring it and using the generated secret in DATA_DIR');

  const file = path.join(CONFIG.dataDir, 'jwt-secret');
  try {
    const saved = fs.readFileSync(file, 'utf8').trim();
    if (saved.length >= 32) return saved;
  } catch (e) { /* first start */ }
  const secret = crypto.randomBytes(48).toString('base64url');
  fs.writeFileSync(file, secret + '\n', { mode: 0o600 });
  console.log(`[Config] Generated a JWT secret in ${file}`);
  return secret;
}

CONFIG.auth.jwtSecret = resolveJwtSecret();
