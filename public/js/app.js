import { Phone3DViewer } from './phone3d.js';
import { PhoneSimulator } from './simulator.js';

const state = {
  phones: [],
  brands: [],
  currency: 'PKR',
  filters: {
    q: '',
    brand: 'all',
    os: 'all',
    minPrice: 0,
    maxPrice: 9999999,
    minRam: 0,
    only5g: false,
    sort: 'popular'
  },
  compareSlugs: [],
  activePhone: null
};

const els = {
  globalSearch: document.getElementById('globalSearch'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  currencyToggle: document.getElementById('currencyToggle'),
  currencyLabel: document.getElementById('currencyLabel'),
  brandList: document.getElementById('brandList'),
  priceBracketGrid: document.getElementById('priceBracketGrid'),
  osFilterGrid: document.getElementById('osFilterGrid'),
  filter5g: document.getElementById('filter5g'),
  filter12gb: document.getElementById('filter12gb'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  sortSelect: document.getElementById('sortSelect'),
  phoneGrid: document.getElementById('phoneGrid'),
  catalogTitle: document.getElementById('catalogTitle'),
  resultCount: document.getElementById('resultCount'),
  tryFeaturedBtn: document.getElementById('tryFeaturedBtn'),
  statPhones: document.getElementById('statPhones'),
  statBrands: document.getElementById('statBrands'),
  statSims: document.getElementById('statSims'),
  statReviews: document.getElementById('statReviews'),
  footerApiStatus: document.getElementById('footerApiStatus'),
  compareCountBadge: document.getElementById('compareCountBadge'),
  openCompareNavBtn: document.getElementById('openCompareNavBtn'),
  compareTray: document.getElementById('compareTray'),
  compareTrayItems: document.getElementById('compareTrayItems'),
  clearCompareBtn: document.getElementById('clearCompareBtn'),
  launchCompareBtn: document.getElementById('launchCompareBtn'),
  studioModal: document.getElementById('studioModal'),
  closeStudioBtn: document.getElementById('closeStudioBtn'),
  studioBrand: document.getElementById('studioBrand'),
  studioRelease: document.getElementById('studioRelease'),
  studioPta: document.getElementById('studioPta'),
  studioPhoneName: document.getElementById('studioPhoneName'),
  studioTagline: document.getElementById('studioTagline'),
  studioPrice: document.getElementById('studioPrice'),
  studioRating: document.getElementById('studioRating'),
  studioCompareBtn: document.getElementById('studioCompareBtn'),
  labStage: document.getElementById('labStage'),
  canvas3dHost: document.getElementById('canvas3dHost'),
  dims3dBadge: document.getElementById('dims3dBadge'),
  simOsBadge: document.getElementById('simOsBadge'),
  simHost: document.getElementById('simHost'),
  studioColorSwatches: document.getElementById('studioColorSwatches'),
  activeColorName: document.getElementById('activeColorName'),
  hardwareFeatureNote: document.getElementById('hardwareFeatureNote'),
  toggleSpinBtn: document.getElementById('toggleSpinBtn'),
  toggleScreen3dBtn: document.getElementById('toggleScreen3dBtn'),
  studioHighlights: document.getElementById('studioHighlights'),
  studioSpecsTable: document.getElementById('studioSpecsTable'),
  reviewsCount: document.getElementById('reviewsCount'),
  reviewsList: document.getElementById('reviewsList'),
  reviewForm: document.getElementById('reviewForm'),
  revAuthor: document.getElementById('revAuthor'),
  revRating: document.getElementById('revRating'),
  revTitle: document.getElementById('revTitle'),
  revComment: document.getElementById('revComment'),
  reviewFeedback: document.getElementById('reviewFeedback'),
  compareModal: document.getElementById('compareModal'),
  closeCompareBtn: document.getElementById('closeCompareBtn'),
  compareContent: document.getElementById('compareContent'),
  openAdminBtn: document.getElementById('openAdminBtn'),
  adminModal: document.getElementById('adminModal'),
  closeAdminBtn: document.getElementById('closeAdminBtn'),
  adminForm: document.getElementById('adminForm'),
  adminFeedback: document.getElementById('adminFeedback')
};

const viewer3d = new Phone3DViewer(els.canvas3dHost);
const simulator = new PhoneSimulator(els.simHost);

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPrice(phone) {
  if (state.currency === 'USD') {
    return `$${Number(phone.priceUsd || Math.round(phone.pricePkr / 280)).toLocaleString()}`;
  }
  return `Rs. ${Number(phone.pricePkr).toLocaleString()}`;
}

async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

async function loadStatsAndBrands() {
  try {
    const [health, brandsRes] = await Promise.all([apiJson('/api/health'), apiJson('/api/brands')]);
    els.statPhones.textContent = health.totalPhones;
    els.statBrands.textContent = health.totalBrands;
    els.statSims.textContent = Number(health.totalSimulations || 0).toLocaleString();
    els.statReviews.textContent = health.totalReviews;
    els.footerApiStatus.textContent = `ONLINE (${health.totalPhones} phones)`;
    state.brands = brandsRes.brands || [];
    renderBrands();
  } catch (err) {
    els.footerApiStatus.textContent = 'OFFLINE';
    console.error(err);
  }
}

function renderBrands() {
  const totalCount = state.brands.reduce((sum, b) => sum + b.count, 0);
  const allBtn = `
    <button class="brand-btn ${state.filters.brand === 'all' ? 'active' : ''}" data-brand="all">
      <span>All Brands</span>
      <span class="brand-count">${totalCount}</span>
    </button>
  `;
  const items = state.brands
    .map(
      (b) => `
      <button class="brand-btn ${state.filters.brand.toLowerCase() === b.name.toLowerCase() ? 'active' : ''}" data-brand="${esc(b.name)}">
        <span>${esc(b.name)}</span>
        <span class="brand-count">${b.count}</span>
      </button>
    `
    )
    .join('');

  els.brandList.innerHTML = allBtn + items;
  els.brandList.querySelectorAll('.brand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filters.brand = btn.dataset.brand;
      renderBrands();
      fetchPhones();
    });
  });
}

