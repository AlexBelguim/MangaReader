import http from 'http';
import https from 'https';
import dns from 'dns';
import net from 'net';

// Fetches a remote image for the public cover proxy without letting the
// caller reach the server's own network: only http(s), only public addresses
// (checked at connect time, so a DNS answer that changes between check and
// connect cannot slip through), every redirect re-checked, image responses
// only, size and time capped.

const MAX_BYTES = 15 * 1024 * 1024;
const MAX_REDIRECTS = 3;
const TIMEOUT_MS = 15000;

const blocked = new net.BlockList();
for (const [addr, prefix] of [
    ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
    ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16],
    ['198.18.0.0', 15], ['224.0.0.0', 4], ['240.0.0.0', 4]
]) blocked.addSubnet(addr, prefix, 'ipv4');
for (const [addr, prefix] of [
    ['::', 128], ['::1', 128], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8],
    ['64:ff9b::', 96], ['2001:db8::', 32]
]) blocked.addSubnet(addr, prefix, 'ipv6');

export function isPublicAddress(address) {
    const family = net.isIP(address);
    if (!family) return false;
    // IPv4-mapped IPv6 (::ffff:10.0.0.1) is checked as the IPv4 it carries.
    const mapped = family === 6 && /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(address);
    if (mapped) return !blocked.check(mapped[1], 'ipv4');
    return !blocked.check(address, family === 4 ? 'ipv4' : 'ipv6');
}

function publicOnlyLookup(hostname, options, callback) {
    dns.lookup(hostname, { ...options, all: true }, (err, addresses) => {
        if (err) return callback(err);
        const bad = addresses.find(a => !isPublicAddress(a.address));
        if (bad) return callback(Object.assign(new Error(`Blocked address ${bad.address}`), { code: 'EBLOCKED' }));
        if (options.all) return callback(null, addresses);
        callback(null, addresses[0].address, addresses[0].family);
    });
}

export class ProxyRefused extends Error {
    constructor(message, status = 400) { super(message); this.status = status; }
}

function parseTarget(raw) {
    let url;
    try { url = new URL(raw.startsWith('//') ? 'https:' + raw : raw); } catch { throw new ProxyRefused('Invalid url'); }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new ProxyRefused('Only http(s) urls');
    if (url.username || url.password) throw new ProxyRefused('Credentials in url not allowed');
    // A literal IP never goes through the lookup, so check it here.
    const host = url.hostname.replace(/^\[|\]$/g, '');
    if (net.isIP(host) && !isPublicAddress(host)) throw new ProxyRefused('Blocked address', 403);
    return url;
}

function requestOnce(url, headers) {
    return new Promise((resolve, reject) => {
        const lib = url.protocol === 'https:' ? https : http;
        const req = lib.get(url, { headers, lookup: publicOnlyLookup, timeout: TIMEOUT_MS }, resolve);
        req.on('timeout', () => req.destroy(new ProxyRefused('Upstream timeout', 504)));
        req.on('error', err => reject(err.code === 'EBLOCKED' ? new ProxyRefused('Blocked address', 403) : err));
    });
}

/**
 * @returns {Promise<{ contentType: string, body: Buffer }>}
 * @throws {ProxyRefused} with an HTTP status for anything the proxy declines
 */
export async function fetchPublicImage(rawUrl, { userAgent } = {}) {
    let url = parseTarget(rawUrl);
    for (let hop = 0; ; hop++) {
        const res = await requestOnce(url, {
            'Referer': url.origin + '/',
            'User-Agent': userAgent || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            'Accept': 'image/avif,image/webp,image/*,*/*;q=0.8'
        });

        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            res.resume();
            if (hop >= MAX_REDIRECTS) throw new ProxyRefused('Too many redirects', 502);
            url = parseTarget(new URL(res.headers.location, url).href);
            continue;
        }
        if (res.statusCode < 200 || res.statusCode >= 300) {
            res.resume();
            throw new ProxyRefused('Failed to fetch image', res.statusCode >= 400 ? res.statusCode : 502);
        }

        const contentType = String(res.headers['content-type'] || '').toLowerCase();
        // Some CDNs serve covers as octet-stream; anything else (html, json)
        // is not an image and is not passed back.
        if (!contentType.startsWith('image/') && !contentType.startsWith('application/octet-stream')) {
            res.resume();
            throw new ProxyRefused('Not an image', 415);
        }
        if (Number(res.headers['content-length']) > MAX_BYTES) {
            res.resume();
            throw new ProxyRefused('Image too large', 413);
        }

        const chunks = [];
        let size = 0;
        for await (const chunk of res) {
            size += chunk.length;
            if (size > MAX_BYTES) { res.destroy(); throw new ProxyRefused('Image too large', 413); }
            chunks.push(chunk);
        }
        return {
            contentType: contentType.startsWith('image/') ? contentType : 'image/jpeg',
            body: Buffer.concat(chunks)
        };
    }
}
