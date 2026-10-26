import fs from 'fs-extra';
import path from 'path';
import https from 'https';
import http from 'http';
import AdmZip from 'adm-zip';
import sharp from 'sharp';
import { CONFIG } from './config.js';
import { getDb } from './db/connection.js';

class Downloader {
  constructor() {
    this.downloadsDir = CONFIG.downloadsDir;
  }

  async ensureDir(dirPath) {
    await fs.ensureDir(dirPath);
  }

  sanitizeFileName(name) {
    // Remove or replace invalid characters for file names
    return name
      .replace(/[<>:"/\\|?*]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .substring(0, 200); // Limit length
  }

  getMangaDir(mangaTitle, alias = null) {
    const folderName = this.sanitizeFileName(alias || mangaTitle);
    return path.join(this.downloadsDir, folderName);
  }

  // True when another bookmark (any user) resolves to the same on-disk
  // folder. Folders are shared by design — two users tracking the same manga
  // dedupe onto one directory — so the folder may only be deleted when the
  // last bookmark pointing at it goes away.
  isMangaDirShared(mangaTitle, alias = null, excludeBookmarkId = null) {
    const db = getDb();
    const dir = this.getMangaDir(mangaTitle, alias);
    return db.prepare('SELECT id, title, alias FROM bookmarks').all()
      .some(b => b.id !== excludeBookmarkId && this.getMangaDir(b.title, b.alias) === dir);
  }

  getChapterDir(mangaTitle, chapterNumber, alias = null, version = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);
    let chapterFolder = `Chapter ${String(chapterNumber).padStart(5, '0')}`;
    if (version) {
      chapterFolder += ` v${version}`;
    }
    return path.join(mangaDir, chapterFolder);
  }

  // Get version number for a chapter based on URL hash
  getVersionFromUrl(url) {
    // Create a short hash from URL to identify version
    let hash = 0;
    for (let i = 0; i < url.length; i++) {
      const char = url.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(36).substring(0, 4);
  }

  // Resolve the version folder token for a chapter URL. Migrated local URLs
  // ("local://<id>/chapter-<num>-v<token>") embed the token of the original
  // remote URL, so the hash of the local URL itself would never match the
  // on-disk folder — honor the explicit token instead.
  getVersionTokenFromUrl(url) {
    if (!url) return null;
    const explicit = url.startsWith('local://') && url.match(/-v([a-z0-9]+)$/i);
    return explicit ? explicit[1] : this.getVersionFromUrl(url);
  }

  // Pair on-disk folders of one chapter with the version URLs the DB says
  // are downloaded. A " vXXXX" folder matches the URL whose token is XXXX;
  // the unversioned base folder belongs to the downloaded URL that has no
  // versioned folder of its own (it was the first download). Folders that
  // match nothing come back with url: null - leftovers from partial or
  // deleted downloads that the UI should offer to remove.
  matchFoldersToUrls(folders, urls) {
    const urlList = Array.isArray(urls) ? urls : (urls ? [urls] : []);
    const tokenOf = new Map(urlList.map(u => [u, this.getVersionTokenFromUrl(u)]));
    const claimed = new Set();
    const result = folders.map(f => {
      let url = null;
      if (f.version) {
        url = urlList.find(u => tokenOf.get(u) === f.version) || null;
      }
      if (url) claimed.add(url);
      return { folder: f.folder, imageCount: f.imageCount, isVersioned: f.isVersioned, version: f.version, url };
    });
    const base = result.find(r => !r.isVersioned);
    if (base) {
      const owner = urlList.find(u => !claimed.has(u) && !folders.some(f => f.version === tokenOf.get(u)));
      if (owner) base.url = owner;
    }
    return result;
  }

  // Remove every folder of a chapter (base and versioned alike)
  async deleteAllChapterFolders(mangaTitle, chapterNumber, alias = null) {
    const versions = await this.getExistingVersions(mangaTitle, chapterNumber, alias);
    for (const v of versions) await fs.remove(v.path);
    return versions.length;
  }

  // Delete one chapter folder by name. Only folders that getExistingVersions
  // reports for that chapter are accepted, so this can never reach outside
  // the chapter's own folders.
  async deleteChapterFolder(mangaTitle, chapterNumber, alias, folderName) {
    const versions = await this.getExistingVersions(mangaTitle, chapterNumber, alias);
    const target = versions.find(v => v.folder === folderName);
    if (!target) return { success: false, message: 'Folder not found for this chapter' };
    try {
      await fs.remove(target.path);
      return { success: true, message: `Deleted ${folderName}` };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  // Every chapter folder of a manga in one directory walk, grouped by
  // chapter number: { [number]: [{ folder, imageCount, version, isVersioned }] }.
  async getChapterFolders(mangaTitle, alias = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);
    const byChapter = {};
    if (!await fs.pathExists(mangaDir)) return byChapter;

    const entries = await fs.readdir(mangaDir, { withFileTypes: true });
    await Promise.all(entries.map(async (entry) => {
      if (!entry.isDirectory() || !entry.name.startsWith('Chapter')) return;
      const match = entry.name.match(/^Chapter\s*(\d+(?:\.\d+)?)/i);
      if (!match) return;
      const number = parseFloat(match[1]);
      let imageCount = 0;
      try {
        const files = await fs.readdir(path.join(mangaDir, entry.name));
        imageCount = files.filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f)).length;
      } catch (e) { /* unreadable folder counts as empty */ }
      const versionMatch = entry.name.match(/ v([a-z0-9]+)$/i);
      if (!byChapter[number]) byChapter[number] = [];
      byChapter[number].push({
        folder: entry.name,
        imageCount,
        version: versionMatch ? versionMatch[1] : null,
        isVersioned: entry.name.includes(' v')
      });
    }));
    for (const list of Object.values(byChapter)) list.sort((a, b) => a.folder.localeCompare(b.folder));
    return byChapter;
  }

  // Find existing version folders for a chapter
  async getExistingVersions(mangaTitle, chapterNumber, alias = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);
    const chapterPrefix = `Chapter ${String(chapterNumber).padStart(5, '0')}`;

    if (!await fs.pathExists(mangaDir)) {
      return [];
    }

    const entries = await fs.readdir(mangaDir, { withFileTypes: true });
    const versions = [];

    for (const entry of entries) {
      if (entry.isDirectory() && entry.name.startsWith(chapterPrefix)) {
        const versionPath = path.join(mangaDir, entry.name);
        // Count image files in this version
        const files = await fs.readdir(versionPath);
        const imageCount = files.filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f)).length;

        // Extract version string from folder name (e.g., "Chapter 00001 v1a2b" -> "1a2b")
        const versionMatch = entry.name.match(/ v([a-z0-9]+)$/i);
        const version = versionMatch ? versionMatch[1] : null;

        versions.push({
          folder: entry.name,
          path: versionPath,
          isVersioned: entry.name.includes(' v'),
          version: version,
          imageCount
        });
      }
    }

    // readdir order is filesystem-dependent (arbitrary on SMB/CIFS mounts).
    // Sort so every caller that picks "the first folder" agrees: the
    // unversioned base folder sorts before its " vXXXX" siblings.
    versions.sort((a, b) => a.folder.localeCompare(b.folder));
    return versions;
  }

  // `customHeaders` override the defaults; a header set to null is not sent
  // at all (an image host may refuse requests that carry any Referer).
  // On a 403 the request is tried once more without the Referer, since
  // hotlink protection is the usual reason an image that loads in the
  // browser is refused here.
  async downloadImage(url, filePath, customHeaders = null, redirectsLeft = 5, retriedWithoutReferer = false) {
    if (url.startsWith('data:')) {
      const match = url.match(/^data:([^;]+);base64,(.+)$/);
      if (!match) {
        return Promise.reject(new Error('Invalid base64 data URL'));
      }
      const data = Buffer.from(match[2], 'base64');
      return fs.writeFile(filePath, data).then(() => filePath);
    }

    // Handle protocol-relative URLs
    let fullUrl = url;
    if (url.startsWith('//')) {
      fullUrl = 'https:' + url;
    }

    return new Promise((resolve, reject) => {
      const protocol = fullUrl.startsWith('https') ? https : http;

      const defaultHeaders = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': new URL(fullUrl).origin,
        'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8'
      };

      const headers = customHeaders ? { ...defaultHeaders, ...customHeaders } : { ...defaultHeaders };
      for (const name of Object.keys(headers)) {
        if (headers[name] === null || headers[name] === undefined || headers[name] === '') delete headers[name];
      }

      const request = protocol.get(fullUrl, { headers }, (response) => {
        // Handle redirects
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          if (redirectsLeft <= 0) {
            reject(new Error('Too many redirects'));
            return;
          }
          let next;
          try {
            next = new URL(response.headers.location, fullUrl);
          } catch (e) {
            reject(new Error(`Invalid redirect location: ${response.headers.location}`));
            return;
          }
          // The Cookie header was meant for the host we asked; a redirect to
          // another host (or down to plain http) must not carry it along.
          let nextHeaders = customHeaders;
          if (customHeaders && customHeaders.Cookie) {
            const from = new URL(fullUrl);
            const sameSite = next.hostname === from.hostname
              || next.hostname.endsWith('.' + from.hostname)
              || from.hostname.endsWith('.' + next.hostname);
            if (!sameSite || (from.protocol === 'https:' && next.protocol !== 'https:')) {
              nextHeaders = { ...customHeaders };
              delete nextHeaders.Cookie;
            }
          }
          response.resume();
          this.downloadImage(next.href, filePath, nextHeaders, redirectsLeft - 1, retriedWithoutReferer)
            .then(resolve)
            .catch(reject);
          return;
        }

        if (response.statusCode === 403 && headers.Referer && !retriedWithoutReferer) {
          response.resume();
          this.downloadImage(url, filePath, { ...(customHeaders || {}), Referer: null }, redirectsLeft, true)
            .then(resolve)
            .catch(reject);
          return;
        }

        if (response.statusCode !== 200) {
          response.resume();
          reject(new Error(`Failed to download: ${response.statusCode}`));
          return;
        }

        const fileStream = fs.createWriteStream(filePath);
        response.pipe(fileStream);

        fileStream.on('finish', () => {
          fileStream.close();
          resolve(filePath);
        });

        fileStream.on('error', (err) => {
          fs.unlink(filePath, () => { });
          reject(err);
        });
      });

      request.on('error', reject);
      request.setTimeout(30000, () => {
        request.destroy();
        reject(new Error('Download timeout'));
      });
    });
  }

  async downloadChapter(mangaTitle, chapterNumber, images, alias = null, onProgress = null, chapterUrl = null) {
    // Determine if we need versioning
    let version = null;

    if (chapterUrl) {
      // Check if there are existing downloads for this chapter. Only folders
      // that actually hold images count: an empty folder left behind by a
      // failed download (or a half-finished delete) must neither force a
      // version suffix nor make this version look "already downloaded".
      const existingVersions = (await this.getExistingVersions(mangaTitle, chapterNumber, alias))
        .filter(v => v.imageCount > 0);

      if (existingVersions.length > 0) {
        // There's already a download - use version suffix for new one
        version = this.getVersionTokenFromUrl(chapterUrl);

        // Check if this exact version already exists
        const versionFolder = `Chapter ${String(chapterNumber).padStart(5, '0')} v${version}`;
        const exists = existingVersions.some(v => v.folder === versionFolder);

        if (exists) {
          // Already downloaded this version
          return { success: 0, failed: 0, skipped: images.length, files: [], alreadyExists: true };
        }
      }
    }

    const chapterDir = this.getChapterDir(mangaTitle, chapterNumber, alias, version);
    await this.ensureDir(chapterDir);

    const results = {
      success: 0,
      failed: 0,
      skipped: 0,
      files: [],
      version: version
    };

    let fileIndex = 1;

    for (let i = 0; i < images.length; i++) {
      const image = images[i];
      const ext = this.getImageExtension(image.url);

      // Initial download path (temporary if we split)
      const rawFileName = `raw_${String(fileIndex).padStart(3, '0')}${ext}`;
      const rawFilePath = path.join(chapterDir, rawFileName);

      const finalFileNamePattern = `${String(fileIndex).padStart(3, '0')}`;
      const finalFilePath = path.join(chapterDir, `${finalFileNamePattern}${ext}`);

      // Check if the final expected file already exists (simplistic skip check)
      if (await fs.pathExists(finalFilePath)) {
        results.skipped++;
        results.files.push(finalFilePath);
        fileIndex++;
        if (onProgress) onProgress(image.index, images.length, 'skipped');
        continue;
      }

      try {
        // Image CDNs behind Cloudflare drop requests now and then; one bad
        // response should not cost the page. Three attempts with a short
        // backoff, no retry on a definite 404. A scraper whose image hosts
        // refuse a second fetch passes the bytes its browser received.
        let attempt = 0;
        if (image.data) await fs.writeFile(rawFilePath, image.data);
        while (!image.data) {
          try {
            await this.downloadImage(image.url, rawFilePath, image.headers || null);
            break;
          } catch (dlErr) {
            attempt++;
            const definite = /Failed to download: 404/.test(dlErr.message);
            if (definite || attempt >= 3) throw dlErr;
            await new Promise(r => setTimeout(r, 1500 * attempt));
          }
        }

        // Analyze image dimensions via buffer to prevent EBUSY locks on Windows
        const fileBuffer = await fs.readFile(rawFilePath);
        const metadata = await sharp(fileBuffer).metadata();
        const aspect = metadata.width / metadata.height;

        if (aspect > 1.2) {
          // It's a double spread, split it.
          //
          // Page ORDER depends on reading direction. Manga is read
          // right-to-left, so the RIGHT half is the earlier page; western
          // comics are the opposite. Always writing left-first (the previous
          // behaviour) makes every scraped spread read back-to-front in an
          // RTL reader. See CONFIG.readingDirection.
          const halfWidth = Math.floor(metadata.width / 2);
          const rtl = CONFIG.readingDirection === 'rtl';

          const firstPath = path.join(chapterDir, `${String(fileIndex).padStart(3, '0')}${ext}`);
          const secondPath = path.join(chapterDir, `${String(fileIndex + 1).padStart(3, '0')}${ext}`);

          const leftRegion = { left: 0, top: 0, width: halfWidth, height: metadata.height };
          const rightRegion = { left: halfWidth, top: 0, width: metadata.width - halfWidth, height: metadata.height };

          // Earlier page
          await sharp(fileBuffer)
            .extract(rtl ? rightRegion : leftRegion)
            .toFile(firstPath);

          // Later page
          await sharp(fileBuffer)
            .extract(rtl ? leftRegion : rightRegion)
            .toFile(secondPath);

          const leftPath = rtl ? secondPath : firstPath;
          const rightPath = rtl ? firstPath : secondPath;

          // Cleanup raw
          await fs.unlink(rawFilePath);

          results.success += 2; // Treat as 2 successful pieces
          results.files.push(leftPath, rightPath);
          fileIndex += 2;
        } else {
          // Normal image, just rename the raw file to final
          await fs.rename(rawFilePath, finalFilePath);
          results.success++;
          results.files.push(finalFilePath);
          fileIndex++;
        }

        if (onProgress) onProgress(image.index, images.length, 'success');

        // Small delay between downloads
        await new Promise(r => setTimeout(r, CONFIG.delays.betweenImages));
      } catch (error) {
        results.failed++;
        results.lastError = error.message;
        if (onProgress) onProgress(image.index, images.length, 'failed');
        console.error(`    Failed to download/process image ${image.index}: ${error.message}`);
        // Attempt cleanup of raw if failed during split
        try { if (await fs.pathExists(rawFilePath)) await fs.unlink(rawFilePath); } catch (e) { }
      }
    }

    if (results.success + results.skipped === 0) {
      // Nothing usable landed on disk. Remove the empty folder (it would make
      // the next attempt think this version already exists) and fail the task
      // so the caller never records the chapter as downloaded. Previously an
      // empty scrape/all-failed download was marked downloaded and the reader
      // then reported "Chapter not downloaded" for a chapter with a checkmark.
      try {
        if (!(await this._dirHasImages(chapterDir))) await fs.remove(chapterDir);
      } catch (e) { }
      throw new Error(images.length === 0
        ? 'No pages found for this chapter (the site returned no images)'
        : `All ${results.failed} pages failed to download (${results.lastError || 'unknown error'})`);
    }

    return results;
  }

  getImageExtension(url) {
    // Handle protocol-relative URLs
    let urlToParse = url;
    if (url.startsWith('//')) {
      urlToParse = 'https:' + url;
    }
    const urlPath = new URL(urlToParse).pathname.toLowerCase();
    if (urlPath.includes('.png')) return '.png';
    if (urlPath.includes('.gif')) return '.gif';
    if (urlPath.includes('.webp')) return '.webp';
    return '.jpg'; // Default to jpg
  }

  async getDownloadedChapters(mangaTitle, alias = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);

    if (!await fs.pathExists(mangaDir)) {
      return [];
    }

    const entries = await fs.readdir(mangaDir, { withFileTypes: true });
    const chapters = [];

    for (const entry of entries) {
      if (entry.isDirectory() && entry.name.startsWith('Chapter')) {
        const match = entry.name.match(/Chapter\s*(\d+(?:\.\d+)?)/i);
        if (match) {
          chapters.push(parseFloat(match[1]));
        }
      }
    }

    return chapters.sort((a, b) => a - b);
  }

  async isChapterDownloaded(mangaTitle, chapterNumber, alias = null, chapterUrl = null) {
    // If URL provided, check for that specific version
    if (chapterUrl) {
      const version = this.getVersionTokenFromUrl(chapterUrl);
      const versionedDir = this.getChapterDir(mangaTitle, chapterNumber, alias, version);
      if (await this._dirHasImages(versionedDir)) {
        return true;
      }
    }

    // Check base chapter dir
    const chapterDir = this.getChapterDir(mangaTitle, chapterNumber, alias);
    if (await this._dirHasImages(chapterDir)) {
      return true;
    }

    // Check any versioned folders
    const existingVersions = await this.getExistingVersions(mangaTitle, chapterNumber, alias);
    return existingVersions.length > 0;
  }

  async _dirHasImages(dir) {
    if (!await fs.pathExists(dir)) {
      return false;
    }
    const files = await fs.readdir(dir);
    return files.some(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f));
  }

  // Resolve the on-disk folder for a chapter. This is the single source of
  // truth for BOTH reading and page edits (swap/rotate/split/delete), so an
  // edit always lands in the folder that is on screen. Preference order:
  // the folder matching the version URL, then the unversioned base folder,
  // then any versioned folder. Only folders that contain images count, so an
  // empty leftover folder never shadows a real one.
  async resolveChapterDir(mangaTitle, chapterNumber, alias = null, chapterUrl = null) {
    if (chapterUrl) {
      const version = this.getVersionTokenFromUrl(chapterUrl);
      const versionedDir = this.getChapterDir(mangaTitle, chapterNumber, alias, version);
      if (await this._dirHasImages(versionedDir)) return versionedDir;
    }

    const baseDir = this.getChapterDir(mangaTitle, chapterNumber, alias);
    if (await this._dirHasImages(baseDir)) return baseDir;

    const existingVersions = await this.getExistingVersions(mangaTitle, chapterNumber, alias);
    const withImages = existingVersions.find(v => v.imageCount > 0);
    return withImages ? withImages.path : null;
  }

  // Get local chapter images for the reader
  async getLocalChapterImages(mangaTitle, chapterNumber, alias = null, chapterUrl = null) {
    const chapterDir = await this.resolveChapterDir(mangaTitle, chapterNumber, alias, chapterUrl);
    return chapterDir ? await this._getImagesFromDir(chapterDir) : null;
  }

  // Image files of a chapter folder in reading order (same order the reader uses)
  async _listImageFiles(chapterDir) {
    const files = await fs.readdir(chapterDir);
    return files
      .filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f))
      .sort((a, b) => parseInt(a.match(/^(\d+)/)?.[1] || '0') - parseInt(b.match(/^(\d+)/)?.[1] || '0'));
  }

  /**
   * Build one chapter folder out of several downloaded chapters, pages
   * renumbered in the given order (12.1's pages, then 12.2's, ...). Built in
   * a temp folder first so a failure leaves nothing half-made; only then is
   * the target folder swapped in. The target may be one of the sources
   * (12 + 12.5 -> 12): its old folder is replaced by the combined one.
   *
   * @param {Array<{ number: number, url?: string|null }>} sources - in page order
   * @returns {{ dir: string, pageCount: number, parts: Array<{ number: number, pages: number }> }}
   */
  async buildMergedChapter(mangaTitle, alias, sources, targetNumber) {
    const parts = [];
    for (const src of sources) {
      const dir = await this.resolveChapterDir(mangaTitle, src.number, alias, src.url || null);
      if (!dir) throw new Error(`Chapter ${src.number} has no downloaded pages`);
      const files = await this._listImageFiles(dir);
      if (files.length === 0) throw new Error(`Chapter ${src.number} has no downloaded pages`);
      parts.push({ number: src.number, dir, files });
    }

    const targetDir = this.getChapterDir(mangaTitle, targetNumber, alias);
    const isSource = parts.some(p => path.resolve(p.dir) === path.resolve(targetDir));
    if (!isSource && await this._dirHasImages(targetDir)) {
      throw new Error(`Chapter ${targetNumber} already has pages on disk; delete them first or pick another number`);
    }

    const tempDir = `${targetDir}.merging`;
    await fs.remove(tempDir);
    await fs.ensureDir(tempDir);
    let index = 0;
    for (const part of parts) {
      for (const file of part.files) {
        index++;
        await fs.copy(path.join(part.dir, file), path.join(tempDir, `${String(index).padStart(3, '0')}${path.extname(file).toLowerCase()}`));
      }
    }

    if (isSource) await fs.remove(targetDir);
    await fs.move(tempDir, targetDir, { overwrite: true });
    return { dir: targetDir, pageCount: index, parts: parts.map(p => ({ number: p.number, pages: p.files.length })) };
  }

  async getImagesFromDir(dir) { return this._getImagesFromDir(dir); }

  async _getImagesFromDir(chapterDir) {
    const files = await fs.readdir(chapterDir);
    const imageFiles = files
      .filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f))
      .sort((a, b) => {
        // Sort by number prefix
        const numA = parseInt(a.match(/^(\d+)/)?.[1] || '0');
        const numB = parseInt(b.match(/^(\d+)/)?.[1] || '0');
        return numA - numB;
      });

    if (imageFiles.length === 0) {
      return null;
    }

    const relativeChapterDir = path.relative(this.downloadsDir, chapterDir);

    // Version the URL by the file's mtime. A swap/rotate/split changes the
    // bytes behind an unchanged filename; without this the browser's in-memory
    // image cache kept showing the old page the next time the chapter was
    // opened in the same tab, so edits looked like they had not stuck.
    const results = [];
    for (let index = 0; index < imageFiles.length; index++) {
      const file = imageFiles[index];
      results.push({
        index: index + 1,
        url: `/downloads/${relativeChapterDir.replace(/\\/g, '/')}/${file}?v=${await this.fileVersion(path.join(chapterDir, file))}`,
        isLocal: true
      });
    }
    return results;
  }

  // Cache-busting token for an image URL: mtime in ms (0 if unreadable).
  async fileVersion(filePath) {
    try {
      const stat = await fs.stat(filePath);
      return Math.floor(stat.mtimeMs);
    } catch (e) {
      return 0;
    }
  }

  // Cover management
  getCoverDir(mangaTitle, alias = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);
    return path.join(mangaDir, 'covers');
  }

  async downloadCover(mangaTitle, coverUrl, alias = null) {
    if (!coverUrl) return null;

    // Handle protocol-relative URLs
    let fullCoverUrl = coverUrl;
    if (coverUrl.startsWith('//')) {
      fullCoverUrl = 'https:' + coverUrl;
    }

    const coverDir = this.getCoverDir(mangaTitle, alias);
    await this.ensureDir(coverDir);

    // Generate a unique filename based on URL hash and timestamp
    const urlHash = this.hashString(fullCoverUrl);
    const ext = this.getImageExtension(fullCoverUrl);
    const fileName = `cover_${urlHash}${ext}`;
    const filePath = path.join(coverDir, fileName);

    // Check if this exact cover already exists
    if (await fs.pathExists(filePath)) {
      return { path: filePath, isNew: false };
    }

    try {
      await this.downloadImage(fullCoverUrl, filePath);
      return { path: filePath, isNew: true };
    } catch (error) {
      console.error(`Failed to download cover: ${error.message}`);
      return null;
    }
  }

  hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(16).substring(0, 8);
  }

  async getCovers(mangaTitle, alias = null) {
    const coverDir = this.getCoverDir(mangaTitle, alias);

    if (!await fs.pathExists(coverDir)) {
      return [];
    }

    const files = await fs.readdir(coverDir);
    const covers = files
      .filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f))
      .map(f => ({
        filename: f,
        path: path.join(coverDir, f)
      }));

    // Sort by modification time (newest first)
    for (const cover of covers) {
      const stat = await fs.stat(cover.path);
      cover.mtime = stat.mtime;
    }

    return covers.sort((a, b) => b.mtime - a.mtime);
  }

  async setActiveCover(mangaTitle, coverFilename, alias = null) {
    const coverDir = this.getCoverDir(mangaTitle, alias);
    const activeFile = path.join(coverDir, 'active.txt');
    await fs.writeFile(activeFile, coverFilename);
    return true;
  }

  async getActiveCover(mangaTitle, alias = null) {
    const coverDir = this.getCoverDir(mangaTitle, alias);
    const activeFile = path.join(coverDir, 'active.txt');

    try {
      if (await fs.pathExists(activeFile)) {
        const activeName = (await fs.readFile(activeFile, 'utf8')).trim();
        const activePath = path.join(coverDir, activeName);
        if (await fs.pathExists(activePath)) {
          return { filename: activeName, path: activePath };
        }
      }
    } catch (e) { }

    // Default to newest cover
    const covers = await this.getCovers(mangaTitle, alias);
    return covers.length > 0 ? covers[0] : null;
  }

  // options.remainingUrls: the version URLs that stay downloaded after this
  // delete (per the DB). Lets the unversioned base folder be attributed to the
  // URL being deleted: the base folder belongs to whichever version was
  // downloaded first, and it is this one when every remaining version has its
  // own " vXXXX" folder on disk. With no remaining versions every folder of
  // the chapter goes, stale leftovers included.
  async deleteChapter(mangaTitle, chapterNumber, alias = null, chapterUrl = null, options = {}) {
    let chapterDir;
    const remainingUrls = Array.isArray(options.remainingUrls) ? options.remainingUrls : null;

    if (chapterUrl && remainingUrls && remainingUrls.length === 0) {
      // Last downloaded version of this chapter: nothing else may live in any
      // of its folders, so clear them all rather than guessing which one is ours.
      const versions = await this.getExistingVersions(mangaTitle, chapterNumber, alias);
      if (versions.length === 0) return { success: true, message: 'No versions found' };
      try {
        for (const ver of versions) await fs.remove(ver.path);
        return { success: true, message: `Deleted ${versions.length} folder(s)` };
      } catch (error) {
        return { success: false, message: error.message };
      }
    }

    if (chapterUrl) {
      // Delete specific version
      const version = this.getVersionTokenFromUrl(chapterUrl);
      chapterDir = this.getChapterDir(mangaTitle, chapterNumber, alias, version);

      // If versioned dir doesn't exist, check all existing versions to find the right one
      if (!await fs.pathExists(chapterDir)) {
        const existingVersions = await this.getExistingVersions(mangaTitle, chapterNumber, alias);

        if (existingVersions.length > 0) {
          // Try to find matching version by hash
          const matchingVersion = existingVersions.find(v => v.version === version);
          const baseFolder = existingVersions.find(v => !v.isVersioned);
          // The base folder is ours when it is the only folder, or when every
          // remaining version is accounted for by its own versioned folder.
          const baseBelongsToUrl = !!baseFolder && (
            existingVersions.length === 1 ||
            (remainingUrls !== null && remainingUrls.every(u => {
              const token = this.getVersionTokenFromUrl(u);
              return existingVersions.some(v => v.version === token);
            }))
          );
          if (matchingVersion) {
            chapterDir = matchingVersion.path;
          } else if (baseBelongsToUrl) {
            chapterDir = baseFolder.path;
          } else {
            // Multiple folders exist and none can be attributed to this URL -
            // the version was likely never downloaded.
            return { success: true, message: 'Version not on disk (nothing to delete)' };
          }
        } else {
          return { success: true, message: 'No versions found' };
        }
      }
    } else {
      // Delete base chapter (old behavior)
      chapterDir = this.getChapterDir(mangaTitle, chapterNumber, alias);

      // If base doesn't exist, delete all versions
      if (!await fs.pathExists(chapterDir)) {
        const versions = await this.getExistingVersions(mangaTitle, chapterNumber, alias);
        if (versions.length === 0) {
          return { success: true, message: 'Chapter not found' };
        }

        // Delete all versions
        for (const ver of versions) {
          await fs.remove(ver.path);
        }
        return { success: true, message: `Deleted ${versions.length} version(s)` };
      }
    }

    if (!await fs.pathExists(chapterDir)) {
      return { success: true, message: 'Chapter not found' };
    }

    try {
      await fs.remove(chapterDir);
      return { success: true, message: 'Chapter deleted' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  async scanLocalChapters(mangaTitle, alias = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);

    if (!await fs.pathExists(mangaDir)) {
      return [];
    }

    const entries = await fs.readdir(mangaDir, { withFileTypes: true });
    const chapters = [];

    for (const entry of entries) {
      if (entry.isDirectory() && entry.name.startsWith('Chapter')) {
        // Match both "Chapter 00001" and "Chapter 00001 v1234"
        const match = entry.name.match(/Chapter\s*(\d+(?:\.\d+)?)/i);
        if (match) {
          const chapterNumber = parseFloat(match[1]);
          const isVersioned = entry.name.includes(' v');
          const versionMatch = entry.name.match(/ v([a-z0-9]+)$/i);
          const version = versionMatch ? versionMatch[1] : null;

          const chapterDir = path.join(mangaDir, entry.name);
          const files = await fs.readdir(chapterDir);
          const imageCount = files.filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f)).length;

          if (imageCount > 0) {
            chapters.push({
              number: chapterNumber,
              folder: entry.name,
              imageCount,
              isVersioned,
              version
            });
          }
        }
      }
    }

    return chapters.sort((a, b) => a.number - b.number);
  }

  // Get page counts for all downloaded chapters
  async getDownloadedChapterPageCounts(mangaTitle, alias = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);
    const pageCounts = {};

    if (!await fs.pathExists(mangaDir)) {
      return pageCounts;
    }

    const entries = await fs.readdir(mangaDir, { withFileTypes: true });

    // Process chapters in parallel
    await Promise.all(entries.map(async (entry) => {
      if (entry.isDirectory() && entry.name.startsWith('Chapter')) {
        const match = entry.name.match(/Chapter\s*(\d+(?:\.\d+)?)/i);
        if (match) {
          const chapterNumber = parseFloat(match[1]);
          const chapterDir = path.join(mangaDir, entry.name);

          try {
            const files = await fs.readdir(chapterDir);
            const imageCount = files.filter(f => /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(f)).length;

            // Only update if not set or if this version has more pages (simple heuristic for best version)
            if (imageCount > 0) {
              if (!pageCounts[chapterNumber] || imageCount > pageCounts[chapterNumber]) {
                pageCounts[chapterNumber] = imageCount;
              }
            }
          } catch (e) {
            // Ignore errors for individual folders
          }
        }
      }
    }));

    return pageCounts;
  }

  // CBZ Support Methods

  // Find CBZ files in a manga directory
  async findCbzFiles(mangaTitle, alias = null) {
    const mangaDir = this.getMangaDir(mangaTitle, alias);

    if (!await fs.pathExists(mangaDir)) {
      return [];
    }

    const entries = await fs.readdir(mangaDir, { withFileTypes: true });
    const cbzFiles = [];

    for (const entry of entries) {
      if (entry.isFile() && /\.(cbz|zip)$/i.test(entry.name)) {
        const filePath = path.join(mangaDir, entry.name);
        const stats = await fs.stat(filePath);

        // Try to extract chapter number from filename
        const chapterMatch = entry.name.match(/(?:chapter|ch\.?|#)\s*(\d+(?:\.\d+)?)/i) ||
          entry.name.match(/(\d+(?:\.\d+)?)/);
        const chapterNumber = chapterMatch ? parseFloat(chapterMatch[1]) : null;

        // Check if already extracted (folder exists with images)
        let isExtracted = false;
        if (chapterNumber !== null) {
          const chapterDir = this.getChapterDir(mangaTitle, chapterNumber, alias);
          isExtracted = await this._dirHasImages(chapterDir);
        }

        cbzFiles.push({
          name: entry.name,
          path: filePath,
          size: stats.size,
          chapterNumber,
          isExtracted
        });
      }
    }

    return cbzFiles.sort((a, b) => (a.chapterNumber || 0) - (b.chapterNumber || 0));
  }

  // Get images from CBZ without extracting (for preview/reading)
  async getCbzImages(cbzPath) {
    if (!await fs.pathExists(cbzPath)) {
      return null;
    }

    try {
      const zip = new AdmZip(cbzPath);
      const entries = zip.getEntries();

      const imageEntries = entries
        .filter(e => !e.isDirectory && /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(e.entryName))
        .sort((a, b) => {
          // Sort by name
          const nameA = path.basename(a.entryName);
          const nameB = path.basename(b.entryName);
          const numA = parseInt(nameA.match(/(\d+)/)?.[1] || '0');
          const numB = parseInt(nameB.match(/(\d+)/)?.[1] || '0');
          return numA - numB;
        });

      return imageEntries.map((entry, index) => ({
        index: index + 1,
        entryName: entry.entryName,
        name: path.basename(entry.entryName)
      }));
    } catch (error) {
      console.error(`Error reading CBZ: ${error.message}`);
      return null;
    }
  }

  // Extract CBZ to chapter folder
  async extractCbz(cbzPath, mangaTitle, chapterNumber, alias = null, options = {}) {
    const { deleteAfter = false, forceReExtract = false, renameCbz = true } = options;

    if (!await fs.pathExists(cbzPath)) {
      throw new Error('CBZ file not found');
    }

    const chapterDir = this.getChapterDir(mangaTitle, chapterNumber, alias);

    // If force re-extract, delete existing folder first
    if (forceReExtract && await fs.pathExists(chapterDir)) {
      await fs.remove(chapterDir);
    }

    await this.ensureDir(chapterDir);

    try {
      const zip = new AdmZip(cbzPath);
      const entries = zip.getEntries();

      const imageEntries = entries
        .filter(e => !e.isDirectory && /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(e.entryName))
        .sort((a, b) => {
          const nameA = path.basename(a.entryName);
          const nameB = path.basename(b.entryName);
          const numA = parseInt(nameA.match(/(\d+)/)?.[1] || '0');
          const numB = parseInt(nameB.match(/(\d+)/)?.[1] || '0');
          return numA - numB;
        });

      let extracted = 0;
      for (let i = 0; i < imageEntries.length; i++) {
        const entry = imageEntries[i];
        const ext = path.extname(entry.entryName).toLowerCase();
        const newFileName = `${String(i + 1).padStart(3, '0')}${ext}`;
        const destPath = path.join(chapterDir, newFileName);

        const data = entry.getData();
        await fs.writeFile(destPath, data);
        extracted++;
      }

      // Rename CBZ to match chapter folder name
      let newCbzPath = cbzPath;
      let renamed = false;
      if (renameCbz && !deleteAfter) {
        const chapterFolderName = path.basename(chapterDir);
        const cbzDir = path.dirname(cbzPath);
        const newCbzName = `${chapterFolderName}.cbz`;
        newCbzPath = path.join(cbzDir, newCbzName);

        // Only rename if different and new name doesn't exist
        if (cbzPath !== newCbzPath && !await fs.pathExists(newCbzPath)) {
          await fs.rename(cbzPath, newCbzPath);
          renamed = true;
        }
      }

      // Optionally delete CBZ after extraction
      if (deleteAfter) {
        await fs.unlink(cbzPath);
      }

      return {
        success: true,
        extracted,
        chapterDir,
        deleted: deleteAfter,
        renamed,
        newCbzPath: renamed ? newCbzPath : null,
        newCbzName: renamed ? path.basename(newCbzPath) : null
      };
    } catch (error) {
      throw new Error(`Failed to extract CBZ: ${error.message}`);
    }
  }

  // Extract all CBZ files in manga folder
  async extractAllCbz(mangaTitle, alias = null, options = {}) {
    const { deleteAfter = false, forceReExtract = false, renameCbz = true } = options;
    const cbzFiles = await this.findCbzFiles(mangaTitle, alias);
    const results = [];

    for (const cbz of cbzFiles) {
      if (cbz.chapterNumber === null) {
        results.push({
          file: cbz.name,
          success: false,
          error: 'Could not determine chapter number from filename'
        });
        continue;
      }

      // Skip already extracted unless forcing re-extract
      if (cbz.isExtracted && !forceReExtract) {
        results.push({
          file: cbz.name,
          success: true,
          skipped: true,
          message: 'Already extracted'
        });
        continue;
      }

      try {
        const result = await this.extractCbz(cbz.path, mangaTitle, cbz.chapterNumber, alias, { deleteAfter, forceReExtract, renameCbz });
        results.push({
          file: cbz.name,
          chapterNumber: cbz.chapterNumber,
          ...result
        });
      } catch (error) {
        results.push({
          file: cbz.name,
          success: false,
          error: error.message
        });
      }
    }

    return results;
  }

  // Get cover from first CBZ file
  async getCoverFromCbz(cbzPath) {
    try {
      const zip = new AdmZip(cbzPath);
      const entries = zip.getEntries();

      const imageEntry = entries
        .filter(e => !e.isDirectory && /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(e.entryName))
        .sort((a, b) => {
          const nameA = path.basename(a.entryName);
          const nameB = path.basename(b.entryName);
          const numA = parseInt(nameA.match(/(\d+)/)?.[1] || '0');
          const numB = parseInt(nameB.match(/(\d+)/)?.[1] || '0');
          return numA - numB;
        })[0];

      if (imageEntry) {
        return {
          data: imageEntry.getData(),
          ext: path.extname(imageEntry.entryName).toLowerCase()
        };
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  // Scan downloads folder for all manga folders (for discovering local-only manga)
  async scanAllMangaFolders() {
    if (!await fs.pathExists(this.downloadsDir)) {
      return [];
    }

    const entries = await fs.readdir(this.downloadsDir, { withFileTypes: true });
    const mangaFolders = [];

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      const folderPath = path.join(this.downloadsDir, entry.name);
      const folderContents = await fs.readdir(folderPath, { withFileTypes: true });

      // Check for chapter folders or CBZ files
      const chapterFolders = folderContents.filter(e =>
        e.isDirectory() && /^Chapter\s*\d/i.test(e.name)
      );
      const cbzFiles = folderContents.filter(e =>
        e.isFile() && /\.(cbz|zip)$/i.test(e.name)
      );

      // Also check for a covers folder or any image that could be a cover
      const hasCoverFolder = folderContents.some(e =>
        e.isDirectory() && e.name.toLowerCase() === 'covers'
      );

      // Get cover image if available
      let coverImage = null;
      if (hasCoverFolder) {
        const coversPath = path.join(folderPath, 'covers');
        const coverFiles = await fs.readdir(coversPath);
        const activeCover = coverFiles.find(f => /\.(jpg|jpeg|png|webp|gif)$/i.test(f));
        if (activeCover) {
          coverImage = `/downloads/${encodeURIComponent(entry.name)}/covers/${encodeURIComponent(activeCover)}`;
        }
      }

      // If no cover folder, try to get from first chapter or CBZ
      if (!coverImage && chapterFolders.length > 0) {
        const firstChapter = chapterFolders.sort()[0];
        const chapterPath = path.join(folderPath, firstChapter.name);
        const chapterFiles = await fs.readdir(chapterPath);
        const firstImage = chapterFiles
          .filter(f => /\.(jpg|jpeg|png|webp|gif)$/i.test(f))
          .sort()[0];
        if (firstImage) {
          coverImage = `/downloads/${encodeURIComponent(entry.name)}/${encodeURIComponent(firstChapter.name)}/${encodeURIComponent(firstImage)}`;
        }
      }

      if (chapterFolders.length > 0 || cbzFiles.length > 0) {
        mangaFolders.push({
          folderName: entry.name,
          path: folderPath,
          chapterCount: chapterFolders.length,
          cbzCount: cbzFiles.length,
          coverImage
        });
      }
    }

    return mangaFolders;
  }

  // Rename manga folder when alias changes
  async renameMangaFolder(oldTitle, oldAlias, newAlias) {
    const oldFolderName = this.sanitizeFileName(oldAlias || oldTitle);
    const newFolderName = this.sanitizeFileName(newAlias || oldTitle);

    console.log(`[Folder Rename] Title: "${oldTitle}"`);
    console.log(`[Folder Rename] Old alias: "${oldAlias}" -> New alias: "${newAlias}"`);
    console.log(`[Folder Rename] Old folder name: "${oldFolderName}"`);
    console.log(`[Folder Rename] New folder name: "${newFolderName}"`);

    // If names are the same, nothing to do
    if (oldFolderName === newFolderName) {
      console.log(`[Folder Rename] Names are the same, skipping`);
      return { success: true, renamed: false, message: 'Folder name unchanged' };
    }

    const oldPath = path.join(this.downloadsDir, oldFolderName);
    const newPath = path.join(this.downloadsDir, newFolderName);

    console.log(`[Folder Rename] Old path: "${oldPath}"`);
    console.log(`[Folder Rename] New path: "${newPath}"`);

    // Check if old folder exists
    if (!await fs.pathExists(oldPath)) {
      console.log(`[Folder Rename] Old folder does not exist`);
      return { success: true, renamed: false, message: 'No existing folder to rename' };
    }

    // Check if new folder name already exists
    if (await fs.pathExists(newPath)) {
      console.log(`[Folder Rename] New folder already exists`);
      return { success: false, renamed: false, message: 'A folder with the new name already exists' };
    }

    try {
      await fs.rename(oldPath, newPath);
      console.log(`[Folder Rename] Successfully renamed folder`);
      return { success: true, renamed: true, oldPath, newPath, oldFolderName, newFolderName };
    } catch (error) {
      console.error(`[Folder Rename] Error:`, error);
      return { success: false, renamed: false, message: error.message };
    }
  }
}

export const downloader = new Downloader();
export default downloader;
