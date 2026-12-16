const express = require('express');

const ADMIN_KEY = process.env.ADMIN_KEY || 'khizo-admin-2026';

/**
 * Simple in-memory sliding-window rate limiter for mutation endpoints.
 */
function createRateLimiter({ windowMs = 60_000, max = 30 } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const entries = (hits.get(ip) || []).filter((t) => now - t < windowMs);
    if (entries.length >= max) {
      return res.status(429).json({ error: 'Too many requests. Please slow down.' });
    }
    entries.push(now);
    hits.set(ip, entries);
    next();
  };
}

function requireAdmin(req, res, next) {
  const provided = req.headers['x-admin-key'] || req.query.adminKey;
  if (provided !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized: invalid admin key.' });
  }
  next();
}

function createApiRouter(store) {
  const router = express.Router();
  const writeLimiter = createRateLimiter({ windowMs: 60_000, max: 40 });

  router.get('/health', async (_req, res, next) => {
    try {
      const stats = await store.getStats();
      res.json({
        status: 'ok',
        service: 'khizo-zone-api',
        uptimeSeconds: Math.round(process.uptime()),
        ...stats
      });
    } catch (err) {
      next(err);
    }
  });

  router.get('/stats', async (_req, res, next) => {
    try {
      const stats = await store.getStats();
      res.json(stats);
    } catch (err) {
      next(err);
    }
  });

  router.get('/brands', async (_req, res, next) => {
    try {
      const brands = await store.getBrands();
      res.json({ brands });
    } catch (err) {
      next(err);
    }
  });

  router.get('/phones', async (req, res, next) => {
    try {
      const phones = await store.searchPhones({
        q: req.query.q,
        brand: req.query.brand,
        os: req.query.os,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        minRam: req.query.minRam,
        only5g: req.query.only5g,
        sort: req.query.sort
      });
      res.json({ count: phones.length, phones });
    } catch (err) {
      next(err);
    }
  });

  router.get('/compare', async (req, res, next) => {
    try {
      const rawIds = String(req.query.ids || '');
      const slugs = rawIds
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const phones = await store.comparePhones(slugs);
      res.json({ count: phones.length, phones });
    } catch (err) {
      next(err);
    }
  });

  router.get('/phones/:slug', async (req, res, next) => {
    try {
      const trackView = req.query.track === '1';
      const phone = await store.getPhoneBySlug(req.params.slug, { incrementView: trackView });
      if (!phone) {
        return res.status(404).json({ error: 'Phone not found in Khizo Zone catalog.' });
      }
      res.json({ phone });
    } catch (err) {
      next(err);
    }
  });

  router.post('/phones/:slug/reviews', writeLimiter, async (req, res, next) => {
    try {
      const { author, rating, title, comment } = req.body || {};
      if (!author || String(author).trim().length < 2) {
        return res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
      }
      if (!comment || String(comment).trim().length < 5) {
        return res.status(400).json({ error: 'Please write a short review (at least 5 characters).' });
      }
      const numRating = Number(rating);
      if (!Number.isFinite(numRating) || numRating < 1 || numRating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
      }

      const result = await store.addReview(req.params.slug, { author, rating: numRating, title, comment });
      if (!result) {
        return res.status(404).json({ error: 'Phone not found.' });
      }
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  });

  router.post('/phones/:slug/simulate-log', writeLimiter, async (req, res, next) => {
    try {
      const result = await store.recordSimulation(req.params.slug);
      if (!result) {
        return res.status(404).json({ error: 'Phone not found.' });
      }
      res.json(result);
    } catch (err) {
      next(err);
    }
  });

  router.post('/admin/phones', writeLimiter, requireAdmin, async (req, res, next) => {
    try {
      const { brand, name, pricePkr } = req.body || {};
      if (!brand || !name) {
        return res.status(400).json({ error: 'Brand and model name are required.' });
      }
      if (!Number(pricePkr) || Number(pricePkr) <= 0) {
        return res.status(400).json({ error: 'Valid PKR price is required.' });
      }
      const created = await store.addPhone(req.body);
      res.status(201).json({ phone: created });
    } catch (err) {
      if (err.message.includes('already exists') || err.message.includes('Invalid')) {
        return res.status(400).json({ error: err.message });
      }
      next(err);
    }
  });

  router.delete('/admin/phones/:slug', writeLimiter, requireAdmin, async (req, res, next) => {
    try {
      const deleted = await store.deletePhone(req.params.slug);
      if (!deleted) {
        return res.status(404).json({ error: 'Phone not found.' });
      }
      res.json({ deleted: true, slug: req.params.slug });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { createApiRouter };
