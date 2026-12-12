import { BaseScraper } from '../base.js';
import { launchBrowser, DEFAULT_USER_AGENT } from '../util/stealth-browser.js';
import { waitForCloudflare } from '../util/cloudflare.js';
import { reportChallenge, clearChallenge, isChallengeError } from '../util/challenge.js';
import { applySiteSession, refreshSiteSession } from '../util/site-session.js';

const SITE = 'nhentai.net';
const BASE_URL = 'https://nhentai.net';
const AGE_BIRTH_MONTH = process.env.NHENTAI_BIRTH_MONTH || '06';
const AGE_BIRTH_DAY = process.env.NHENTAI_BIRTH_DAY || '15';
const AGE_BIRTH_YEAR = process.env.NHENTAI_BIRTH_YEAR || '2001';
const AGE_GATE_SELECTOR = 'form.age-card, #age-month';
const CF_TITLE_RE = /just a moment|checking your browser|even geduld/i;
const CHALLENGE_WIDGET_SELECTOR = 'iframe[src*="challenges.cloudflare.com"], #turnstile-wrapper, .cf-turnstile, [data-sitekey]';

async function hasAgeGate(page) {
  if (!page) return false;
  return page.evaluate((sel) => Boolean(document.querySelector(sel)), AGE_GATE_SELECTOR).catch(() => false);
}

async function hasCloudflareChallenge(page) {
  if (!page) return false;
  const title = await page.title().catch(() => '');
  if (CF_TITLE_RE.test(title)) return true;
  return page.evaluate((sel) => Boolean(document.querySelector(sel)), CHALLENGE_WIDGET_SELECTOR).catch(() => false);
}

async function hasNhentaiContent(page) {
  if (!page) return false;
  return page.evaluate(() => Boolean(
    document.querySelector('#info h1, #info h2, .gallerythumb img, .gallery')
  )).catch(() => false);
}

async function setAgeVerifiedCookie(page) {
  await page.setCookie({
    name: 'age_verified',
    value: '1',
    url: `${BASE_URL}/`,
    path: '/',
    expires: Math.floor(Date.now() / 1000) + 365 * 24 * 60 * 60
  });
}

async function prepareNhentaiPage(page) {
  const session = await applySiteSession(page, SITE);
  if (!session) {
    await page.setUserAgent(DEFAULT_USER_AGENT);
  }
  if (!session?.cookies?.some((c) => c.name === 'age_verified')) {
    await setAgeVerifiedCookie(page);
  }
  return { session };
}

async function openNhentaiPage(scraper) {
  if (scraper?.browser) {
    const page = await scraper.browser.newPage();
    return {
      page,
      close: async () => {
        if (!page.isClosed()) {
          await page.close().catch(() => {});
        }
      }
    };
  }
  const { browser, page } = await launchBrowser({ stealth: true });
  return {
    page,
    close: async () => {
      await browser.close().catch(() => {});
    }
  };
}

/**
 * Confirm the 18+ birthday prompt when nhentai renders its client-side age gate.
 */
export async function ensureAgeConfirmed(page, { waitSelector = '#info, .gallerythumb img, .gallery' } = {}) {
  await page.waitForSelector(`${AGE_GATE_SELECTOR}, ${waitSelector}`, { timeout: 4000 }).catch(() => {});
  if (!(await hasAgeGate(page))) return;

  console.log(`  [nhentai] Age confirmation prompt detected; submitting DOB ${AGE_BIRTH_MONTH}/${AGE_BIRTH_DAY}/${AGE_BIRTH_YEAR}`);
  for (const [selector, value] of [
    ['#age-month', AGE_BIRTH_MONTH],
    ['#age-day', AGE_BIRTH_DAY],
    ['#age-year', AGE_BIRTH_YEAR]
  ]) {
    await page.click(selector, { clickCount: 3 });
    await page.keyboard.press('Backspace');
    await page.type(selector, value);
  }
  await page.click('form.age-card button[type="submit"]');

  await page.waitForFunction(
    (gateSel) => !document.querySelector(gateSel),
    { timeout: 15000 },
    AGE_GATE_SELECTOR
  ).catch(() => {});

  if (waitSelector) {
    await page.waitForSelector(waitSelector, { timeout: 10000 }).catch(() => {});
  }

  if (await hasAgeGate(page)) {
    throw new Error('nhentai.net age confirmation gate remained active after submitting date of birth');
  }
}

