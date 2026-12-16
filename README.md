# Khizo Zone — Specs, 360° 3D View & Live Phone Simulator

A full-stack smartphone discovery platform inspired by **WhatMobile**, upgraded with a **360° interactive Three.js 3D hardware viewer** and a **live Phone OS Simulator** so customers can inspect every angle and test using a phone before buying.

## Features

- **Express.js Backend + Persistent Database** (`src/db/store.js` & `src/routes/api.js`):
  - Search, brand/price/RAM/5G/OS filtering & sorting (`GET /api/phones`)
  - Full smartphone specs, dimensions & hardware metadata (`GET /api/phones/:slug`)
  - Side-by-side comparison (`GET /api/compare?ids=...`)
  - Community reviews & ratings persisted to disk (`POST /api/phones/:slug/reviews`)
  - Engagement tracking (`POST /api/phones/:slug/simulate-log`)
  - Protected Admin CMS API to add/remove phones (`POST /api/admin/phones`, `DELETE /api/admin/phones/:slug`)
- **360° Interactive 3D Phone Viewer** (`public/js/phone3d.js`):
  - Local `three` module serving via `/vendor/three/` (zero broken external CDNs)
  - Real mm-accurate chassis aspect ratios, buttons, SIM tray, USB-C port, speaker holes, and model-specific camera islands (iPhone Pro triple-cam, Samsung floating rings, Pixel visor, Leica/Hasselblad circular ring, Nothing Glyph LEDs, Cyber Gaming RGB)
  - Live colorway switcher, camera angle presets, auto-spin, and screen ON/OFF toggle
- **Interactive Phone OS Simulator** (`public/js/simulator.js`):
  - Working Camera viewfinder with real optical zoom buttons, Night/Portrait modes, and test shutter
  - 60Hz vs 120Hz/144Hz Display & Gaming FPS Lab + interactive touch pad
  - Dialer supporting `*#06#` IMEI & PTA check
  - Real-world size comparison against an ATM/Credit card

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.

Run automated tests:

```bash
npm test
```

## Deploy Free with Backend

### Option 1: Render.com (Recommended — Full Node.js Backend)
1. Push this folder to a GitHub repository.
2. Go to [render.com](https://render.com) → **New +** → **Blueprint** (or **Web Service**).
3. Render automatically detects `render.yaml` (`npm install` & `npm start`, health check `/api/health`).
4. Set `ADMIN_KEY` in Environment Variables and deploy for free!

### Option 2: Koyeb / Railway / Fly.io
- This repo includes `Procfile` and `Dockerfile`.
- Connect your GitHub repo on Koyeb or Railway, set `ADMIN_KEY`, and deploy directly.

### Option 3: Vercel (Node Serverless + Static)
- `vercel.json` and `api/index.js` are pre-configured. Run `npx vercel` or connect your GitHub repo on Vercel.
- *(Note: Vercel serverless `/tmp` storage is ephemeral across cold starts; use Render/Koyeb/Railway for persistent file-based reviews & admin edits, or set `DATA_DIR` on a persistent disk.)*
