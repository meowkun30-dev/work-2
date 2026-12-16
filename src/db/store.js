const fs = require('fs');
const fsp = require('fs/promises');
const os = require('os');
const path = require('path');
const { INITIAL_PHONES, INITIAL_REVIEWS } = require('./seed');

class KhizoStore {
  constructor(customDir = null) {
    this.customDir = customDir;
    this.dataDir = null;
    this.dbPath = null;
    this.state = null;
    this.writeQueue = Promise.resolve();
    this.initPromise = null;
  }

  async init() {
    if (this.state) return this.state;
    if (this.initPromise) return this.initPromise;

    this.initPromise = this._loadOrSeed();
    return this.initPromise;
  }

  async _resolveWritableDir() {
    const candidates = [
      this.customDir,
      process.env.DATA_DIR,
      path.join(__dirname, '..', '..', 'data'),
      path.join(os.tmpdir(), 'khizo-zone-data')
    ].filter(Boolean);

    for (const dir of candidates) {
      try {
        await fsp.mkdir(dir, { recursive: true });
        await fsp.access(dir, fs.constants.W_OK);
        return dir;
      } catch {
        // Try next writable directory (useful for serverless read-only deployments)
      }
    }
    throw new Error('No writable directory available for Khizo Zone store.');
  }

  async _loadOrSeed() {
    this.dataDir = await this._resolveWritableDir();
    this.dbPath = path.join(this.dataDir, 'khizo-db.json');

    try {
      const raw = await fsp.readFile(this.dbPath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.phones) && Array.isArray(parsed.reviews)) {
        this.state = parsed;
        return this.state;
      }
    } catch {
      // File missing or invalid -> seed fresh database
    }

    this.state = {
      version: 1,
      updatedAt: new Date().toISOString(),
      phones: JSON.parse(JSON.stringify(INITIAL_PHONES)),
      reviews: JSON.parse(JSON.stringify(INITIAL_REVIEWS))
    };

