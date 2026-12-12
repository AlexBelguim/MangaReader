import express from 'express';
import fs from 'fs-extra';
import path from 'path';
import { scraperFactory } from '../scrapers/index.js';
import { CONFIG } from '../config.js';
import { fetchPublicImage, ProxyRefused } from '../scrapers/util/safe-image-fetch.js';

const router = express.Router();

// Search cover cache directory
const SEARCH_CACHE_DIR = path.join(CONFIG.dataDir, 'covers', 'search-cache');

/**
 * Download a cover image to the search cache directory
 * Returns the local URL path or null on failure
 */
async function cacheSearchCover(coverUrl, index) {
  if (!coverUrl) return null;

  try {
    let fullUrl = coverUrl;
    if (coverUrl.startsWith('//')) fullUrl = 'https:' + coverUrl;

    // Determine file extension from URL
    const urlPath = new URL(fullUrl).pathname.toLowerCase();
    let ext = '.jpg';
    if (urlPath.includes('.png')) ext = '.png';
    else if (urlPath.includes('.webp')) ext = '.webp';
    else if (urlPath.includes('.gif')) ext = '.gif';

    const fileName = `search_${index}${ext}`;
    const filePath = path.join(SEARCH_CACHE_DIR, fileName);

    // Use the parent site as referer, not the CDN host
    // e.g. for static.comix.li images, referer should be comix.li
    const urlObj = new URL(fullUrl);
    const hostParts = urlObj.hostname.split('.');
    const parentDomain = hostParts.length > 2 
      ? hostParts.slice(-2).join('.') 
      : urlObj.hostname;
    const referer = `https://${parentDomain}/`;

    const response = await fetch(fullUrl, {
      headers: {
        'Referer': referer,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) return null;

    const buffer = Buffer.from(await response.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    return `/covers/search-cache/${fileName}?t=${Date.now()}`;
  } catch (e) {
    return null;
  }
}

/**
 * Clear all cached search covers
 */
async function clearSearchCache() {
  try {
    if (await fs.pathExists(SEARCH_CACHE_DIR)) {
      await fs.emptyDir(SEARCH_CACHE_DIR);
    }
  } catch (e) {
    console.warn('[API] Failed to clear search cache:', e.message);
  }
}

/**
 * @route GET /api/scrapers/search
 * @desc Search across scrapers for manga titles
 * @access Public/Private
 */
router.get('/search', async (req, res) => {
  try {
    const query = req.query.q;
    const targetScraper = req.query.scraper || 'all';
    
    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    console.log(`[API] Scraper search for: "${query}" (Target: ${targetScraper})`);
    
    // Clear previous search cover cache
    await clearSearchCache();
    await fs.ensureDir(SEARCH_CACHE_DIR);
    
    let results = [];
    
    if (targetScraper === 'all') {
      results = await scraperFactory.searchAll(query);
    } else {
      const scraper = scraperFactory.getScraperForUrl(targetScraper);
      // Fallback: if they just provided the name instead of a URL
      const actualScraper = scraper || scraperFactory.scrapers.find(s => s.websiteName === targetScraper);
      
      if (!actualScraper) {
        return res.status(404).json({ error: `Scraper not found: ${targetScraper}` });
      }
      
      if (!actualScraper.supportsSearch) {
        return res.status(400).json({ error: `Scraper does not support search: ${targetScraper}` });
      }
      
      const rawResults = await actualScraper.search(query);
      results = rawResults.map(r => ({ ...r, website: actualScraper.websiteName }));
    }
    
    // Merge the sites' lists by each site's own relevance rank (first hits
    // of every site first), with chapter count as the tiebreak. Sorting by
    // count alone buried sites whose listings carry no count at all.
    const rankWithinSite = new Map();
    const rankOf = new Map();
    for (const r of results) {
      const n = rankWithinSite.get(r.website) || 0;
      rankOf.set(r, n);
      rankWithinSite.set(r.website, n + 1);
    }
    results.sort((a, b) => rankOf.get(a) - rankOf.get(b) || (b.chapterCount || 0) - (a.chapterCount || 0));
    
    // Download covers in parallel for results that don't already have local paths
    // (comix scraper captures covers directly via Puppeteer screenshots)
    const needsDownload = results.filter(r => r.cover && !r.cover.startsWith('/covers/'));
    if (needsDownload.length > 0) {
      console.log(`[API] Caching ${needsDownload.length} search cover images...`);
      await Promise.all(results.map(async (result, i) => {
        if (result.cover && !result.cover.startsWith('/covers/')) {
          const localPath = await cacheSearchCover(result.cover, i);
          if (localPath) {
            result.cover = localPath;
          }
        }
      }));
    } else {
      console.log(`[API] All ${results.length} covers already cached locally`);
    }
    
    res.json({
      success: true,
      query,
      targetScraper,
      count: results.length,
      results
    });
  } catch (error) {
    console.error('[API] Scraper search error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * @route GET /api/scrapers/list
 * @desc Get list of all available scrapers and if they support search
 */
router.get('/list', (req, res) => {
  try {
    const list = scraperFactory.scrapers.map(s => ({
      name: s.websiteName,
      supportsSearch: s.supportsSearch,
      supportsBrowse: s.supportsBrowse,
      supportsSession: s.supportsSession === true,
      browseOptions: s.supportsBrowse ? s.browseOptions : null,
      urlPatterns: s.urlPatterns
    }));
    
    res.json({ success: true, scrapers: list });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @route GET /api/scrapers/proxy-cover
 * @desc Proxy external cover images to bypass hotlink protection
 */
router.get('/proxy-cover', async (req, res) => {
  // Unauthenticated (used from <img> tags), so it only ever fetches images
  // from public addresses - never the server's LAN or localhost.
  try {
    const imageUrl = req.query.url;
    if (typeof imageUrl !== 'string' || !imageUrl) return res.status(400).send('Missing url');

    const { contentType, body } = await fetchPublicImage(imageUrl);
    res.setHeader('Content-Type', contentType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(body);
  } catch (e) {
    if (e instanceof ProxyRefused) return res.status(e.status).send(e.message);
    res.status(502).send('Proxy error');
  }
});

/**
 * @route GET /api/scrapers/browse
 * @desc Browse scraper results with sorting and pagination
 */
router.get('/browse', async (req, res) => {
  try {
    const targetScraper = req.query.scraper;
    const query = req.query.q || '';
    const sort = req.query.sort || 'popular';
    const page = parseInt(req.query.page) || 1;
    const refresh = req.query.refresh === 'true';
    
    if (!targetScraper) {
      return res.status(400).json({ error: 'Scraper is required' });
    }
    
    const scraper = scraperFactory.getScraperForUrl(targetScraper) || 
                    scraperFactory.scrapers.find(s => s.websiteName === targetScraper);
                    
    if (!scraper) {
      return res.status(404).json({ error: `Scraper not found: ${targetScraper}` });
    }
    
    // Check if it has browse method or supportsBrowse getter
    if (!scraper.browse) {
      return res.status(400).json({ error: `Scraper does not support browse: ${targetScraper}` });
    }
    
    const abortController = new AbortController();
    req.on('close', () => {
      abortController.abort();
    });

    const data = await scraper.browse(sort, page, query, refresh, { signal: abortController.signal });
    
    // Download covers in parallel if necessary
    const needsDownload = data.results.filter(r => r.cover && !r.cover.startsWith('/covers/'));
    if (needsDownload.length > 0) {
      await Promise.all(data.results.map(async (result, i) => {
        if (result.cover && !result.cover.startsWith('/covers/')) {
          // Use offset to avoid collisions across pages
          const localPath = await cacheSearchCover(result.cover, i + (page * 50)); 
          if (localPath) {
            result.cover = localPath;
          }
        }
      }));
    }
    
    res.json({
      success: true,
      scraper: targetScraper,
      ...data
    });
  } catch (error) {
    console.error('[API] Scraper browse error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * @route GET /api/scrapers/info
 * @desc Get manga info without saving
 */
router.get('/info', async (req, res) => {
  try {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).json({ error: 'URL is required' });
    
    const scraper = scraperFactory.getScraperForUrl(targetUrl);
    if (!scraper) return res.status(404).json({ error: 'No scraper found for URL' });
    
    const abortController = new AbortController();
    req.on('close', () => {
      abortController.abort();
    });

    // `brief=1`: the info panel wants the title page only, not a full walk
    // of every chapter page (see BaseScraper.getMangaInfo).
    const brief = req.query.brief === '1' || req.query.brief === 'true';
    const info = await scraper.getMangaInfo(targetUrl, { signal: abortController.signal, brief });
    res.json({ success: true, info });
  } catch (error) {
    console.error('[API] Scraper info error:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * @route GET /api/scrapers/preview-images-stream
 * @desc Stream image URLs directly from source without downloading (SSE)
 */
router.get('/preview-images-stream', async (req, res) => {
  try {
    const galleryId = req.query.galleryId; // for nhentai
    const url = req.query.url; // for other generic scrapers
    const targetScraper = req.query.scraper;

    let scraper;
    if (targetScraper) {
      scraper = scraperFactory.scrapers.find(s => s.websiteName === targetScraper);
    } else if (url) {
      scraper = scraperFactory.getScraperForUrl(url);
    }

    if (!scraper) return res.status(404).json({ error: 'No scraper found' });

    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });

    let clientGone = false;
    req.on('close', () => { clientGone = true; });

    if (scraper.streamChapterImages) {
       // Use the scraper's native streaming generator
       const urlToStream = (scraper.websiteName === 'nhentai.net') ? (galleryId || url) : url;
       const abortController = new AbortController();
       req.on('close', () => {
         abortController.abort();
       });
       for await (const chunk of scraper.streamChapterImages(urlToStream, { signal: abortController.signal })) {
          if (clientGone) break;
          res.write(`data: ${JSON.stringify(chunk)}\n\n`);
       }
    } else if (url && scraper.getChapterImages) {
       const images = await scraper.getChapterImages(url);
       if (!clientGone) res.write(`data: ${JSON.stringify({ type: 'metadata', pageCount: images.length, title: 'Preview' })}\n\n`);
       for (const img of images) {
          if (clientGone) break;
          res.write(`data: ${JSON.stringify({ type: 'image', index: img.index || images.indexOf(img)+1, url: img.url })}\n\n`);
       }
    } else {
       throw new Error('This scraper does not support preview streaming');
    }

    if (!clientGone && !res.writableEnded) {
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
      res.end();
    }
  } catch (error) {
    console.error('[API] Scraper preview stream error:', error);
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify({ type: 'error', message: error.message })}\n\n`);
      res.end();
    }
  }
});

export default router;