async function fetchPhones() {
  const params = new URLSearchParams();
  if (state.filters.q) params.set('q', state.filters.q);
  if (state.filters.brand !== 'all') params.set('brand', state.filters.brand);
  if (state.filters.os !== 'all') params.set('os', state.filters.os);
  if (state.filters.minPrice > 0) params.set('minPrice', String(state.filters.minPrice));
  if (state.filters.maxPrice < 9999999) params.set('maxPrice', String(state.filters.maxPrice));
  if (state.filters.minRam > 0) params.set('minRam', String(state.filters.minRam));
  if (state.filters.only5g) params.set('only5g', 'true');
  params.set('sort', state.filters.sort);

  try {
    const data = await apiJson(`/api/phones?${params.toString()}`);
    state.phones = data.phones || [];
    renderCatalog();
  } catch (err) {
    els.phoneGrid.innerHTML = `<p style="color:#fca5a5;">Failed to load phones: ${esc(err.message)}</p>`;
  }
}

function renderCatalog() {
  const brandTitle = state.filters.brand === 'all' ? 'All Smartphones' : `${state.filters.brand} Phones`;
  els.catalogTitle.textContent = brandTitle;
  els.resultCount.textContent = `${state.phones.length} phone${state.phones.length === 1 ? '' : 's'} matching filters`;

  if (state.phones.length === 0) {
    els.phoneGrid.innerHTML = `
      <div class="filter-card" style="grid-column:1/-1; text-align:center; padding:2.5rem;">
        <h3>No matching phones found</h3>
        <p style="color:var(--text-muted);">Try clearing your search or price bracket filters.</p>
      </div>
    `;
    return;
  }

  els.phoneGrid.innerHTML = state.phones
    .map((p) => {
      const color = p.colors?.[0] || { hex: '#334155', accentHex: '#38bdf8' };
      const grads = p.osProfile?.wallpaperGradient || ['#0f172a', '#1d4ed8', '#38bdf8'];
      const isCompared = state.compareSlugs.includes(p.slug);
      return `
        <article class="phone-card">
          <div class="card-top">
            <span class="card-badge">${esc(p.badge || p.ptaStatus)}</span>
            <span class="card-rating">★ ${p.ratingAvg || '4.5'} (${p.ratingCount || 0})</span>
          </div>

          <div class="card-visual" data-open-studio="${esc(p.slug)}" title="Inspect 3D Model & Try Simulator">
            <div class="mini-phone-front">
              <div class="mini-notch"></div>
              <div class="mini-screen-glow" style="background:linear-gradient(155deg, ${esc(grads[0])}, ${esc(grads[1] || grads[0])}, ${esc(grads[2] || color.accentHex)});"></div>
            </div>
            <div class="mini-phone-back" style="background:${esc(color.hex)};">
              <div class="mini-cam-module">
                <span class="mini-cam-lens"></span>
                <span class="mini-cam-lens"></span>
                <span class="mini-cam-lens"></span>
              </div>
            </div>
            <span class="card-3d-tag">360° 3D + OS Sim</span>
          </div>

          <div class="card-title-row">
            <div>
              <div class="card-brand">${esc(p.brand)}</div>
              <h3 class="card-title">${esc(p.name)}</h3>
            </div>
            <div class="card-price">${formatPrice(p)}</div>
          </div>

          <div class="card-specs">
            <div class="card-spec-pill" title="Display">📱 ${p.specs?.display?.sizeInches || 6.7}" ${p.specs?.display?.refreshRateHz || 120}Hz</div>
            <div class="card-spec-pill" title="Camera">📷 ${p.specs?.camera?.mainMp || 50}MP Main</div>
            <div class="card-spec-pill" title="Chipset">⚡ ${esc(p.specs?.platform?.chipset?.split('(')[0] || '5G SoC')}</div>
            <div class="card-spec-pill" title="Battery">🔋 ${p.specs?.battery?.capacityMah || 5000}mAh • ${p.specs?.battery?.wiredWatt || 25}W</div>
          </div>

          <div class="card-actions">
            <button class="btn-card-sim" data-open-studio="${esc(p.slug)}">3D View &amp; Try Phone</button>
            <button class="btn-card-compare ${isCompared ? 'selected' : ''}" data-toggle-compare="${esc(p.slug)}">
              ${isCompared ? '✓ Added' : '+ Compare'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  els.phoneGrid.querySelectorAll('[data-open-studio]').forEach((el) => {
    el.addEventListener('click', () => openStudio(el.dataset.openStudio));
  });
  els.phoneGrid.querySelectorAll('[data-toggle-compare]').forEach((btn) => {
    btn.addEventListener('click', () => toggleCompare(btn.dataset.toggleCompare));
  });
}

async function openStudio(slug) {
  try {
    const { phone } = await apiJson(`/api/phones/${encodeURIComponent(slug)}?track=1`);
    state.activePhone = phone;

    // Log simulation usage asynchronously
    apiJson(`/api/phones/${encodeURIComponent(slug)}/simulate-log`, { method: 'POST' })
      .then(() => loadStatsAndBrands())
      .catch(() => {});

    els.studioBrand.textContent = phone.brand;
    els.studioRelease.textContent = phone.releaseDate || phone.releaseYear;
    els.studioPta.textContent = phone.ptaStatus || 'PTA Verified';
    els.studioPhoneName.textContent = phone.name;
    els.studioTagline.textContent = phone.tagline;
    els.studioPrice.textContent = formatPrice(phone);
    els.studioRating.textContent = `★ ${phone.ratingAvg} (${phone.ratingCount} reviews)`;
    els.dims3dBadge.textContent = `${phone.dimensions?.heightMm} × ${phone.dimensions?.widthMm} × ${phone.dimensions?.thicknessMm} mm • ${phone.dimensions?.weightG}g`;
    els.simOsBadge.textContent = `${phone.osProfile?.skinName || 'OS'} • ${phone.specs?.display?.refreshRateHz || 120}Hz`;
    els.hardwareFeatureNote.textContent = `Hardware Note: ${phone.hardware3d?.specialFeature || 'Drag to rotate 360°'}`;

    updateStudioCompareButton();
    renderColorSwatches(phone);
    renderHighlightsAndSpecs(phone);
    renderReviews(phone.reviews || []);

    els.studioModal.hidden = false;
    document.body.style.overflow = 'hidden';

    // Mount 3D Viewer & Phone Simulator after modal is visible so container dimensions are accurate
    requestAnimationFrame(() => {
      viewer3d.loadPhone(phone, 0);
      viewer3d.handleResize();
      simulator.mount(phone);
    });
  } catch (err) {
    alert(`Could not open phone studio: ${err.message}`);
  }
}

function closeStudio() {
  els.studioModal.hidden = true;
  document.body.style.overflow = '';
  simulator.stopLoops();
}

function renderColorSwatches(phone) {
  const colors = phone.colors || [{ name: 'Default', hex: '#334155', frameHex: '#1e293b', accentHex: '#38bdf8' }];
  els.activeColorName.textContent = colors[0].name;
  els.studioColorSwatches.innerHTML = colors
    .map(
      (c, idx) => `
      <button
        class="swatch-btn ${idx === 0 ? 'active' : ''}"
        style="background:${esc(c.hex)};"
        title="${esc(c.name)}"
        data-color-idx="${idx}"
        aria-label="Color ${esc(c.name)}"
      ></button>
    `
    )
    .join('');

  els.studioColorSwatches.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.colorIdx);
      const selected = colors[idx];
      els.studioColorSwatches.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      els.activeColorName.textContent = selected.name;
      viewer3d.updateColor(selected);
    });
  });
}

function renderHighlightsAndSpecs(phone) {
  els.studioHighlights.innerHTML = (phone.highlights || [])
    .map((h) => `<li>${esc(h)}</li>`)
    .join('');

  const s = phone.specs || {};
  const groups = [
    {
      title: 'Network & Launch',
      rows: [
        ['Technology', s.network?.technology],
        ['5G Support', s.network?.bands5g],
        ['SIM', s.network?.sim],
        ['Released', phone.releaseDate]
      ]
    },
    {
      title: 'Body & Design',
      rows: [
        ['Dimensions', s.body?.dimensions],
        ['Weight', s.body?.weight],
        ['Build', s.body?.build],
        ['Water / Dust', s.body?.ipRating]
      ]
    },
    {
      title: 'Display',
      rows: [
        ['Panel Type', s.display?.type],
        ['Size', `${s.display?.sizeInches} inches`],
        ['Resolution', `${s.display?.resolution} (~${s.display?.ppi} ppi)`],
        ['Refresh / Peak', `${s.display?.refreshRateHz}Hz • ${s.display?.peakNits} nits`],
        ['Protection', s.display?.protection]
      ]
    },
    {
      title: 'Platform & Memory',
      rows: [
        ['OS', s.platform?.os],
        ['Chipset', s.platform?.chipset],
        ['CPU / GPU', `${s.platform?.cpu} / ${s.platform?.gpu}`],
        ['Variants', (s.memory?.variants || []).join(' | ')],
        ['Card Slot', s.memory?.cardSlot]
      ]
    },
    {
      title: 'Camera & Video',
      rows: [
        ['Main Camera', s.camera?.main],
        ['Features', s.camera?.features],
        ['Video', s.camera?.video],
        ['Selfie Camera', s.camera?.selfie]
      ]
    },
    {
      title: 'Battery & Connectivity',
      rows: [
        ['Capacity', `${s.battery?.capacityMah} mAh`],
        ['Charging', `${s.battery?.wiredWatt}W Wired • ${s.battery?.wirelessWatt || 0}W Wireless`],
        ['WLAN / BT', `${s.comms?.wlan} • Bluetooth ${s.comms?.bluetooth}`],
        ['USB / NFC', `${s.comms?.usb} • NFC: ${s.comms?.nfc}`]
      ]
    }
  ];

  els.studioSpecsTable.innerHTML = groups
    .map(
      (g) => `
      <div class="spec-group">
        <div class="spec-group-title">${esc(g.title)}</div>
        ${g.rows
          .map(
            ([k, v]) => `
            <div class="spec-row">
              <div class="spec-key">${esc(k)}</div>
              <div class="spec-val">${esc(v || '—')}</div>
            </div>
          `
          )
          .join('')}
      </div>
    `
    )
    .join('');
}

function renderReviews(reviews) {
  els.reviewsCount.textContent = reviews.length;
  if (reviews.length === 0) {
    els.reviewsList.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">No reviews yet. Be the first to review after trying the simulator!</p>';
    return;
  }

  els.reviewsList.innerHTML = reviews
    .map((r) => {
      const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
      const dateStr = new Date(r.createdAt).toLocaleDateString();
      return `
        <div class="review-item">
          <div class="review-top">
            <strong>${esc(r.author)}</strong>
            <span class="review-stars">${stars}</span>
          </div>
          <div class="review-title">${esc(r.title)} <span style="font-weight:400; color:var(--text-muted); font-size:0.75rem;">• ${esc(dateStr)}</span></div>
          <p class="review-comment">${esc(r.comment)}</p>
        </div>
      `;
    })
    .join('');
}

function toggleCompare(slug) {
  const idx = state.compareSlugs.indexOf(slug);
  if (idx >= 0) {
    state.compareSlugs.splice(idx, 1);
  } else {
    if (state.compareSlugs.length >= 3) {
      state.compareSlugs.shift();
    }
    state.compareSlugs.push(slug);
  }
  updateCompareTray();
  renderCatalog();
  updateStudioCompareButton();
}

function updateStudioCompareButton() {
  if (!state.activePhone) return;
  const added = state.compareSlugs.includes(state.activePhone.slug);
  els.studioCompareBtn.textContent = added ? '✓ In Compare' : '+ Compare';
}

function updateCompareTray() {
  els.compareCountBadge.textContent = state.compareSlugs.length;
  if (state.compareSlugs.length === 0) {
    els.compareTray.hidden = true;
    return;
  }
  els.compareTray.hidden = false;
  els.compareTrayItems.innerHTML = state.compareSlugs
    .map((slug) => {
      const found = state.phones.find((p) => p.slug === slug);
      const label = found ? `${found.brand} ${found.name}` : slug;
      return `
        <span class="tray-chip">
          ${esc(label)}
          <button data-remove-compare="${esc(slug)}" aria-label="Remove">✕</button>
        </span>
      `;
    })
    .join('');

  els.compareTrayItems.querySelectorAll('[data-remove-compare]').forEach((btn) => {
    btn.addEventListener('click', () => toggleCompare(btn.dataset.removeCompare));
  });
}

async function openCompareModal() {
  if (state.compareSlugs.length < 2) {
    alert('Select at least 2 phones (+ Compare) to run a side-by-side comparison.');
    return;
  }
  try {
    const data = await apiJson(`/api/compare?ids=${encodeURIComponent(state.compareSlugs.join(','))}`);
    const list = data.phones || [];
    if (list.length < 2) return;

    const minPrice = Math.min(...list.map((p) => p.pricePkr));
    const maxHz = Math.max(...list.map((p) => p.specs?.display?.refreshRateHz || 0));
    const maxMah = Math.max(...list.map((p) => p.specs?.battery?.capacityMah || 0));
    const maxAntutu = Math.max(...list.map((p) => p.osProfile?.antutuScore || 0));

    const rows = [
      ['Price', (p) => formatPrice(p), (p) => p.pricePkr === minPrice],
      ['PTA Status', (p) => p.ptaStatus, () => false],
      ['Display', (p) => `${p.specs?.display?.sizeInches}" • ${p.specs?.display?.refreshRateHz}Hz • ${p.specs?.display?.peakNits} nits`, (p) => (p.specs?.display?.refreshRateHz || 0) === maxHz],
      ['Chipset', (p) => p.specs?.platform?.chipset, () => false],
      ['AnTuTu Benchmark', (p) => (p.osProfile?.antutuScore || 0).toLocaleString(), (p) => (p.osProfile?.antutuScore || 0) === maxAntutu],
      ['RAM / Storage', (p) => (p.specs?.memory?.variants || []).join(', '), () => false],
      ['Main Camera', (p) => p.specs?.camera?.main, () => false],
      ['Selfie Camera', (p) => p.specs?.camera?.selfie, () => false],
      ['Battery & Charge', (p) => `${p.specs?.battery?.capacityMah} mAh • ${p.specs?.battery?.wiredWatt}W`, (p) => (p.specs?.battery?.capacityMah || 0) === maxMah],
      ['Weight & Size', (p) => `${p.specs?.body?.dimensions} (${p.specs?.body?.weight})`, () => false]
    ];

    els.compareContent.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Specification</th>
            ${list.map((p) => `<th>${esc(p.brand)} ${esc(p.name)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              ([label, getter, isWin]) => `
              <tr>
                <th>${esc(label)}</th>
                ${list
                  .map((p) => `<td class="${isWin(p) ? 'winner-cell' : ''}">${esc(getter(p))}</td>`)
                  .join('')}
              </tr>
            `
            )
            .join('')}
        </tbody>
      </table>
    `;
    els.compareModal.hidden = false;
  } catch (err) {
    alert(`Compare error: ${err.message}`);
  }
}

function bindGlobalEvents() {
  let searchTimer = null;
  els.globalSearch.addEventListener('input', () => {
    const val = els.globalSearch.value.trim();
    els.clearSearchBtn.hidden = val.length === 0;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.filters.q = val;
      fetchPhones();
    }, 200);
  });

  els.clearSearchBtn.addEventListener('click', () => {
    els.globalSearch.value = '';
    els.clearSearchBtn.hidden = true;
    state.filters.q = '';
    fetchPhones();
  });

  els.currencyToggle.addEventListener('click', () => {
    state.currency = state.currency === 'PKR' ? 'USD' : 'PKR';
    els.currencyLabel.textContent = state.currency === 'PKR' ? 'PKR Rs.' : 'USD $';
    renderCatalog();
    if (state.activePhone && !els.studioModal.hidden) {
      els.studioPrice.textContent = formatPrice(state.activePhone);
    }
  });

  els.priceBracketGrid.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.priceBracketGrid.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filters.minPrice = Number(btn.dataset.min);
      state.filters.maxPrice = Number(btn.dataset.max);
      fetchPhones();
    });
  });

  els.osFilterGrid.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.osFilterGrid.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filters.os = btn.dataset.os;
      fetchPhones();
    });
  });

  els.filter5g.addEventListener('change', () => {
    state.filters.only5g = els.filter5g.checked;
    fetchPhones();
  });

  els.filter12gb.addEventListener('change', () => {
    state.filters.minRam = els.filter12gb.checked ? 12 : 0;
    fetchPhones();
  });

  els.sortSelect.addEventListener('change', () => {
    state.filters.sort = els.sortSelect.value;
    fetchPhones();
  });

  els.resetFiltersBtn.addEventListener('click', () => {
    state.filters = {
      q: '',
      brand: 'all',
      os: 'all',
      minPrice: 0,
      maxPrice: 9999999,
      minRam: 0,
      only5g: false,
      sort: 'popular'
    };
    els.globalSearch.value = '';
    els.clearSearchBtn.hidden = true;
    els.filter5g.checked = false;
    els.filter12gb.checked = false;
    els.sortSelect.value = 'popular';
    els.priceBracketGrid.querySelectorAll('.filter-chip').forEach((b, i) => b.classList.toggle('active', i === 0));
    els.osFilterGrid.querySelectorAll('.filter-chip').forEach((b, i) => b.classList.toggle('active', i === 0));
    renderBrands();
    fetchPhones();
  });

  els.tryFeaturedBtn.addEventListener('click', () => {
    const first = state.phones[0];
    if (first) openStudio(first.slug);
  });

  // Studio Modal Controls
  els.closeStudioBtn.addEventListener('click', closeStudio);
  els.studioModal.addEventListener('click', (e) => {
    if (e.target === els.studioModal) closeStudio();
  });

  els.studioCompareBtn.addEventListener('click', () => {
    if (state.activePhone) toggleCompare(state.activePhone.slug);
  });

  document.querySelectorAll('.lab-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lab-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const mode = tab.dataset.mode;
      els.labStage.className = `lab-stage mode-${mode}`;
      requestAnimationFrame(() => viewer3d.handleResize());
    });
  });

  document.querySelectorAll('.cam-btn[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cam-btn[data-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      viewer3d.setCameraPreset(btn.dataset.view);
    });
  });

  els.toggleSpinBtn.addEventListener('click', () => {
    const spinning = viewer3d.toggleAutoRotate();
    els.toggleSpinBtn.classList.toggle('active', spinning);
  });

  els.toggleScreen3dBtn.addEventListener('click', () => {
    const isOn = viewer3d.toggleScreen();
    els.toggleScreen3dBtn.textContent = isOn ? '⏻ Screen On' : '⏻ Screen Off';
  });

  // Review form submission
  els.reviewForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.activePhone) return;
    els.reviewFeedback.textContent = 'Posting...';
    try {
      const payload = {
        author: els.revAuthor.value.trim(),
        rating: Number(els.revRating.value),
        title: els.revTitle.value.trim() || 'Buyer Review',
        comment: els.revComment.value.trim()
      };
      await apiJson(`/api/phones/${encodeURIComponent(state.activePhone.slug)}/reviews`, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      els.reviewForm.reset();
      els.reviewFeedback.textContent = 'Review published!';
      const refreshed = await apiJson(`/api/phones/${encodeURIComponent(state.activePhone.slug)}`);
      state.activePhone = refreshed.phone;
      els.studioRating.textContent = `★ ${refreshed.phone.ratingAvg} (${refreshed.phone.ratingCount} reviews)`;
      renderReviews(refreshed.phone.reviews || []);
      loadStatsAndBrands();
      fetchPhones();
    } catch (err) {
      els.reviewFeedback.textContent = err.message;
    }
  });

  // Compare Modal
  els.openCompareNavBtn.addEventListener('click', openCompareModal);
  els.launchCompareBtn.addEventListener('click', openCompareModal);
  els.clearCompareBtn.addEventListener('click', () => {
    state.compareSlugs = [];
    updateCompareTray();
    renderCatalog();
    updateStudioCompareButton();
  });
  els.closeCompareBtn.addEventListener('click', () => {
    els.compareModal.hidden = true;
  });
  els.compareModal.addEventListener('click', (e) => {
    if (e.target === els.compareModal) els.compareModal.hidden = true;
  });

  // Admin Modal
  els.openAdminBtn.addEventListener('click', () => {
    els.adminFeedback.textContent = '';
    els.adminModal.hidden = false;
  });
  els.closeAdminBtn.addEventListener('click', () => {
    els.adminModal.hidden = true;
  });
  els.adminModal.addEventListener('click', (e) => {
    if (e.target === els.adminModal) els.adminModal.hidden = true;
  });

  els.adminForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    els.adminFeedback.textContent = 'Saving phone to backend...';
    const key = document.getElementById('admKey').value.trim();
    const payload = {
      brand: document.getElementById('admBrand').value.trim(),
      name: document.getElementById('admName').value.trim(),
      pricePkr: Number(document.getElementById('admPrice').value),
      tagline: document.getElementById('admTagline').value.trim(),
      chipset: document.getElementById('admChipset').value.trim(),
      cameraStyle: document.getElementById('admCameraStyle').value,
      osFamily: document.getElementById('admOsFamily').value,
      screenInches: Number(document.getElementById('admScreenInches').value),
      refreshRateHz: Number(document.getElementById('admHz').value),
      ramGb: Number(document.getElementById('admRam').value),
      batteryMah: Number(document.getElementById('admBattery').value),
      mainCamera: document.getElementById('admCamera').value.trim(),
      primaryColor: document.getElementById('admColor').value
    };

    try {
      const { phone } = await apiJson('/api/admin/phones', {
        method: 'POST',
        headers: { 'x-admin-key': key },
        body: JSON.stringify(payload)
      });
      els.adminFeedback.textContent = `Added ${phone.brand} ${phone.name}! Opening Studio...`;
      await loadStatsAndBrands();
      await fetchPhones();
      setTimeout(() => {
        els.adminModal.hidden = true;
        openStudio(phone.slug);
      }, 500);
    } catch (err) {
      els.adminFeedback.textContent = err.message;
    }
  });
}

bindGlobalEvents();
loadStatsAndBrands();
fetchPhones();