    await this._persist();
    return this.state;
  }

  async _persist() {
    const payload = JSON.stringify(this.state, null, 2);
    this.writeQueue = this.writeQueue.then(async () => {
      const tempPath = `${this.dbPath}.${Date.now()}.tmp`;
      await fsp.writeFile(tempPath, payload, 'utf8');
      await fsp.rename(tempPath, this.dbPath);
    });
    return this.writeQueue;
  }

  _enrichPhone(phone) {
    const reviews = this.state.reviews.filter((r) => r.phoneSlug === phone.slug);
    const ratingCount = reviews.length;
    const ratingAvg =
      ratingCount > 0
        ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / ratingCount).toFixed(1))
        : 4.5;

    return {
      ...phone,
      ratingAvg,
      ratingCount
    };
  }

  async getStats() {
    await this.init();
    const totalSimulations = this.state.phones.reduce((s, p) => s + (p.simulationsRun || 0), 0);
    const totalViews = this.state.phones.reduce((s, p) => s + (p.views || 0), 0);
    const brands = new Set(this.state.phones.map((p) => p.brand));
    return {
      totalPhones: this.state.phones.length,
      totalBrands: brands.size,
      totalReviews: this.state.reviews.length,
      totalSimulations,
      totalViews
    };
  }

  async getBrands() {
    await this.init();
    const map = new Map();
    for (const p of this.state.phones) {
      const entry = map.get(p.brand) || { name: p.brand, count: 0, minPricePkr: p.pricePkr };
      entry.count += 1;
      if (p.pricePkr < entry.minPricePkr) entry.minPricePkr = p.pricePkr;
      map.set(p.brand, entry);
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }

  async searchPhones(filters = {}) {
    await this.init();
    const {
      q = '',
      brand = '',
      os = '',
      minPrice = 0,
      maxPrice = Number.MAX_SAFE_INTEGER,
      minRam = 0,
      only5g = false,
      sort = 'popular'
    } = filters;

    const term = String(q).trim().toLowerCase();
    const brandNorm = String(brand).trim().toLowerCase();
    const osNorm = String(os).trim().toLowerCase();
    const minP = Number(minPrice) || 0;
    const maxP = Number(maxPrice) || Number.MAX_SAFE_INTEGER;
    const minR = Number(minRam) || 0;

    let items = this.state.phones.map((p) => this._enrichPhone(p));

    if (term) {
      items = items.filter((p) => {
        const hay = [
          p.name,
          p.brand,
          p.tagline,
          p.badge,
          p.specs?.platform?.chipset,
          p.specs?.display?.type,
          p.specs?.camera?.main
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(term);
      });
    }

    if (brandNorm && brandNorm !== 'all') {
      items = items.filter((p) => p.brand.toLowerCase() === brandNorm);
    }

    if (osNorm && osNorm !== 'all') {
      items = items.filter((p) => {
        if (osNorm === 'ios') return p.osProfile?.family === 'ios';
        if (osNorm === 'android') return p.osProfile?.family !== 'ios';
        return p.osProfile?.family?.toLowerCase() === osNorm;
      });
    }

    items = items.filter((p) => p.pricePkr >= minP && p.pricePkr <= maxP);

    if (minR > 0) {
      items = items.filter((p) => (p.specs?.memory?.ramGb || 0) >= minR);
    }

    if (only5g === true || only5g === 'true' || only5g === '1') {
      items = items.filter((p) => (p.specs?.network?.technology || '').includes('5G'));
    }

    switch (sort) {
      case 'price-asc':
        items.sort((a, b) => a.pricePkr - b.pricePkr);
        break;
      case 'price-desc':
        items.sort((a, b) => b.pricePkr - a.pricePkr);
        break;
      case 'rating':
        items.sort((a, b) => b.ratingAvg - a.ratingAvg || b.popularity - a.popularity);
        break;
      case 'newest':
        items.sort((a, b) => b.releaseYear - a.releaseYear || b.popularity - a.popularity);
        break;
      case 'simulated':
        items.sort((a, b) => (b.simulationsRun || 0) - (a.simulationsRun || 0));
        break;
      case 'popular':
      default:
        items.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
        break;
    }

    return items;
  }

  async getPhoneBySlug(slug, { incrementView = false } = {}) {
    await this.init();
    const idx = this.state.phones.findIndex((p) => p.slug === slug);
    if (idx === -1) return null;

    if (incrementView) {
      this.state.phones[idx].views = (this.state.phones[idx].views || 0) + 1;
      await this._persist();
    }

    const phone = this._enrichPhone(this.state.phones[idx]);
    const reviews = this.state.reviews
      .filter((r) => r.phoneSlug === slug)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return { ...phone, reviews };
  }

  async comparePhones(slugs = []) {
    await this.init();
    const unique = [...new Set(slugs.map((s) => String(s).trim()).filter(Boolean))].slice(0, 4);
    return unique
      .map((slug) => this.state.phones.find((p) => p.slug === slug))
      .filter(Boolean)
      .map((p) => this._enrichPhone(p));
  }

  async addReview(slug, { author, rating, title, comment }) {
    await this.init();
    const phone = this.state.phones.find((p) => p.slug === slug);
    if (!phone) return null;

    const cleanRating = Math.min(5, Math.max(1, Math.round(Number(rating))));
    const review = {
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      phoneSlug: slug,
      author: String(author).trim().slice(0, 50),
      rating: cleanRating,
      title: String(title || 'User Review').trim().slice(0, 80),
      comment: String(comment).trim().slice(0, 600),
      createdAt: new Date().toISOString()
    };

    this.state.reviews.unshift(review);
    this.state.updatedAt = new Date().toISOString();
    await this._persist();

    return {
      review,
      phone: this._enrichPhone(phone)
    };
  }

  async recordSimulation(slug) {
    await this.init();
    const idx = this.state.phones.findIndex((p) => p.slug === slug);
    if (idx === -1) return null;
    this.state.phones[idx].simulationsRun = (this.state.phones[idx].simulationsRun || 0) + 1;
    await this._persist();
    return { slug, simulationsRun: this.state.phones[idx].simulationsRun };
  }

  async addPhone(payload) {
    await this.init();
    const baseSlug = String(payload.slug || `${payload.brand}-${payload.name}`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    if (!baseSlug) throw new Error('Invalid brand or model name.');
    if (this.state.phones.some((p) => p.slug === baseSlug)) {
      throw new Error(`Phone with slug "${baseSlug}" already exists.`);
    }

    const newPhone = {
      slug: baseSlug,
      brand: String(payload.brand).trim(),
      name: String(payload.name).trim(),
      tagline: String(payload.tagline || '5G Smartphone • Interactive 3D & Simulator Ready').trim(),
      releaseYear: Number(payload.releaseYear) || new Date().getFullYear(),
      releaseDate: String(payload.releaseDate || '2026'),
      pricePkr: Number(payload.pricePkr) || 89999,
      priceUsd: Number(payload.priceUsd) || Math.round((Number(payload.pricePkr) || 89999) / 280),
      ptaStatus: String(payload.ptaStatus || 'PTA Approved (Official)'),
      badge: String(payload.badge || 'New Launch'),
      popularity: 85,
      views: 1,
      simulationsRun: 1,
      dimensions: {
        heightMm: Number(payload.heightMm) || 162.0,
        widthMm: Number(payload.widthMm) || 75.5,
        thicknessMm: Number(payload.thicknessMm) || 8.3,
        weightG: Number(payload.weightG) || 198,
        cornerRadiusMm: 8.5
      },
      hardware3d: {
        frameMaterial: payload.frameMaterial || 'brushed-aluminum',
        backFinish: payload.backFinish || 'matte-textured-glass',
        cameraStyle: payload.cameraStyle || 'samsung-rings',
        screenNotch: payload.screenNotch || 'punch-hole',
        bezelMm: 1.8,
        portType: 'USB-C',
        specialFeature: String(payload.specialFeature || '360° Verified Hardware')
      },
      colors: Array.isArray(payload.colors) && payload.colors.length > 0
        ? payload.colors
        : [
            { name: 'Midnight Black', hex: payload.primaryColor || '#22252a', frameHex: '#181a1f', accentHex: '#38bdf8' },
            { name: 'Arctic Silver', hex: '#d8dee9', frameHex: '#b8c2d1', accentHex: '#6366f1' }
          ],
      osProfile: {
        family: payload.osFamily || 'oneui',
        version: String(payload.osVersion || 'Android 15'),
        skinName: String(payload.osVersion || 'Android 15'),
        accentColor: payload.accentColor || '#38bdf8',
        wallpaperGradient: ['#0f172a', '#1e293b', '#38bdf8'],
        antutuScore: Number(payload.antutuScore) || 850000,
        zoomLevels: ['0.6x', '1x', '2x']
      },
      specs: {
        network: { technology: payload.has5g === false ? 'GSM / HSPA / LTE' : 'GSM / HSPA / LTE / 5G', bands5g: payload.has5g === false ? 'No' : 'SA/NSA', sim: 'Dual Nano-SIM' },
        body: {
          dimensions: `${Number(payload.heightMm) || 162} x ${Number(payload.widthMm) || 75.5} x ${Number(payload.thicknessMm) || 8.3} mm`,
          weight: `${Number(payload.weightG) || 198} g`,
          build: String(payload.build || 'Glass front & back, Aluminum frame'),
          ipRating: String(payload.ipRating || 'IP67')
        },
        display: {
          type: String(payload.displayType || 'AMOLED, 120Hz, HDR10+'),
          sizeInches: Number(payload.screenInches) || 6.67,
          resolution: String(payload.resolution || '1080 x 2400 pixels'),
          ppi: 395,
          refreshRateHz: Number(payload.refreshRateHz) || 120,
          peakNits: Number(payload.peakNits) || 1500,
          protection: 'Gorilla Glass'
        },
        platform: {
          os: String(payload.osVersion || 'Android 15'),
          chipset: String(payload.chipset || 'Snapdragon 7+ Gen 3'),
          cpu: 'Octa-core',
          gpu: 'Adreno / Mali'
        },
        memory: {
          variants: [String(payload.memoryVariant || '256GB / 12GB RAM')],
          cardSlot: 'No',
          ramGb: Number(payload.ramGb) || 12
        },
        camera: {
          main: String(payload.mainCamera || '50 MP OIS + 12 MP Ultrawide'),
          mainMp: Number(payload.mainMp) || 50,
          features: 'LED flash, HDR, Panorama',
          video: '4K@30/60fps',
          selfie: String(payload.selfieCamera || '32 MP')
        },
        comms: { wlan: 'Wi-Fi 6', bluetooth: '5.3', gps: 'GPS, GLONASS, GALILEO', nfc: 'Yes', usb: 'USB Type-C' },
        battery: {
          capacityMah: Number(payload.batteryMah) || 5000,
          wiredWatt: Number(payload.wiredWatt) || 67,
          wirelessWatt: Number(payload.wirelessWatt) || 0
        }
      },
      highlights: Array.isArray(payload.highlights) && payload.highlights.length > 0
        ? payload.highlights
        : [
            `${Number(payload.refreshRateHz) || 120}Hz Smooth AMOLED Display`,
            `${Number(payload.mainMp) || 50}MP Primary OIS Camera`,
            `${Number(payload.batteryMah) || 5000}mAh Battery with ${Number(payload.wiredWatt) || 67}W Fast Charge`,
            'Interactive 3D Hardware & Live OS Simulator verified'
          ]
    };

    this.state.phones.unshift(newPhone);
    this.state.updatedAt = new Date().toISOString();
    await this._persist();
    return this._enrichPhone(newPhone);
  }

  async deletePhone(slug) {
    await this.init();
    const before = this.state.phones.length;
    this.state.phones = this.state.phones.filter((p) => p.slug !== slug);
    if (this.state.phones.length === before) return false;
    this.state.reviews = this.state.reviews.filter((r) => r.phoneSlug !== slug);
    this.state.updatedAt = new Date().toISOString();
    await this._persist();
    return true;
  }
}

module.exports = { KhizoStore };
