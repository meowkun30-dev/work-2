/**
 * Initial seeded smartphone catalog and community reviews for Khizo Zone.
 * Each phone includes real-world dimensions and hardware3d metadata
 * to power the interactive Three.js 3D viewer and OS simulator.
 */

const INITIAL_PHONES = [
  {
    slug: 'apple-iphone-16-pro-max',
    brand: 'Apple',
    name: 'iPhone 16 Pro Max',
    tagline: 'Grade 5 Titanium • Camera Control • A18 Pro',
    releaseYear: 2024,
    releaseDate: 'September 2024',
    pricePkr: 525000,
    priceUsd: 1199,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Flagship King',
    popularity: 99,
    views: 18420,
    simulationsRun: 6340,
    dimensions: {
      heightMm: 163.0,
      widthMm: 77.6,
      thicknessMm: 8.25,
      weightG: 227,
      cornerRadiusMm: 10.5
    },
    hardware3d: {
      frameMaterial: 'brushed-titanium',
      backFinish: 'matte-textured-glass',
      cameraStyle: 'iphone-pro',
      screenNotch: 'dynamic-island',
      bezelMm: 1.15,
      portType: 'USB-C',
      specialFeature: 'Action Button + Camera Control'
    },
    colors: [
      { name: 'Desert Titanium', hex: '#c5a88d', frameHex: '#b49374', accentHex: '#e6ccb2' },
      { name: 'Natural Titanium', hex: '#9b968e', frameHex: '#8d8880', accentHex: '#c4bfb6' },
      { name: 'Black Titanium', hex: '#2b2b2e', frameHex: '#1f1f22', accentHex: '#52525b' },
      { name: 'White Titanium', hex: '#ecece8', frameHex: '#d4d4ce', accentHex: '#ffffff' }
    ],
    osProfile: {
      family: 'ios',
      version: 'iOS 18',
      skinName: 'iOS 18 (Dynamic Island)',
      accentColor: '#ff9f0a',
      wallpaperGradient: ['#1a1025', '#4b2d52', '#c88d65'],
      antutuScore: 1780000,
      zoomLevels: ['0.5x', '1x', '2x', '5x']
    },
    specs: {
      network: { technology: 'GSM / CDMA / HSPA / EVDO / LTE / 5G', bands5g: 'Sub6 / mmWave SA/NSA', sim: 'Nano-SIM + eSIM' },
      body: { dimensions: '163.0 x 77.6 x 8.25 mm', weight: '227 g', build: 'Glass front & back (Ceramic Shield), Grade 5 Titanium frame', ipRating: 'IP68 (6m for 30 min)' },
      display: { type: 'LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision', sizeInches: 6.9, resolution: '1320 x 2868 pixels', ppi: 460, refreshRateHz: 120, peakNits: 2000, protection: 'Ceramic Shield glass (2024 gen)' },
      platform: { os: 'iOS 18', chipset: 'Apple A18 Pro (3 nm)', cpu: 'Hexa-core (2x4.05 GHz + 4x2.42 GHz)', gpu: 'Apple GPU (6-core graphics)' },
      memory: { variants: ['256GB / 8GB RAM', '512GB / 8GB RAM', '1TB / 8GB RAM'], cardSlot: 'No', ramGb: 8 },
      camera: { main: '48 MP f/1.8 (wide, OIS) + 12 MP f/2.8 (5x periscope telephoto) + 48 MP f/2.2 (ultrawide) + LiDAR', mainMp: 48, features: 'Dual-LED dual-tone flash, ProRAW, Spatial Video', video: '4K@24/30/60/120fps Dolby Vision HDR', selfie: '12 MP f/1.9 + SL 3D' },
      comms: { wlan: 'Wi-Fi 7 tri-band', bluetooth: '5.3, A2DP, LE', gps: 'Dual-band GPS, GLONASS, GALILEO', nfc: 'Yes', usb: 'USB Type-C 3.2 Gen 2, DisplayPort' },
      battery: { capacityMah: 4685, wiredWatt: 45, wirelessWatt: 25 }
    },
    highlights: [
      'Ultra-thin 1.15mm bezels with huge 6.9" LTPO OLED',
      '4K 120fps Dolby Vision video & 5x Tetraprism zoom',
      'Dedicated capacitive Camera Control button',
      'All-day battery efficiency on 3nm A18 Pro'
    ]
  },
  {
    slug: 'samsung-galaxy-s24-ultra',
    brand: 'Samsung',
    name: 'Galaxy S24 Ultra',
    tagline: 'Titanium Frame • Built-in S Pen • 200MP Quad Tele',
    releaseYear: 2024,
    releaseDate: 'January 2024',
    pricePkr: 389999,
    priceUsd: 1099,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Best All-Rounder',
    popularity: 97,
    views: 16890,
    simulationsRun: 5890,
    dimensions: {
      heightMm: 162.3,
      widthMm: 79.0,
      thicknessMm: 8.6,
      weightG: 232,
      cornerRadiusMm: 2.2
    },
    hardware3d: {
      frameMaterial: 'brushed-titanium',
      backFinish: 'matte-gorilla-glass',
      cameraStyle: 'samsung-rings',
      screenNotch: 'punch-hole',
      bezelMm: 1.5,
      portType: 'USB-C',
      specialFeature: 'Built-in S Pen + Flat Anti-Reflective Display'
    },
    colors: [
      { name: 'Titanium Gray', hex: '#8b887e', frameHex: '#7d7a72', accentHex: '#d4cfc2' },
      { name: 'Titanium Violet', hex: '#524b69', frameHex: '#6c6582', accentHex: '#a99fd1' },
      { name: 'Titanium Black', hex: '#242528', frameHex: '#1b1c1f', accentHex: '#4f545c' },
      { name: 'Titanium Yellow', hex: '#e2cf8e', frameHex: '#c6b478', accentHex: '#fff3c4' }
    ],
    osProfile: {
      family: 'oneui',
      version: 'Android 14 / One UI 6.1',
      skinName: 'One UI 6.1 (Galaxy AI)',
      accentColor: '#3b82f6',
      wallpaperGradient: ['#0f172a', '#312e81', '#eab308'],
      antutuScore: 1810000,
      zoomLevels: ['0.6x', '1x', '3x', '5x', '10x']
    },
    specs: {
      network: { technology: 'GSM / CDMA / HSPA / EVDO / LTE / 5G', bands5g: 'Sub6 / mmWave', sim: 'Nano-SIM + eSIM' },
      body: { dimensions: '162.3 x 79.0 x 8.6 mm', weight: '232 g', build: 'Gorilla Armor front & back, Titanium frame, S Pen slot', ipRating: 'IP68 (1.5m for 30 min)' },
      display: { type: 'Dynamic LTPO AMOLED 2X, 120Hz, HDR10+', sizeInches: 6.8, resolution: '1440 x 3120 pixels', ppi: 505, refreshRateHz: 120, peakNits: 2600, protection: 'Corning Gorilla Armor (75% less glare)' },
      platform: { os: 'Android 14, One UI 6.1 (7 yrs updates)', chipset: 'Snapdragon 8 Gen 3 for Galaxy (4 nm)', cpu: 'Octa-core (1x3.39 GHz Cortex-X4 + ...)', gpu: 'Adreno 750 (1 GHz)' },
      memory: { variants: ['256GB / 12GB RAM', '512GB / 12GB RAM', '1TB / 12GB RAM'], cardSlot: 'No', ramGb: 12 },
      camera: { main: '200 MP f/1.7 (wide, OIS) + 50 MP f/3.4 (5x periscope) + 10 MP (3x tele) + 12 MP (ultrawide)', mainMp: 200, features: 'Laser AF, LED flash, Galaxy AI Edit', video: '8K@24/30fps, 4K@30/60/120fps', selfie: '12 MP f/2.2 Dual Pixel PDAF' },
      comms: { wlan: 'Wi-Fi 7 tri-band', bluetooth: '5.3, A2DP, LE', gps: 'GPS, GLONASS, BDS, GALILEO, QZSS', nfc: 'Yes', usb: 'USB Type-C 3.2, DisplayPort 1.2, OTG' },
      battery: { capacityMah: 5000, wiredWatt: 45, wirelessWatt: 15 }
    },
    highlights: [
      'Anti-reflective Gorilla Armor glass — unmatched outdoors',
      '200MP main sensor + 5x 50MP optical zoom up to 100x Space Zoom',
      'Integrated Bluetooth S Pen for notes & precision editing',
      '7 years of guaranteed Android & One UI updates'
    ]
  },
  {
    slug: 'google-pixel-9-pro',
    brand: 'Google',
    name: 'Pixel 9 Pro',
    tagline: 'Gemini Nano AI • Iconic Camera Visor • Pure Android',
    releaseYear: 2024,
    releaseDate: 'August 2024',
    pricePkr: 315000,
    priceUsd: 999,
    ptaStatus: 'Non-PTA / Imported',
    badge: 'AI & Camera Pro',
    popularity: 89,
    views: 9210,
    simulationsRun: 3420,
    dimensions: {
      heightMm: 152.8,
      widthMm: 72.0,
      thicknessMm: 8.5,
      weightG: 199,
      cornerRadiusMm: 11.0
    },
    hardware3d: {
      frameMaterial: 'polished-aluminum',
      backFinish: 'silky-matte-glass',
      cameraStyle: 'pixel-visor',
      screenNotch: 'punch-hole',
      bezelMm: 1.6,
      portType: 'USB-C',
      specialFeature: 'Pill-shaped Aluminum Camera Visor + Thermometer'
    },
    colors: [
      { name: 'Hazel', hex: '#6f7770', frameHex: '#9ba19c', accentHex: '#a3b8a6' },
      { name: 'Rose Quartz', hex: '#e6c5cc', frameHex: '#d9b5be', accentHex: '#f7dde2' },
      { name: 'Porcelain', hex: '#edeae4', frameHex: '#d5d0c8', accentHex: '#ffffff' },
      { name: 'Obsidian', hex: '#232426', frameHex: '#34363a', accentHex: '#60a5fa' }
    ],
    osProfile: {
      family: 'pixel',
      version: 'Android 15',
      skinName: 'Pixel UI (Material You)',
      accentColor: '#34d399',
      wallpaperGradient: ['#0c2924', '#1d4d44', '#6ee7b7'],
      antutuScore: 1210000,
      zoomLevels: ['0.5x', '1x', '2x', '5x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'Sub6 / mmWave', sim: 'Nano-SIM + eSIM' },
      body: { dimensions: '152.8 x 72.0 x 8.5 mm', weight: '199 g', build: 'Gorilla Glass Victus 2 front & back, Aluminum frame', ipRating: 'IP68' },
      display: { type: 'LTPO OLED Super Actua, 120Hz, HDR10+', sizeInches: 6.3, resolution: '1280 x 2856 pixels', ppi: 495, refreshRateHz: 120, peakNits: 3000, protection: 'Corning Gorilla Glass Victus 2' },
      platform: { os: 'Android 14 (upgradable to Android 15, 7 yrs)', chipset: 'Google Tensor G4 (4 nm)', cpu: 'Octa-core (1x3.1 GHz Cortex-X4 + ...)', gpu: 'Mali-G715 MC7' },
      memory: { variants: ['128GB / 16GB RAM', '256GB / 16GB RAM', '512GB / 16GB RAM'], cardSlot: 'No', ramGb: 16 },
      camera: { main: '50 MP f/1.7 (wide, OIS) + 48 MP f/2.8 (5x periscope) + 48 MP f/1.7 (ultrawide)', mainMp: 50, features: 'Multi-zone Laser AF, Pixel Shift, Add Me, Best Take', video: '8K@30fps (via Video Boost), 4K@60fps', selfie: '42 MP f/2.2 ultrawide' },
      comms: { wlan: 'Wi-Fi 7 tri-band', bluetooth: '5.3, A2DP, LE, aptX HD', gps: 'Dual-band GPS, GLONASS, GALILEO', nfc: 'Yes', usb: 'USB Type-C 3.2' },
      battery: { capacityMah: 4700, wiredWatt: 27, wirelessWatt: 21 }
    },
    highlights: [
      'Compact 6.3" flagship ergonomics with 3000-nit Super Actua OLED',
      '16GB RAM standard for on-device Gemini AI',
      '42MP autofocus ultrawide selfie + 5x 48MP Pro zoom',
      'Cleanest Android experience with day-one updates'
    ]
  },
  {
    slug: 'xiaomi-14-ultra',
    brand: 'Xiaomi',
    name: 'Xiaomi 14 Ultra',
    tagline: 'Leica Summilux Optics • Variable Aperture • Vegan Leather',
    releaseYear: 2024,
    releaseDate: 'February 2024',
    pricePkr: 349999,
    priceUsd: 999,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Camera Monster',
    popularity: 92,
    views: 11240,
    simulationsRun: 4120,
    dimensions: {
      heightMm: 161.4,
      widthMm: 75.3,
      thicknessMm: 9.2,
      weightG: 220,
      cornerRadiusMm: 9.5
    },
    hardware3d: {
      frameMaterial: 'matte-aluminum',
      backFinish: 'vegan-leather',
      cameraStyle: 'circle-pro',
      screenNotch: 'punch-hole',
      bezelMm: 1.6,
      portType: 'USB-C',
      specialFeature: 'Massive Leica Circular Quad-Camera Island'
    },
    colors: [
      { name: 'Black Vegan Leather', hex: '#1e1f22', frameHex: '#2b2d31', accentHex: '#dc2626' },
      { name: 'White Vegan Leather', hex: '#e5e5e0', frameHex: '#c8c8c2', accentHex: '#ef4444' },
      { name: 'Dragon Crystal Blue', hex: '#6c8ea4', frameHex: '#82a2b6', accentHex: '#bae6fd' }
    ],
    osProfile: {
      family: 'hyperos',
      version: 'HyperOS (Android 14)',
      skinName: 'Xiaomi HyperOS',
      accentColor: '#f97316',
      wallpaperGradient: ['#18181b', '#431407', '#fb923c'],
      antutuScore: 2050000,
      zoomLevels: ['0.5x', '1x', '3.2x', '5x']
    },
    specs: {
      network: { technology: 'GSM / CDMA / HSPA / EVDO / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM' },
      body: { dimensions: '161.4 x 75.3 x 9.2 mm', weight: '220 g', build: 'Xiaomi Shield Glass front, Vegan Leather back, Aluminum frame', ipRating: 'IP68' },
      display: { type: 'LTPO AMOLED, 68B colors, 120Hz, Dolby Vision', sizeInches: 6.73, resolution: '1440 x 3200 pixels', ppi: 522, refreshRateHz: 120, peakNits: 3000, protection: 'Xiaomi Shield Glass' },
      platform: { os: 'Android 14, HyperOS', chipset: 'Snapdragon 8 Gen 3 (4 nm)', cpu: 'Octa-core (1x3.3 GHz Cortex-X4 + ...)', gpu: 'Adreno 750' },
      memory: { variants: ['512GB / 16GB RAM', '1TB / 16GB RAM'], cardSlot: 'No', ramGb: 16 },
      camera: { main: '50 MP 1-inch f/1.63-f/4.0 variable aperture + 50 MP 3.2x + 50 MP 5x periscope + 50 MP ultrawide', mainMp: 50, features: 'Leica lens, Dual-LED flash, 1-inch Sony LYT-900', video: '8K@24/30fps, 4K@120fps Log', selfie: '32 MP f/2.0' },
      comms: { wlan: 'Wi-Fi 7 tri-band', bluetooth: '5.4, aptX Adaptive', gps: 'Dual-band GPS', nfc: 'Yes (+ IR Blaster)', usb: 'USB Type-C 3.2 Gen 2, 90W' },
      battery: { capacityMah: 5000, wiredWatt: 90, wirelessWatt: 80 }
    },
    highlights: [
      '1-inch Sony LYT-900 sensor with physical variable aperture',
      'Quad 50MP Leica cameras covering 12mm to 120mm',
      '90W wired + blazing fast 80W wireless charging',
      'Micro-curved 2K 120Hz OLED with 3000 nits brightness'
    ]
  },
  {
    slug: 'samsung-galaxy-a55-5g',
    brand: 'Samsung',
    name: 'Galaxy A55 5G',
    tagline: 'Metal Frame • Gorilla Glass Victus+ • Mid-Range Favorite',
    releaseYear: 2024,
    releaseDate: 'March 2024',
    pricePkr: 132999,
    priceUsd: 449,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Best Mid-Ranger',
    popularity: 95,
    views: 21450,
    simulationsRun: 7120,
    dimensions: {
      heightMm: 161.1,
      widthMm: 77.4,
      thicknessMm: 8.2,
      weightG: 213,
      cornerRadiusMm: 8.5
    },
    hardware3d: {
      frameMaterial: 'brushed-aluminum',
      backFinish: 'glossy-glass',
      cameraStyle: 'samsung-rings',
      screenNotch: 'punch-hole',
      bezelMm: 2.3,
      portType: 'USB-C',
      specialFeature: 'Key Island Raised Side Buttons'
    },
    colors: [
      { name: 'Awesome Iceblue', hex: '#c8dceb', frameHex: '#b2c8d8', accentHex: '#60a5fa' },
      { name: 'Awesome Navy', hex: '#23293a', frameHex: '#333b52', accentHex: '#818cf8' },
      { name: 'Awesome Lilac', hex: '#cbb6dc', frameHex: '#b8a2cb', accentHex: '#c084fc' }
    ],
    osProfile: {
      family: 'oneui',
      version: 'Android 14 / One UI 6.1',
      skinName: 'One UI 6.1',
      accentColor: '#38bdf8',
      wallpaperGradient: ['#082f49', '#0369a1', '#7dd3fc'],
      antutuScore: 735000,
      zoomLevels: ['0.5x', '1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA/Sub6', sim: 'Hybrid Dual SIM + eSIM' },
      body: { dimensions: '161.1 x 77.4 x 8.2 mm', weight: '213 g', build: 'Gorilla Glass Victus+ front, Gorilla Glass back, Aluminum frame', ipRating: 'IP67' },
      display: { type: 'Super AMOLED, 120Hz, HDR10+', sizeInches: 6.6, resolution: '1080 x 2340 pixels', ppi: 390, refreshRateHz: 120, peakNits: 1000, protection: 'Corning Gorilla Glass Victus+' },
      platform: { os: 'Android 14, One UI 6.1', chipset: 'Exynos 1480 (4 nm)', cpu: 'Octa-core (4x2.75 GHz + 4x2.0 GHz)', gpu: 'Xclipse 530 (AMD RDNA2)' },
      memory: { variants: ['256GB / 8GB RAM', '256GB / 12GB RAM'], cardSlot: 'microSDXC (uses shared SIM slot)', ramGb: 8 },
      camera: { main: '50 MP f/1.8 (wide, OIS) + 12 MP f/2.2 (ultrawide) + 5 MP (macro)', mainMp: 50, features: 'LED flash, panorama, Nightography', video: '4K@30fps, 1080p@60fps', selfie: '32 MP f/2.2 (4K@30fps)' },
      comms: { wlan: 'Wi-Fi 6 dual-band', bluetooth: '5.3', gps: 'GPS, GALILEO, GLONASS, BDS', nfc: 'Yes', usb: 'USB Type-C 2.0, OTG' },
      battery: { capacityMah: 5000, wiredWatt: 25, wirelessWatt: 0 }
    },
    highlights: [
      'Premium brushed aluminum frame with IP67 water resistance',
      'Bright 120Hz Super AMOLED + stereo speakers',
      'AMD Xclipse GPU + microSD expandable storage',
      '4 major OS updates + Knox Vault security'
    ]
  },
  {
    slug: 'apple-iphone-15',
    brand: 'Apple',
    name: 'iPhone 15',
    tagline: 'Dynamic Island • 48MP Main • Color-Infused Glass',
    releaseYear: 2023,
    releaseDate: 'September 2023',
    pricePkr: 289000,
    priceUsd: 699,
    ptaStatus: 'PTA Approved',
    badge: 'Popular Choice',
    popularity: 94,
    views: 17300,
    simulationsRun: 5400,
    dimensions: {
      heightMm: 147.6,
      widthMm: 71.6,
      thicknessMm: 7.8,
      weightG: 171,
      cornerRadiusMm: 10.0
    },
    hardware3d: {
      frameMaterial: 'matte-aluminum',
      backFinish: 'matte-textured-glass',
      cameraStyle: 'iphone-dual',
      screenNotch: 'dynamic-island',
      bezelMm: 1.7,
      portType: 'USB-C',
      specialFeature: 'Diagonal Dual Camera + Contoured Edge'
    },
    colors: [
      { name: 'Pink', hex: '#f2d3dc', frameHex: '#e6bcc8', accentHex: '#f472b6' },
      { name: 'Blue', hex: '#d3e1eb', frameHex: '#bdcfde', accentHex: '#60a5fa' },
      { name: 'Green', hex: '#d6e3d1', frameHex: '#c0d1b9', accentHex: '#4ade80' },
      { name: 'Black', hex: '#26272a', frameHex: '#1b1c1f', accentHex: '#71717a' }
    ],
    osProfile: {
      family: 'ios',
      version: 'iOS 18',
      skinName: 'iOS 18',
      accentColor: '#3b82f6',
      wallpaperGradient: ['#1e1b4b', '#be185d', '#f472b6'],
      antutuScore: 1420000,
      zoomLevels: ['0.5x', '1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / CDMA / HSPA / EVDO / LTE / 5G', bands5g: 'Sub6 / mmWave', sim: 'Nano-SIM + eSIM' },
      body: { dimensions: '147.6 x 71.6 x 7.8 mm', weight: '171 g', build: 'Ceramic Shield front, color-infused frosted glass back, aluminum frame', ipRating: 'IP68' },
      display: { type: 'Super Retina XDR OLED, HDR10, Dolby Vision', sizeInches: 6.1, resolution: '1179 x 2556 pixels', ppi: 461, refreshRateHz: 60, peakNits: 2000, protection: 'Ceramic Shield glass' },
      platform: { os: 'iOS 17 (upgradable to iOS 18)', chipset: 'Apple A16 Bionic (4 nm)', cpu: 'Hexa-core', gpu: 'Apple GPU (5-core)' },
      memory: { variants: ['128GB / 6GB RAM', '256GB / 6GB RAM', '512GB / 6GB RAM'], cardSlot: 'No', ramGb: 6 },
      camera: { main: '48 MP f/1.6 (wide, sensor-shift OIS) + 12 MP f/2.4 (ultrawide)', mainMp: 48, features: '2x lossless optical-quality crop, Portraits from any photo', video: '4K@60fps Dolby Vision HDR', selfie: '12 MP f/1.9 + SL 3D' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.3', gps: 'GPS, GLONASS, GALILEO, BDS', nfc: 'Yes', usb: 'USB Type-C 2.0' },
      battery: { capacityMah: 3349, wiredWatt: 25, wirelessWatt: 15 }
    },
    highlights: [
      'Lightweight 171g compact comfort with Dynamic Island',
      '48MP sensor with optical-quality 2x telephoto crop',
      'USB-C connectivity + 2000-nit HDR OLED',
      'Strong resale value and long iOS support'
    ]
  },
  {
    slug: 'oneplus-12',
    brand: 'OnePlus',
    name: 'OnePlus 12',
    tagline: '100W SuperVOOC • 4500 Nits Display • Hasselblad 4th Gen',
    releaseYear: 2024,
    releaseDate: 'January 2024',
    pricePkr: 239999,
    priceUsd: 799,
    ptaStatus: 'PTA Approved',
    badge: 'Flagship Killer',
    popularity: 91,
    views: 12100,
    simulationsRun: 4450,
    dimensions: {
      heightMm: 164.3,
      widthMm: 75.8,
      thicknessMm: 9.15,
      weightG: 220,
      cornerRadiusMm: 9.0
    },
    hardware3d: {
      frameMaterial: 'polished-aluminum',
      backFinish: 'marble-matte-glass',
      cameraStyle: 'circle-pro',
      screenNotch: 'punch-hole',
      bezelMm: 1.5,
      portType: 'USB-C',
      specialFeature: 'Alert Slider + Off-Center Hasselblad Dial'
    },
    colors: [
      { name: 'Flowy Emerald', hex: '#2e5d4b', frameHex: '#3f7662', accentHex: '#34d399' },
      { name: 'Silky Black', hex: '#1d1f21', frameHex: '#2f3236', accentHex: '#ef4444' },
      { name: 'Glacial White', hex: '#eceff1', frameHex: '#cfd8dc', accentHex: '#38bdf8' }
    ],
    osProfile: {
      family: 'oxygenos',
      version: 'OxygenOS 14 (Android 14)',
      skinName: 'OxygenOS 14',
      accentColor: '#ef4444',
      wallpaperGradient: ['#052e16', '#14532d', '#10b981'],
      antutuScore: 2080000,
      zoomLevels: ['0.6x', '1x', '3x', '6x']
    },
    specs: {
      network: { technology: 'GSM / CDMA / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM + eSIM' },
      body: { dimensions: '164.3 x 75.8 x 9.15 mm', weight: '220 g', build: 'Gorilla Glass Victus 2 front, Gorilla Glass 5 back, Aluminum frame', ipRating: 'IP65' },
      display: { type: 'LTPO AMOLED, 1B colors, 120Hz, Dolby Vision', sizeInches: 6.82, resolution: '1440 x 3168 pixels', ppi: 510, refreshRateHz: 120, peakNits: 4500, protection: 'Corning Gorilla Glass Victus 2' },
      platform: { os: 'Android 14, OxygenOS 14', chipset: 'Snapdragon 8 Gen 3 (4 nm)', cpu: 'Octa-core (1x3.3 GHz + ...)', gpu: 'Adreno 750' },
      memory: { variants: ['256GB / 12GB RAM', '512GB / 16GB RAM'], cardSlot: 'No', ramGb: 16 },
      camera: { main: '50 MP f/1.6 (LYT-808, OIS) + 64 MP f/2.6 (3x periscope) + 48 MP (ultrawide)', mainMp: 50, features: 'Hasselblad Color Calibration, LED flash', video: '8K@24fps, 4K@60fps Dolby Vision', selfie: '32 MP f/2.4' },
      comms: { wlan: 'Wi-Fi 7 tri-band', bluetooth: '5.4', gps: 'Dual-band GPS', nfc: 'Yes (+ IR Blaster)', usb: 'USB Type-C 3.2' },
      battery: { capacityMah: 5400, wiredWatt: 100, wirelessWatt: 50 }
    },
    highlights: [
      'Massive 5400mAh battery charges 1–100% in 26 minutes (100W)',
      '64MP 3x periscope telephoto with Hasselblad tuning',
      'Snapdragon 8 Gen 3 with huge Dual Cryo-velocity VC cooling',
      'Signature 3-stage physical Alert Slider'
    ]
  },
  {
    slug: 'redmi-note-13-pro-plus',
    brand: 'Xiaomi',
    name: 'Redmi Note 13 Pro+ 5G',
    tagline: '200MP OIS • 120W HyperCharge • Curved 1.5K AMOLED',
    releaseYear: 2024,
    releaseDate: 'January 2024',
    pricePkr: 139999,
    priceUsd: 429,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Value King',
    popularity: 96,
    views: 24300,
    simulationsRun: 8050,
    dimensions: {
      heightMm: 161.4,
      widthMm: 74.2,
      thicknessMm: 8.9,
      weightG: 204,
      cornerRadiusMm: 8.0
    },
    hardware3d: {
      frameMaterial: 'matte-polymer',
      backFinish: 'vegan-leather',
      cameraStyle: 'samsung-rings',
      screenNotch: 'punch-hole',
      bezelMm: 1.9,
      portType: 'USB-C',
      specialFeature: 'Curved Display + Tri-Tone Aurora Back'
    },
    colors: [
      { name: 'Aurora Purple', hex: '#a78bfa', frameHex: '#7c3aed', accentHex: '#38bdf8' },
      { name: 'Midnight Black', hex: '#202226', frameHex: '#2f3238', accentHex: '#94a3b8' },
      { name: 'Moonlight White', hex: '#f1f5f9', frameHex: '#cbd5e1', accentHex: '#64748b' }
    ],
    osProfile: {
      family: 'hyperos',
      version: 'HyperOS (Android 14)',
      skinName: 'HyperOS',
      accentColor: '#a855f7',
      wallpaperGradient: ['#1e1b4b', '#581c87', '#c084fc'],
      antutuScore: 760000,
      zoomLevels: ['0.6x', '1x', '2x', '4x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM + eSIM' },
      body: { dimensions: '161.4 x 74.2 x 8.9 mm', weight: '204.5 g', build: 'Gorilla Glass Victus front, glass or vegan leather back', ipRating: 'IP68' },
      display: { type: 'AMOLED, 68B colors, 120Hz, Dolby Vision', sizeInches: 6.67, resolution: '1220 x 2712 pixels', ppi: 446, refreshRateHz: 120, peakNits: 1800, protection: 'Corning Gorilla Glass Victus' },
      platform: { os: 'Android 13/14, HyperOS', chipset: 'Dimensity 7200 Ultra (4 nm)', cpu: 'Octa-core (2x2.8 GHz + 6x2.0 GHz)', gpu: 'Mali-G610 MC4' },
      memory: { variants: ['256GB / 8GB RAM', '512GB / 12GB RAM'], cardSlot: 'No', ramGb: 12 },
      camera: { main: '200 MP f/1.65 (OIS) + 8 MP (ultrawide) + 2 MP (macro)', mainMp: 200, features: 'In-sensor 4x lossless zoom, Dual-LED flash', video: '4K@24/30fps', selfie: '16 MP f/2.4' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.3', gps: 'GPS, GLONASS, BDS, GALILEO', nfc: 'Yes (+ IR Blaster)', usb: 'USB Type-C 2.0' },
      battery: { capacityMah: 5000, wiredWatt: 120, wirelessWatt: 0 }
    },
    highlights: [
      '0–100% in just 19 minutes with included 120W charger',
      'True IP68 dust & water protection in mid-range',
      'Sharp 1.5K curved 120Hz AMOLED with Gorilla Glass Victus',
      '200MP Samsung HP3 sensor with 4x lossless zoom'
    ]
  },
  {
    slug: 'nothing-phone-2a',
    brand: 'Nothing',
    name: 'Nothing Phone (2a)',
    tagline: 'Glyph Interface • Transparent Design • Nothing OS',
    releaseYear: 2024,
    releaseDate: 'March 2024',
    pricePkr: 98999,
    priceUsd: 349,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Unique Design',
    popularity: 90,
    views: 15600,
    simulationsRun: 6890,
    dimensions: {
      heightMm: 161.7,
      widthMm: 76.3,
      thicknessMm: 8.6,
      weightG: 190,
      cornerRadiusMm: 9.5
    },
    hardware3d: {
      frameMaterial: 'matte-aluminum',
      backFinish: 'transparent-tech',
      cameraStyle: 'nothing-glyph',
      screenNotch: 'punch-hole',
      bezelMm: 2.1,
      portType: 'USB-C',
      specialFeature: '3-Zone Illuminated Glyph LEDs + Exposed Ribbon Cables'
    },
    colors: [
      { name: 'Black', hex: '#222428', frameHex: '#18191c', accentHex: '#ffffff' },
      { name: 'Milk White', hex: '#f4f4f0', frameHex: '#deded8', accentHex: '#ef4444' },
      { name: 'Special Edition', hex: '#d8d9de', frameHex: '#94a3b8', accentHex: '#2563eb' }
    ],
    osProfile: {
      family: 'nothingos',
      version: 'Nothing OS 2.6 (Android 14)',
      skinName: 'Nothing OS (Dot Matrix)',
      accentColor: '#ef4444',
      wallpaperGradient: ['#09090b', '#18181b', '#27272a'],
      antutuScore: 725000,
      zoomLevels: ['0.6x', '1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM' },
      body: { dimensions: '161.7 x 76.3 x 8.6 mm', weight: '190 g', build: 'Gorilla Glass 5 front, transparent polycarbonate back, flat frame', ipRating: 'IP54' },
      display: { type: 'AMOLED, 1B colors, 120Hz, HDR10+', sizeInches: 6.7, resolution: '1080 x 2412 pixels', ppi: 394, refreshRateHz: 120, peakNits: 1300, protection: 'Corning Gorilla Glass 5' },
      platform: { os: 'Android 14, Nothing OS 2.6', chipset: 'Dimensity 7200 Pro (4 nm)', cpu: 'Octa-core (2x2.8 GHz + 6x2.0 GHz)', gpu: 'Mali-G610 MC4' },
      memory: { variants: ['128GB / 8GB RAM', '256GB / 12GB RAM'], cardSlot: 'No', ramGb: 12 },
      camera: { main: '50 MP f/1.88 (OIS) + 50 MP f/2.2 (114° ultrawide)', mainMp: 50, features: 'Glyph fill light, Ultra XDR', video: '4K@30fps', selfie: '32 MP f/2.2' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.3', gps: 'GPS, GALILEO, GLONASS, BDS', nfc: 'Yes', usb: 'USB Type-C 2.0' },
      battery: { capacityMah: 5000, wiredWatt: 45, wirelessWatt: 0 }
    },
    highlights: [
      'Signature Glyph LED strips for timers, Uber/Zomato & notifications',
      'Ultra-clean bloatware-free Nothing OS with dot-matrix widgets',
      'Symmetrical 2.1mm uniform bezels on all 4 sides',
      'Dual 50MP cameras + lightweight 190g body'
    ]
  },
  {
    slug: 'infinix-gt-20-pro',
    brand: 'Infinix',
    name: 'Infinix GT 20 Pro',
    tagline: '144Hz AMOLED • Cyber Mecha RGB • Dedicated Gaming Chip',
    releaseYear: 2024,
    releaseDate: 'April 2024',
    pricePkr: 99999,
    priceUsd: 319,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Gaming Beast',
    popularity: 93,
    views: 19800,
    simulationsRun: 7650,
    dimensions: {
      heightMm: 164.3,
      widthMm: 75.4,
      thicknessMm: 8.15,
      weightG: 194,
      cornerRadiusMm: 7.5
    },
    hardware3d: {
      frameMaterial: 'metallic-polymer',
      backFinish: 'cyber-mecha',
      cameraStyle: 'cyber-gaming',
      screenNotch: 'punch-hole',
      bezelMm: 1.8,
      portType: 'USB-C',
      specialFeature: 'Mecha Loop RGB LED + Pixelworks Gaming Display Chip'
    },
    colors: [
      { name: 'Mecha Blue', hex: '#243b55', frameHex: '#1b2b3f', accentHex: '#38bdf8' },
      { name: 'Mecha Orange', hex: '#383635', frameHex: '#2a2928', accentHex: '#f97316' },
      { name: 'Mecha Silver', hex: '#cbd5e1', frameHex: '#94a3b8', accentHex: '#22d3ee' }
    ],
    osProfile: {
      family: 'xos',
      version: 'XOS 14 (Clean Gaming)',
      skinName: 'XOS 14 for GT',
      accentColor: '#22d3ee',
      wallpaperGradient: ['#020617', '#0f172a', '#06b6d4'],
      antutuScore: 955000,
      zoomLevels: ['1x', '2x', '3x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM' },
      body: { dimensions: '164.3 x 75.4 x 8.15 mm', weight: '194 g', build: 'Glass front, Cyber Mecha back with RGB loop', ipRating: 'IP54' },
      display: { type: 'AMOLED, 1B colors, 144Hz', sizeInches: 6.78, resolution: '1080 x 2436 pixels', ppi: 388, refreshRateHz: 144, peakNits: 1300, protection: 'Tempered Glass' },
      platform: { os: 'Android 14, XOS 14 for GT (Clean, zero ads)', chipset: 'Dimensity 8200 Ultimate (4 nm) + Pixelworks X5 Turbo', cpu: 'Octa-core (1x3.1 GHz + 3x3.0 GHz + 4x2.0 GHz)', gpu: 'Mali-G610 MC6' },
      memory: { variants: ['256GB / 12GB RAM'], cardSlot: 'No', ramGb: 12 },
      camera: { main: '108 MP f/1.75 (OIS) + 2 MP (macro) + 2 MP (depth)', mainMp: 108, features: 'Quad-LED flash, OIS', video: '4K@60fps', selfie: '32 MP f/2.2' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.3', gps: 'GPS', nfc: 'Yes (+ IR Blaster)', usb: 'USB Type-C 2.0, Bypass Charging' },
      battery: { capacityMah: 5000, wiredWatt: 45, wirelessWatt: 0 }
    },
    highlights: [
      '120fps PUBG/CODM supported via Pixelworks X5 Turbo GPU chip',
      'Bypass Charging powers motherboard directly while gaming',
      '144Hz ultra-responsive AMOLED + JBL Dual Stereo Speakers',
      'Customizable RGB Mecha Loop LED on the rear'
    ]
  },
  {
    slug: 'vivo-v30-pro',
    brand: 'Vivo',
    name: 'Vivo V30 Pro',
    tagline: 'ZEISS Triple 50MP • Aura Light Portrait • Ultra-Slim 7.45mm',
    releaseYear: 2024,
    releaseDate: 'March 2024',
    pricePkr: 169999,
    priceUsd: 549,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Portrait Studio',
    popularity: 88,
    views: 10450,
    simulationsRun: 3210,
    dimensions: {
      heightMm: 164.4,
      widthMm: 75.1,
      thicknessMm: 7.45,
      weightG: 188,
      cornerRadiusMm: 8.5
    },
    hardware3d: {
      frameMaterial: 'polished-aluminum',
      backFinish: 'ripple-glass',
      cameraStyle: 'vivo-aura',
      screenNotch: 'punch-hole',
      bezelMm: 1.7,
      portType: 'USB-C',
      specialFeature: 'Square Smart Aura Light Ring Flash'
    },
    colors: [
      { name: 'Bloom White', hex: '#f4f6f8', frameHex: '#dce2e8', accentHex: '#38bdf8' },
      { name: 'Waving Aqua', hex: '#7eb7be', frameHex: '#639ca3', accentHex: '#2dd4bf' },
      { name: 'Noble Black', hex: '#1e2024', frameHex: '#2e3138', accentHex: '#94a3b8' }
    ],
    osProfile: {
      family: 'funtouch',
      version: 'Funtouch OS 14 (Android 14)',
      skinName: 'Funtouch OS 14',
      accentColor: '#38bdf8',
      wallpaperGradient: ['#0f172a', '#155e75', '#67e8f9'],
      antutuScore: 930000,
      zoomLevels: ['0.6x', '1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM' },
      body: { dimensions: '164.4 x 75.1 x 7.45 mm', weight: '188 g', build: 'Schott Alpha glass front, glass back', ipRating: 'IP54' },
      display: { type: 'AMOLED, 1B colors, 120Hz, HDR10+', sizeInches: 6.78, resolution: '1260 x 2800 pixels', ppi: 453, refreshRateHz: 120, peakNits: 2800, protection: 'Schott Alpha' },
      platform: { os: 'Android 14, Funtouch 14', chipset: 'Dimensity 8200 (4 nm)', cpu: 'Octa-core (1x3.1 GHz + ...)', gpu: 'Mali-G610 MC6' },
      memory: { variants: ['512GB / 12GB RAM'], cardSlot: 'No', ramGb: 12 },
      camera: { main: '50 MP (VCS IMX920 OIS) + 50 MP (2x ZEISS portrait) + 50 MP (ultrawide)', mainMp: 50, features: 'ZEISS Optics, Smart Aura Light (warm/cool temp)', video: '4K@60fps', selfie: '50 MP AF f/2.0' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.3', gps: 'GPS, GLONASS, GALILEO, BDS', nfc: 'Yes', usb: 'USB Type-C 2.0' },
      battery: { capacityMah: 5000, wiredWatt: 80, wirelessWatt: 0 }
    },
    highlights: [
      'Remarkably thin 7.45mm body still packs a 5000mAh battery',
      'Four 50MP cameras (including 50MP autofocus selfie!)',
      'Adjustable color-temperature Aura Light studio ring',
      'ZEISS Biotar & Planar portrait bokeh styles'
    ]
  },
  {
    slug: 'oppo-reno-12-pro',
    brand: 'OPPO',
    name: 'OPPO Reno 12 Pro 5G',
    tagline: 'AI Eraser 2.0 • Fluid Cloud Design • 80W SuperVOOC',
    releaseYear: 2024,
    releaseDate: 'June 2024',
    pricePkr: 159999,
    priceUsd: 499,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Sleek & AI',
    popularity: 85,
    views: 8760,
    simulationsRun: 2890,
    dimensions: {
      heightMm: 161.5,
      widthMm: 74.8,
      thicknessMm: 7.4,
      weightG: 180,
      cornerRadiusMm: 8.5
    },
    hardware3d: {
      frameMaterial: 'metallic-polymer',
      backFinish: 'silky-fluid',
      cameraStyle: 'pill-dual',
      screenNotch: 'punch-hole',
      bezelMm: 1.75,
      portType: 'USB-C',
      specialFeature: 'Quad-Curved Infinite View Screen'
    },
    colors: [
      { name: 'Nebula Silver', hex: '#cfd6e2', frameHex: '#b4bece', accentHex: '#6366f1' },
      { name: 'Space Brown', hex: '#4b3b36', frameHex: '#3c2e2a', accentHex: '#d97706' }
    ],
    osProfile: {
      family: 'coloros',
      version: 'ColorOS 14.1 (Android 14)',
      skinName: 'ColorOS 14.1',
      accentColor: '#10b981',
      wallpaperGradient: ['#1e293b', '#334155', '#94a3b8'],
      antutuScore: 685000,
      zoomLevels: ['0.6x', '1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM + eSIM' },
      body: { dimensions: '161.5 x 74.8 x 7.4 mm', weight: '180 g', build: 'Gorilla Glass Victus 2 front, Sponge Bionic Cushioning', ipRating: 'IP65' },
      display: { type: 'AMOLED, 1B colors, 120Hz, HDR10+', sizeInches: 6.7, resolution: '1080 x 2412 pixels', ppi: 394, refreshRateHz: 120, peakNits: 1200, protection: 'Corning Gorilla Glass Victus 2' },
      platform: { os: 'Android 14, ColorOS 14.1', chipset: 'Dimensity 7300 Energy (4 nm)', cpu: 'Octa-core', gpu: 'Mali-G615 MC2' },
      memory: { variants: ['512GB / 12GB RAM'], cardSlot: 'microSDXC', ramGb: 12 },
      camera: { main: '50 MP (OIS) + 50 MP (2x telephoto) + 8 MP (ultrawide)', mainMp: 50, features: 'AI Eraser 2.0, AI Clear Face', video: '4K@30fps', selfie: '50 MP AF' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.4', gps: 'GPS, GLONASS, GALILEO', nfc: 'Yes (+ IR Blaster)', usb: 'USB Type-C 2.0' },
      battery: { capacityMah: 5000, wiredWatt: 80, wirelessWatt: 0 }
    },
    highlights: [
      'Featherweight 180g & 7.4mm ultra-slim drop-resistant body',
      'Dedicated 50MP 2x portrait telephoto + 50MP AF selfie',
      '80W SuperVOOC charges 1–100% in 46 minutes',
      'BeaconLink allows Bluetooth voice calls without signal'
    ]
  },
  {
    slug: 'tecno-camon-30-premier',
    brand: 'Tecno',
    name: 'Tecno Camon 30 Premier 5G',
    tagline: 'Sony IMX890 • 3x Periscope • PolarAce Imaging Chip',
    releaseYear: 2024,
    releaseDate: 'May 2024',
    pricePkr: 158999,
    priceUsd: 499,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Zoom Surprise',
    popularity: 84,
    views: 7850,
    simulationsRun: 2540,
    dimensions: {
      heightMm: 162.7,
      widthMm: 76.2,
      thicknessMm: 7.9,
      weightG: 210,
      cornerRadiusMm: 7.0
    },
    hardware3d: {
      frameMaterial: 'brushed-aluminum',
      backFinish: 'vegan-leather',
      cameraStyle: 'circle-pro',
      screenNotch: 'punch-hole',
      bezelMm: 1.6,
      portType: 'USB-C',
      specialFeature: 'Rangefinder Red Recording Dot + Knurled Lens Ring'
    },
    colors: [
      { name: 'Alps Snowy Silver', hex: '#dfe3e8', frameHex: '#b8c0cc', accentHex: '#ef4444' },
      { name: 'Hawaii Lava Black', hex: '#262426', frameHex: '#353236', accentHex: '#dc2626' }
    ],
    osProfile: {
      family: 'xos',
      version: 'HiOS 14 (Android 14)',
      skinName: 'HiOS 14',
      accentColor: '#f43f5e',
      wallpaperGradient: ['#18181b', '#3f3f46', '#f43f5e'],
      antutuScore: 940000,
      zoomLevels: ['0.6x', '1x', '3x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM' },
      body: { dimensions: '162.7 x 76.2 x 7.9 mm', weight: '210 g', build: 'Gorilla Glass 5 front, Tech-Art Leather back, Metal frame', ipRating: 'IP54' },
      display: { type: 'LTPO AMOLED, 1B colors, 120Hz', sizeInches: 6.77, resolution: '1264 x 2780 pixels', ppi: 451, refreshRateHz: 120, peakNits: 1400, protection: 'Corning Gorilla Glass 5' },
      platform: { os: 'Android 14, HiOS 14', chipset: 'Dimensity 8200 Ultimate (4 nm)', cpu: 'Octa-core', gpu: 'Mali-G610 MC6' },
      memory: { variants: ['512GB / 12GB RAM'], cardSlot: 'No', ramGb: 12 },
      camera: { main: '50 MP (IMX890 OIS) + 50 MP (3x periscope) + 50 MP (ultrawide)', mainMp: 50, features: 'Sony CXD5622GG ISP, Classic Red Dot Tally LED', video: '4K@60fps HDR', selfie: '50 MP AF' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.3', gps: 'GPS', nfc: 'Yes (+ IR Blaster)', usb: 'USB Type-C 2.0' },
      battery: { capacityMah: 5000, wiredWatt: 70, wirelessWatt: 0 }
    },
    highlights: [
      'Classic Leica-inspired rangefinder body with real metal frame',
      'Four 50MP sensors including 3x periscope telephoto',
      'LTPO 120Hz 1.5K flat display with tiny bezels',
      '512GB UFS 3.1 storage + 70W Ultra Charge included'
    ]
  },
  {
    slug: 'realme-gt-6',
    brand: 'Realme',
    name: 'Realme GT 6',
    tagline: '6000 Nits Display • Snapdragon 8s Gen 3 • 120W Charge',
    releaseYear: 2024,
    releaseDate: 'June 2024',
    pricePkr: 149999,
    priceUsd: 499,
    ptaStatus: 'PTA Approved',
    badge: 'Performance Pick',
    popularity: 87,
    views: 9600,
    simulationsRun: 3560,
    dimensions: {
      heightMm: 162.0,
      widthMm: 75.1,
      thicknessMm: 8.6,
      weightG: 199,
      cornerRadiusMm: 8.5
    },
    hardware3d: {
      frameMaterial: 'glossy-polymer',
      backFinish: 'nano-mirror',
      cameraStyle: 'pill-dual',
      screenNotch: 'punch-hole',
      bezelMm: 1.7,
      portType: 'USB-C',
      specialFeature: 'Nano Mirror Glass Deco Camera Plate'
    },
    colors: [
      { name: 'Fluid Silver', hex: '#cbd5e1', frameHex: '#94a3b8', accentHex: '#38bdf8' },
      { name: 'Razor Green', hex: '#284a3d', frameHex: '#1f3a30', accentHex: '#4ade80' }
    ],
    osProfile: {
      family: 'coloros',
      version: 'Realme UI 5.0 (Android 14)',
      skinName: 'Realme UI 5.0',
      accentColor: '#eab308',
      wallpaperGradient: ['#064e3b', '#047857', '#34d399'],
      antutuScore: 1520000,
      zoomLevels: ['0.6x', '1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE / 5G', bands5g: 'SA/NSA', sim: 'Dual Nano-SIM' },
      body: { dimensions: '162.0 x 75.1 x 8.6 mm', weight: '199 g', build: 'Gorilla Glass Victus 2 front, glass back', ipRating: 'IP65' },
      display: { type: 'LTPO AMOLED, 1B colors, 120Hz, Dolby Vision', sizeInches: 6.78, resolution: '1264 x 2780 pixels', ppi: 450, refreshRateHz: 120, peakNits: 6000, protection: 'Corning Gorilla Glass Victus 2' },
      platform: { os: 'Android 14, Realme UI 5.0', chipset: 'Snapdragon 8s Gen 3 (4 nm)', cpu: 'Octa-core (1x3.0 GHz Cortex-X4 + ...)', gpu: 'Adreno 735' },
      memory: { variants: ['256GB / 12GB RAM', '512GB / 16GB RAM'], cardSlot: 'No', ramGb: 16 },
      camera: { main: '50 MP (Sony LYT-808 OIS) + 50 MP (2x telephoto) + 8 MP (ultrawide)', mainMp: 50, features: 'Dual-LED flash, HyperTone Engine', video: '4K@60fps Dolby Vision', selfie: '32 MP' },
      comms: { wlan: 'Wi-Fi 6', bluetooth: '5.4', gps: 'Dual-band GPS', nfc: 'Yes (+ IR Blaster)', usb: 'USB Type-C 2.0' },
      battery: { capacityMah: 5500, wiredWatt: 120, wirelessWatt: 0 }
    },
    highlights: [
      '6000-nit world-brightest 8T LTPO OLED panel',
      'Snapdragon 8s Gen 3 + huge 10,014mm² Dual VC cooling',
      '5500mAh silicon-anode battery + 120W SuperVOOC',
      'Sony LYT-808 flagship main camera sensor'
    ]
  },
  {
    slug: 'redmi-13c',
    brand: 'Xiaomi',
    name: 'Redmi 13C',
    tagline: '90Hz Large Display • 50MP AI Camera • Budget Champion',
    releaseYear: 2024,
    releaseDate: 'November 2023',
    pricePkr: 31999,
    priceUsd: 115,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Budget Hit',
    popularity: 91,
    views: 26500,
    simulationsRun: 6230,
    dimensions: {
      heightMm: 168.0,
      widthMm: 78.0,
      thicknessMm: 8.1,
      weightG: 192,
      cornerRadiusMm: 7.5
    },
    hardware3d: {
      frameMaterial: 'matte-polymer',
      backFinish: 'glossy-glass',
      cameraStyle: 'iphone-dual',
      screenNotch: 'teardrop',
      bezelMm: 3.1,
      portType: 'USB-C',
      specialFeature: 'Side Fingerprint + 3.5mm Headphone Jack'
    },
    colors: [
      { name: 'Clover Green', hex: '#71a88c', frameHex: '#598a71', accentHex: '#4ade80' },
      { name: 'Midnight Black', hex: '#24262b', frameHex: '#1b1d21', accentHex: '#94a3b8' },
      { name: 'Navy Blue', hex: '#38527d', frameHex: '#2a3f62', accentHex: '#60a5fa' }
    ],
    osProfile: {
      family: 'hyperos',
      version: 'MIUI 14 / HyperOS',
      skinName: 'HyperOS Lite',
      accentColor: '#22c55e',
      wallpaperGradient: ['#064e3b', '#166534', '#86efac'],
      antutuScore: 265000,
      zoomLevels: ['1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE (4G)', bands5g: 'No (4G LTE)', sim: 'Dual Nano-SIM + dedicated microSD' },
      body: { dimensions: '168.0 x 78.0 x 8.1 mm', weight: '192 g', build: 'Gorilla Glass front, plastic frame & back', ipRating: 'Splash resistant' },
      display: { type: 'IPS LCD, 90Hz, 600 nits', sizeInches: 6.74, resolution: '720 x 1600 pixels', ppi: 260, refreshRateHz: 90, peakNits: 600, protection: 'Corning Gorilla Glass' },
      platform: { os: 'Android 13/14, MIUI 14', chipset: 'Mediatek Helio G85 (12 nm)', cpu: 'Octa-core (2x2.0 GHz + 6x1.8 GHz)', gpu: 'Mali-G52 MC2' },
      memory: { variants: ['128GB / 6GB RAM', '256GB / 8GB RAM'], cardSlot: 'microSDXC (dedicated slot)', ramGb: 8 },
      camera: { main: '50 MP f/1.8 (wide) + 2 MP (macro)', mainMp: 50, features: 'LED flash, FilmCamera filters', video: '1080p@30fps', selfie: '8 MP f/2.0' },
      comms: { wlan: 'Wi-Fi 5 dual-band', bluetooth: '5.3', gps: 'GPS, GLONASS, GALILEO', nfc: 'Region dependent', usb: 'USB Type-C 2.0 + 3.5mm jack' },
      battery: { capacityMah: 5000, wiredWatt: 18, wirelessWatt: 0 }
    },
    highlights: [
      'Unbeatable price-to-storage ratio with 256GB option under PKR 35k',
      'Smooth 90Hz 6.74" display with Gorilla Glass',
      'Dedicated microSD slot + 3.5mm headphone jack',
      'Side-mounted fingerprint sensor & USB-C'
    ]
  },
  {
    slug: 'samsung-galaxy-a15',
    brand: 'Samsung',
    name: 'Galaxy A15',
    tagline: 'Super AMOLED 90Hz • Helio G99 • 4 OS Updates',
    releaseYear: 2024,
    releaseDate: 'December 2023',
    pricePkr: 47999,
    priceUsd: 169,
    ptaStatus: 'PTA Approved (Official)',
    badge: 'Budget AMOLED',
    popularity: 93,
    views: 22100,
    simulationsRun: 5110,
    dimensions: {
      heightMm: 160.1,
      widthMm: 76.8,
      thicknessMm: 8.4,
      weightG: 200,
      cornerRadiusMm: 7.5
    },
    hardware3d: {
      frameMaterial: 'matte-polymer',
      backFinish: 'glossy-glass',
      cameraStyle: 'samsung-rings',
      screenNotch: 'teardrop',
      bezelMm: 2.8,
      portType: 'USB-C',
      specialFeature: 'Key Island Edge + 3.5mm Audio Jack'
    },
    colors: [
      { name: 'Blue Black', hex: '#222836', frameHex: '#1b202b', accentHex: '#3b82f6' },
      { name: 'Light Blue', hex: '#a8cbe8', frameHex: '#8eb6d8', accentHex: '#60a5fa' },
      { name: 'Yellow', hex: '#e9df88', frameHex: '#d4c96d', accentHex: '#facc15' }
    ],
    osProfile: {
      family: 'oneui',
      version: 'One UI 6 (Android 14)',
      skinName: 'One UI 6',
      accentColor: '#3b82f6',
      wallpaperGradient: ['#0f172a', '#1e3a8a', '#60a5fa'],
      antutuScore: 410000,
      zoomLevels: ['0.5x', '1x', '2x']
    },
    specs: {
      network: { technology: 'GSM / HSPA / LTE (4G)', bands5g: 'No (4G LTE)', sim: 'Hybrid Dual SIM' },
      body: { dimensions: '160.1 x 76.8 x 8.4 mm', weight: '200 g', build: 'Glass front, plastic back & frame', ipRating: 'No' },
      display: { type: 'Super AMOLED, 90Hz, 800 nits', sizeInches: 6.5, resolution: '1080 x 2340 pixels', ppi: 396, refreshRateHz: 90, peakNits: 800, protection: 'Standard glass' },
      platform: { os: 'Android 14, One UI 6', chipset: 'Mediatek Helio G99 (6 nm)', cpu: 'Octa-core (2x2.2 GHz + 6x2.0 GHz)', gpu: 'Mali-G57 MC2' },
      memory: { variants: ['128GB / 6GB RAM', '256GB / 8GB RAM'], cardSlot: 'microSDXC', ramGb: 8 },
      camera: { main: '50 MP f/1.8 + 5 MP (ultrawide) + 2 MP (macro)', mainMp: 50, features: 'LED flash, panorama', video: '1080p@30fps', selfie: '13 MP f/2.0' },
      comms: { wlan: 'Wi-Fi 5', bluetooth: '5.3', gps: 'GPS, GALILEO, GLONASS', nfc: 'Yes', usb: 'USB Type-C 2.0 + 3.5mm jack' },
      battery: { capacityMah: 5000, wiredWatt: 25, wirelessWatt: 0 }
    },
    highlights: [
      'True 1080p Super AMOLED 90Hz screen under PKR 50k',
      'Reliable 6nm Helio G99 processor for daily apps & light gaming',
      '4 Android OS upgrades & 5 years security patches',
      '5000mAh battery + 25W fast charging support'
    ]
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    phoneSlug: 'apple-iphone-16-pro-max',
    author: 'Hamza Tariq',
    rating: 5,
    title: 'Battery & 4K120 video are unreal',
    comment: 'Tested the 3D size here first because I was worried 6.9 inches would feel huge, then bought Desert Titanium. Easily lasts 1.5 days.',
    createdAt: '2026-10-12T10:30:00.000Z'
  },
  {
    id: 'rev-2',
    phoneSlug: 'samsung-galaxy-s24-ultra',
    author: 'Zainab Malik',
    rating: 5,
    title: 'Anti-reflective screen beats everything',
    comment: 'Using it in harsh Karachi sunlight is effortless. S-Pen + 5x zoom makes it a complete productivity device.',
    createdAt: '2026-10-18T14:15:00.000Z'
  },
  {
    id: 'rev-3',
    phoneSlug: 'redmi-note-13-pro-plus',
    author: 'Bilal Ahmed',
    rating: 4,
    title: '120W charging changed my routine',
    comment: '15 minutes while getting ready and it is nearly full. Curved display feels super premium for this price.',
    createdAt: '2026-11-02T09:00:00.000Z'
  },
  {
    id: 'rev-4',
    phoneSlug: 'infinix-gt-20-pro',
    author: 'Saad Gaming',
    rating: 5,
    title: 'Best 120fps PUBG phone under 1 lac',
    comment: 'Bypass charging keeps temperatures way lower during long matches. The simulator preview on Khizo Zone matched the clean XOS UI!',
    createdAt: '2026-11-20T18:45:00.000Z'
  },
  {
    id: 'rev-5',
    phoneSlug: 'nothing-phone-2a',
    author: 'Ayesha Khan',
    rating: 5,
    title: 'Cleanest Android under 100k',
    comment: 'Zero bloatware and the Glyph timer on the back is genuinely useful when studying.',
    createdAt: '2026-12-01T11:20:00.000Z'
  }
];

module.exports = { INITIAL_PHONES, INITIAL_REVIEWS };