async function settleNhentaiPage(page, session, targetUrl, { delayFn, waitSelector } = {}) {
  const cfPassed = await waitForCloudflare(page, { delayFn });
  if (!cfPassed || await hasCloudflareChallenge(page)) {
    throw reportChallenge(SITE, targetUrl || page.url(), { usedSession: !!session });
  }

  await ensureAgeConfirmed(page, { waitSelector });

  if (await hasCloudflareChallenge(page)) {
    throw reportChallenge(SITE, targetUrl || page.url(), { usedSession: !!session });
  }

  clearChallenge(SITE);
  if (session) {
    try {
      refreshSiteSession(SITE, await page.cookies());
    } catch (e) {
      console.warn(`  [nhentai] Could not refresh saved session: ${e.message}`);
    }
  }
}

// Gallery image URLs are immutable, so cache them briefly to avoid relaunching
// a browser every time the same gallery is reopened in the reader.
const GALLERY_URL_CACHE = new Map(); // galleryId -> { ts, data }
const GALLERY_URL_CACHE_TTL = 30 * 60 * 1000; // 30 minutes
const GALLERY_URL_CACHE_MAX = 200;

function thumbsToFullImageUrls(thumbs, byPage = new Map()) {
  let added = 0;
  for (const thumbUrl of thumbs) {
    const m = thumbUrl.match(/\/galleries\/(\d+)\/(\d+)t\.([a-zA-Z0-9]+)/);
    if (!m) continue;
    const [, mediaId, pageNum, ext] = m;
    const pageNumInt = parseInt(pageNum, 10);
    if (byPage.has(pageNumInt)) continue;
    byPage.set(pageNumInt, `https://i3.nhentai.net/galleries/${mediaId}/${pageNum}.${ext}`);
    added++;
  }
  return added;
}

function cacheGalleryUrls(galleryId, result) {
  if (GALLERY_URL_CACHE.size >= GALLERY_URL_CACHE_MAX) {
    GALLERY_URL_CACHE.delete(GALLERY_URL_CACHE.keys().next().value);
  }
  GALLERY_URL_CACHE.set(galleryId, { ts: Date.now(), data: result });
}

/**
 * Scraper for nhentai.net website
 * 
 * URL format: https://nhentai.net/g/[gallery_id]/
 * Page format: https://nhentai.net/g/[gallery_id]/[page_number]/
 * 
 * These are single-gallery "chapters" with many pages.
 * Uses puppeteer-extra with stealth plugin for Cloudflare bypass.
 * Page-by-page navigation (not scroll-based), so does NOT use chapter-images feature.
 */
export class NhentaiScraper extends BaseScraper {
  get websiteName() { return SITE; }
  get urlPatterns() { return ['nhentai.net/g/']; }
  get supportsSession() { return true; }
  get siteUrl() { return `${BASE_URL}/`; }
  get sessionCookieNames() { return ['cf_clearance', 'age_verified']; }

  async isAssistedChallengeVisible(page) {
    return (await hasCloudflareChallenge(page)) || (await hasAgeGate(page));
  }

  async isAssistedPageReady(page) {
    return hasNhentaiContent(page);
  }

