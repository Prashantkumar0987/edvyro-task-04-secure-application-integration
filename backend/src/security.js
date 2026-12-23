
'use strict';

const { fail } = require('./app-helpers');

/**
 * Fixed-window rate limiter per client IP.
 * options: { windowMs, max, now = Date.now }
 */
function rateLimit({ windowMs, max, now = Date.now }) {
  const hits = new Map();
  let lastCleanup = 0;

  return function limiter(req, res, next) {
    const currentTime = now();
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';

    // Remove expired entries periodically.
    if (currentTime - lastCleanup >= windowMs) {
      for (const [key, value] of hits) {
        if (value.resetAt <= currentTime) {
          hits.delete(key);
        }
      }
      lastCleanup = currentTime;
    }

    let record = hits.get(ip);

    if (!record || record.resetAt <= currentTime) {
      record = {
        count: 0,
        resetAt: currentTime + windowMs
      };
    }

    record.count += 1;
    hits.set(ip, record);

    if (record.count > max) {
      const retryAfter = Math.max(
        1,
        Math.ceil((record.resetAt - currentTime) / 1000)
      );

      res.set('Retry-After', String(retryAfter));

      return fail(
        res,
        429,
        'RATE_LIMITED',
        'Too many requests. Please try again later.'
      );
    }

    next();
  };
}

/** Security headers for every response. */
function securityHeaders() {
  return function headers(req, res, next) {
    res.set(
      'Content-Security-Policy',
      "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
    );

    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Referrer-Policy', 'no-referrer');
    res.set('X-Frame-Options', 'DENY');

    res.set(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=()'
    );

    next();
  };
}

module.exports = { rateLimit, securityHeaders };
