import path from 'path';

/**
 * A file name taken from a URL, or null when it is anything but one plain
 * name. Express has already decoded the route parameter once; the callers
 * decode again (the pages double-encode some names), so a name such as
 * "%2e%2e%2f" only shows what it is after this decode. Checking has to come
 * after it, never before. `decode: false` is for a route that uses the
 * parameter as Express hands it over.
 */
export function plainFileName(raw, { decode = true } = {}) {
  if (typeof raw !== 'string') return null;
  let name = raw;
  if (decode) {
    try {
      name = decodeURIComponent(raw);
    } catch {
      return null;
    }
  }
  if (!name || name === '.' || name === '..') return null;
  if (/[/\\\0]/.test(name)) return null;
  if (name !== path.basename(name)) return null;
  return name;
}

/** True when `file` is inside the folder `dir` (not the folder itself, not a sibling whose name merely starts the same). */
export function isInside(dir, file) {
  const root = path.resolve(dir);
  const target = path.resolve(file);
  return target.startsWith(root + path.sep);
}
