const path = require('path');
const express = require('express');
const cors = require('cors');
const { KhizoStore } = require('./src/db/store');
const { createApiRouter } = require('./src/routes/api');

function createApp(options = {}) {
  const app = express();
  const store = options.store || new KhizoStore(options.dataDir);

  app.disable('x-powered-by');
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    next();
  });

  // Serve Three.js modules locally from node_modules (no external CDN dependency)
  const threeRoot = path.resolve(path.dirname(require.resolve('three')), '..');
  app.use('/vendor/three/build', express.static(path.join(threeRoot, 'build'), { maxAge: '7d' }));
  app.use('/vendor/three/examples/jsm', express.static(path.join(threeRoot, 'examples', 'jsm'), { maxAge: '7d' }));

  // API Routes
  app.use('/api', createApiRouter(store));

  // Static Frontend
  const publicDir = path.join(__dirname, 'public');
  app.use(express.static(publicDir));

  // SPA Fallback for client-side routes (compatible with Express 4 & 5)
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    if (req.path.startsWith('/api/') || req.path.startsWith('/vendor/')) {
      return res.status(404).json({ error: 'Resource not found.' });
    }
    res.sendFile(path.join(publicDir, 'index.html'));
  });

  // Centralized error handler
  app.use((err, _req, res, _next) => {
    console.error('[Khizo Zone Error]', err);
    res.status(err.status || 500).json({
      error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message
    });
  });

  return { app, store };
}

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3000;
  const { app, store } = createApp();
  store
    .init()
    .then(() => {
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`Khizo Zone server running at http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize Khizo Zone store:', err);
      process.exit(1);
    });
}

module.exports = { createApp };