  async checkAccess() {
    const { page, close } = await openNhentaiPage(this);
    try {
      const { session } = await prepareNhentaiPage(page);
      await page.goto(this.siteUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      const cfPassed = await waitForCloudflare(page, { maxWait: 15000 });
      if (!cfPassed || await hasCloudflareChallenge(page)) {
        return { ok: false, blocked: true };
      }
      await ensureAgeConfirmed(page, { waitSelector: '.gallery' });
      if (await hasCloudflareChallenge(page)) {
        return { ok: false, blocked: true };
      }
      if (session) {
        refreshSiteSession(SITE, await page.cookies());
      }
      clearChallenge(SITE);
      return { ok: true };
    } catch (err) {
      return { ok: false, blocked: isChallengeError(err), error: err.message };
    } finally {
      await close();
    }
  }

  getGalleryId(url) {
    const match = url.match(/\/g\/(\d+)/);
    return match ? match[1] : null;
  }

  async getMangaInfo(url, options = {}) {
    if (options.signal?.aborted) {
      throw new Error('Aborted');
    }

    const { page, close } = await openNhentaiPage(this);

    const abortHandler = () => {
      console.log(`  [nhentai] Abort signal received for getMangaInfo. Closing page...`);
      close().catch(() => {});
    };

    if (options.signal) {
      options.signal.addEventListener('abort', abortHandler);
    }

    try {
      const galleryId = this.getGalleryId(url);
      if (!galleryId) throw new Error('Invalid nhentai URL - could not extract gallery ID');

      const { session } = await prepareNhentaiPage(page);
      console.log(`  Navigating to: ${url}`);
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await settleNhentaiPage(page, session, url, {
        delayFn: () => this.randomDelay(2000, 3000),
        waitSelector: '#info h1, #info h2, .title'
      });
      await this.randomDelay(1000, 2000);

      if (options.signal?.aborted) {
        throw new Error('Aborted');
      }

      const info = await page.evaluate(() => {
        const titleEl = document.querySelector('#info h1, #info h2, .title');
        const title = titleEl ? titleEl.textContent.trim() : 'Unknown Title';

        const coverEl = document.querySelector('#cover img, .cover img');
        let cover = null;
        if (coverEl) cover = coverEl.getAttribute('data-src') || coverEl.src;

        let pageCount = 1;
        const pageTags = document.querySelectorAll('.tag-container');
        for (const pt of pageTags) {
          if (pt.textContent.includes('Pages:')) {
             const nameEl = pt.querySelector('.name');
             if (nameEl) pageCount = parseInt(nameEl.textContent) || 1;
             break;
          }
        }

        const artists = [];
        const artistTags = document.querySelectorAll('a[href*="/artist/"] .name, .tag-container:has(a[href*="/artist/"]) .name');
        artistTags.forEach(el => {
          const name = el.textContent.trim();
          if (name && !artists.includes(name)) artists.push(name);
        });
        if (artists.length === 0) {
          document.querySelectorAll('.tag-container').forEach(container => {
            const label = container.querySelector('.tags, span');
            if (label && label.textContent.toLowerCase().includes('artist')) {
              container.querySelectorAll('.tag .name').forEach(tag => {
                const name = tag.textContent.trim();
                if (name && !artists.includes(name)) artists.push(name);
              });
            }
          });
        }

        const allTags = [];
        document.querySelectorAll('.tag-container .tag .name').forEach(el => {
          allTags.push(el.textContent.trim());
        });

        const thumbs = Array.from(document.querySelectorAll('.gallerythumb img'))
          .map(img => img.getAttribute('data-src') || img.src)
          .filter(src => src && src.includes('nhentai.net'));

        const hasNext = Boolean(document.querySelector('.pagination a.next'));

        return { title, cover, pageCount, artists, tags: allTags, thumbs, hasNext };
      });

      if (!info.hasNext && info.thumbs.length > 0) {
        const byPage = new Map();
        thumbsToFullImageUrls(info.thumbs, byPage);
        if (byPage.size >= info.pageCount) {
          const images = [...byPage.entries()]
            .sort((a, b) => a[0] - b[0])
            .map(([, imgUrl]) => imgUrl);
          cacheGalleryUrls(galleryId, { galleryId, title: info.title, pageCount: info.pageCount, images });
        }
      }

      console.log(`  Title: ${info.title}`);
      console.log(`  Gallery ID: ${galleryId}`);
      console.log(`  Pages: ${info.pageCount}`);
      console.log(`  Artists: ${info.artists.join(', ') || 'Unknown'}`);

      return {
        url, title: info.title, displayId: galleryId,
        website: this.websiteName, cover: info.cover,
        description: '', artists: info.artists,
        totalChapters: 1, uniqueChapters: 1,
        chapters: [{ number: 1, title: info.title, url, pageCount: info.pageCount }],
        duplicateChapters: [], pageCount: info.pageCount
      };
    } finally {
      if (options.signal) {
        options.signal.removeEventListener('abort', abortHandler);
      }
      await close();
    }
  }

  async getChapterImages(chapterUrl) {
    const galleryId = this.getGalleryId(chapterUrl) || chapterUrl;
    if (!galleryId) throw new Error('Invalid nhentai URL');

    // Derive full-resolution image URLs from the gallery overview in a single
    // page load. Navigating the per-page reader (one request per page) gets
    // HTTP 429 rate-limited partway through large galleries, leaving pages
    // missing. The derived i*.nhentai.net URLs are the same full-res files the
    // reader serves.
    const { images, pageCount } = await this.getGalleryImageUrls(galleryId);

    if (images.length === 0) throw new Error('Could not extract any images');
    console.log(`  Found ${images.length}/${pageCount || images.length} images`);
    if (pageCount && images.length < pageCount) {
      throw new Error(`Failed to fetch ${pageCount - images.length} images (got ${images.length}/${pageCount})`);
    }

    return images.map((url, i) => ({ index: i + 1, url }));
  }

  // Stream chapter images one by one using an async generator.
  // Derives full-res URLs from the gallery overview in a single page load to
  // avoid the per-page reader 429 rate-limiting that left galleries incomplete.
  async *streamChapterImages(chapterUrl, options = {}) {
    if (options.signal?.aborted) throw new Error('Aborted');

    const galleryId = this.getGalleryId(chapterUrl) || chapterUrl; // Allow passing galleryId directly
    if (!galleryId) throw new Error('Invalid nhentai URL');

    console.log(`  [Stream] Fetching images for gallery ${galleryId}...`);

    let images, title, pageCount;
    try {
      ({ images, title, pageCount } = await this.getGalleryImageUrls(galleryId, { signal: options.signal }));
    } catch (err) {
      // A client-initiated abort tears the browser down mid-navigation, which
      // surfaces as a puppeteer "frame detached" error — not a real failure.
      if (options.signal?.aborted) return;
      throw err;
    }

    if (options.signal?.aborted) return;
    if (images.length === 0) throw new Error('Could not extract any images');

    yield { type: 'metadata', pageCount: pageCount || images.length, title };

    for (let i = 0; i < images.length; i++) {
      if (options.signal?.aborted) {
        console.log(`  [Stream] Client aborted stream for gallery ${galleryId}.`);
        break;
      }
      yield { type: 'image', index: i + 1, url: images[i] };
    }
  }

  // ==================== SEARCH & BROWSE ====================

  get supportsSearch() { return true; }
  get supportsBrowse() { return true; }

  get browseOptions() {
    return {
      sorts: [
        { value: 'popular-today', label: 'Popular today' },
        { value: 'popular-week', label: 'Popular this week' },
        { value: 'popular', label: 'Popular all time' },
        { value: 'date', label: 'Latest' }
      ],
      defaultSort: 'popular-today',
      defaultQuery: 'english',
      queryLabel: 'Query / tags',
      queryPlaceholder: 'e.g. english, parody, etc.'
    };
  }

  /**
   * Search for galleries by query
   */
  async search(query) {
    // Search is effectively a browse by popular with a text query
    const data = await this.browse('popular', 1, query);
    return data.results.map(r => ({
      title: r.title,
      url: r.url,
      cover: r.cover,
      chapterCount: 1 // nhentai is single gallery
    }));
  }
  /**
   * Browse nhentai search results with sort & pagination.
   * @param {string} sort - One of: 'date', 'popular-today', 'popular-week', 'popular'
   * @param {number} page - Page number (1-based)
   * @param {string} query - Search query (default: 'english')
   * @returns {{ results: Array, totalPages: number, currentPage: number }}
   */
  async browse(sort = 'popular-today', page = 1, query = 'english', refresh = false, options = {}) {
    const { browse } = await import('../features/browse.js');
    let session = null;

    return browse(this, sort, page, query, {
      cacheTtl: 24 * 60 * 60 * 1000, // 24 hour cache per sort/query/page combo
      buildBrowseUrl: (s, p, q) => `https://nhentai.net/search/?q=${encodeURIComponent(q)}&sort=${s}&page=${p}`,
      setupPage: async (p) => { ({ session } = await prepareNhentaiPage(p)); },
      waitForResults: async (p) => {
        await settleNhentaiPage(p, session, p.url(), {
          delayFn: () => this.randomDelay(2000, 3000),
          waitSelector: '.gallery'
        });
      },
      extractResults: async (p) => {
        return await p.evaluate(() => {
          const results = [];
          const galleries = document.querySelectorAll('.gallery');

          galleries.forEach(gallery => {
            const linkEl = gallery.querySelector('a');
            const imgEl = gallery.querySelector('img');
            const captionEl = gallery.querySelector('.caption');

            if (!linkEl) return;

            const href = linkEl.getAttribute('href') || '';
            const galleryIdMatch = href.match(/\/g\/(\d+)\//);
            if (!galleryIdMatch) return;

            // Get cover - prefer data-src (lazy loaded) over src
            let cover = null;
            if (imgEl) {
              cover = imgEl.getAttribute('data-src') || imgEl.src;
            }

            results.push({
              galleryId: galleryIdMatch[1],
              title: captionEl ? captionEl.textContent.trim() : 'Unknown',
              cover,
              url: `https://nhentai.net${href}`
            });
          });

          // Get total pages
          const lastPageLink = document.querySelector('.pagination a.last');
          let totalPages = 1;
          if (lastPageLink) {
             const href = lastPageLink.getAttribute('href');
             const pageMatch = href.match(/page=(\d+)/);
             if (pageMatch) totalPages = parseInt(pageMatch[1]);
          } else {
             // Maybe we're on the last page or only one page
             const currentPageEl = document.querySelector('.pagination .current');
             if (currentPageEl) totalPages = parseInt(currentPageEl.textContent);
          }


        return { results, totalPages };
        });
      }
    }, refresh, options);
  }

  /**
   * Get all image URLs for a gallery (for inline viewing without download).
   * @param {string} galleryId - The nhentai gallery ID
   * @returns {{ images: string[], title: string, pageCount: number }}
   */
  async getGalleryImageUrls(galleryId, options = {}) {
    if (options.signal?.aborted) throw new Error('Aborted');

    const cached = GALLERY_URL_CACHE.get(galleryId);
    if (cached && Date.now() - cached.ts < GALLERY_URL_CACHE_TTL) {
      console.log(`  [nhentai] Gallery ${galleryId}: served ${cached.data.images.length} image URLs from cache`);
      return cached.data;
    }

    const { page, close } = await openNhentaiPage(this);

    // Tear the browser down immediately if the caller aborts (e.g. the reader
    // is closed mid-fetch) instead of waiting for navigation to finish.
    const abortHandler = () => {
      console.log(`  [nhentai] Abort received for gallery ${galleryId}. Closing page...`);
      close().catch(() => {});
    };
    if (options.signal) options.signal.addEventListener('abort', abortHandler);

    try {
      const { session } = await prepareNhentaiPage(page);
      console.log(`  [nhentai] Fast fetching images for gallery ${galleryId} via thumbnails...`);

      let totalPages = 1;
      let title = 'Unknown';
      // Dedup by page number — nhentai usually serves every thumbnail on one
      // page, so a pagination "next" widget (if present) can re-serve the same
      // thumbs. Keying by page number prevents duplicates and runaway looping.
      const byPage = new Map(); // page number -> thumbnail URL
      let currentPage = 1;
      let hasMoreThumbPages = true;
      const MAX_THUMB_PAGES = 30; // safety cap against an unbounded "next" link

      while (hasMoreThumbPages && currentPage <= MAX_THUMB_PAGES) {
         if (options.signal?.aborted) throw new Error('Aborted');
         const galleryUrl = currentPage === 1
           ? `${BASE_URL}/g/${galleryId}/`
           : `${BASE_URL}/g/${galleryId}/?page=${currentPage}`;
         await page.goto(galleryUrl, {
           waitUntil: 'domcontentloaded', timeout: 60000
         });
         await settleNhentaiPage(page, session, galleryUrl, {
           delayFn: () => this.randomDelay(2000, 3000),
           waitSelector: '.gallerythumb img'
         });

         const data = await page.evaluate(() => {
           // On first page load, get total pages and title
           let pCount = 1;
           const pageTags = document.querySelectorAll('.tag-container');
           for (const pt of pageTags) {
             if (pt.textContent.includes('Pages:')) {
                const nameEl = pt.querySelector('.name');
                if (nameEl) pCount = parseInt(nameEl.textContent) || 1;
                break;
             }
           }
           
           const infoLink = document.querySelector('a#info');
           const titleEl = infoLink || document.querySelector('h1');
           const t = titleEl ? titleEl.textContent.trim() : 'Unknown';
           
           // Get thumbnails
           const thumbs = Array.from(document.querySelectorAll('.gallerythumb img'))
               .map(img => img.getAttribute('data-src') || img.src)
               .filter(src => src && src.includes('nhentai.net'));
               
           // Check if there's a next pagination link for thumbs
           const nextBtn = document.querySelector('.pagination a.next');
           const hasNext = !!nextBtn;

           return { pageCount: pCount, title: t, thumbs, hasNext };
         });

         if (data.thumbs.length < data.pageCount) {
           const clickedShowAll = await page.evaluate(() => {
             const btn = Array.from(document.querySelectorAll('#show-all-images-container button'))
               .find((b) => /show all/i.test(b.textContent || ''));
             if (!btn || getComputedStyle(btn).display === 'none') return false;
             btn.click();
             return true;
           }).catch(() => false);
           if (clickedShowAll) {
             await new Promise((r) => setTimeout(r, 800));
             data.thumbs = await page.evaluate(() => (
               Array.from(document.querySelectorAll('.gallerythumb img'))
                 .map((img) => img.getAttribute('data-src') || img.src)
                 .filter((src) => src && src.includes('nhentai.net'))
             ));
           }
         }

         if (currentPage === 1) {
            totalPages = data.pageCount;
            title = data.title;
         }

         // Convert each thumbnail to its full-resolution URL, keyed by page.
         // Thumbnail: https://t3.nhentai.net/galleries/{mediaId}/{n}t.{ext}
         //   (nhentai sometimes serves a doubled extension, e.g. {n}t.webp.webp)
         // Full:      https://i3.nhentai.net/galleries/{mediaId}/{n}.{ext}
         const addedThisPage = thumbsToFullImageUrls(data.thumbs, byPage);

         // Stop if this page contributed no new thumbnails (e.g. nhentai
         // re-served the same single-page grid) to avoid duplicate looping.
         hasMoreThumbPages = data.hasNext && addedThisPage > 0;
         currentPage++;

         if (hasMoreThumbPages) {
            await this.randomDelay(500, 1000);
         }
      }

      if (byPage.size === 0) {
        throw new Error('Could not extract thumbnails');
      }

      const images = [...byPage.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([, url]) => url);

      console.log(`  [nhentai] Gallery ${galleryId}: Extracted ${images.length} full image URLs`);

      const result = { galleryId, title, pageCount: totalPages, images };

      // Cache (immutable URLs); evict oldest entry if over capacity.
      cacheGalleryUrls(galleryId, result);

      return result;
    } finally {
      if (options.signal) options.signal.removeEventListener('abort', abortHandler);
      await close();
    }
  }
}

export default NhentaiScraper;
