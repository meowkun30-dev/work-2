/**
 * Interactive Phone OS Simulator for Khizo Zone.
 * Lets customers test UI feel, camera zoom lenses, 60Hz vs 120/144Hz refresh rate,
 * dialer codes (*#06#), device specs, and real-world hand size before buying.
 */
export class PhoneSimulator {
  constructor(hostEl) {
    this.host = hostEl;
    this.phone = null;
    this.activeApp = 'home';
    this.brightness = 92;
    this.zoomIndex = 1;
    this.nightMode = false;
    this.portraitBlur = false;
    this.lastShotText = '';
    this.dialDigits = '';
    this.callStatus = '';
    this.fpsAnimId = null;
  }

  mount(phone) {
    this.stopLoops();
    this.phone = phone;
    this.activeApp = 'home';
    this.zoomIndex = Math.min(1, (phone.osProfile?.zoomLevels?.length || 2) - 1);
    this.lastShotText = '';
    this.dialDigits = '';
    this.callStatus = '';
    this.render();
  }

  stopLoops() {
    if (this.fpsAnimId) {
      cancelAnimationFrame(this.fpsAnimId);
      this.fpsAnimId = null;
    }
  }

  render() {
    this.stopLoops();
    if (!this.phone) return;
    const p = this.phone;
    const os = p.osProfile || {};
    const grads = os.wallpaperGradient || ['#0f172a', '#1e3a8a', '#38bdf8'];
    const notchClass =
      p.hardware3d?.screenNotch === 'dynamic-island'
        ? 'sim-cutout-dynamic'
        : 'sim-cutout-punch';

    const bgStyle =
      this.activeApp === 'home'
        ? `background: linear-gradient(155deg, ${grads[0]}, ${grads[1] || grads[0]}, ${grads[2] || grads[0]});`
        : 'background: #0b101d;';

    const isIos = p.osProfile?.family === 'ios';
    const navBarHtml = isIos
      ? `
          <div class="sim-navbar" style="justify-content:center; gap:14px;">
            <button class="sim-nav-btn" data-nav="home" title="Swipe Home" style="width:105px; height:5px; border-radius:99px; background:rgba(255,255,255,0.82); padding:0;"></button>
            <button class="sim-nav-btn" data-nav="specs" title="About Phone" style="font-size:0.64rem; opacity:0.78;">ⓘ</button>
          </div>
        `
      : `
          <div class="sim-navbar">
            <button class="sim-nav-btn" data-nav="back" title="Back">◁</button>
            <button class="sim-nav-btn" data-nav="home" title="Home">●</button>
            <button class="sim-nav-btn" data-nav="specs" title="About Phone">▢</button>
          </div>
        `;

    this.host.innerHTML = `
      <div class="sim-device-bezel">
        <div class="sim-screen" style="${bgStyle} filter: brightness(${this.brightness / 100});">
          <div class="sim-statusbar">
            <span>17:40</span>
            <div class="${notchClass}" aria-hidden="true"></div>
            <span>${(p.specs?.network?.technology || '').includes('5G') ? '5G' : '4G'} • 94%</span>
          </div>
          <div class="sim-app-viewport" id="simViewport">
            ${this._renderAppBody()}
          </div>
          ${navBarHtml}
        </div>
      </div>
    `;

    this._bindEvents();
    if (this.activeApp === 'display') {
      this._startFpsAnimation();
    }
  }

  _renderAppBody() {
    const p = this.phone;
    const os = p.osProfile || {};

    if (this.activeApp === 'camera') {
      const zooms = os.zoomLevels || ['0.6x', '1x', '2x'];
      const currentZoom = zooms[this.zoomIndex] || '1x';
      const zoomScale = parseFloat(currentZoom) || 1;
      const filterCss = `${this.portraitBlur ? 'contrast(1.08)' : ''} ${this.nightMode ? 'brightness(1.25) saturate(1.2)' : ''}`;

      return `
        <div class="sim-app-header">
          <span>Camera • ${p.specs?.camera?.mainMp || 50}MP</span>
          <button class="cam-btn" id="simCamClose">✕</button>
        </div>
        <div class="sim-camera-view">
          <div class="sim-camera-scene" style="transform: scale(${Math.min(2.6, Math.max(0.75, zoomScale * 0.72))}); filter: ${filterCss};">
            <div style="text-align:center;">
              <div style="font-size:2.4rem;">🏔️</div>
            </div>
          </div>
          <div style="position:relative; z-index:3; text-align:center; margin-bottom:6px;">
            <span style="font-size:0.65rem; background:rgba(0,0,0,0.62); padding:2px 9px; border-radius:99px;">
              ${currentZoom} Optical Preview ${this.nightMode ? '• Night' : ''} ${this.portraitBlur ? '• Bokeh' : ''}
            </span>
          </div>
          <div class="sim-zoom-pills">
            ${zooms
              .map(
                (z, idx) =>
                  `<button class="sim-zoom-btn ${idx === this.zoomIndex ? 'active' : ''}" data-zoom="${idx}">${z}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="sim-camera-controls">
          <button class="cam-btn ${this.nightMode ? 'active' : ''}" id="simToggleNight">🌙 Night</button>
          <button class="sim-shutter" id="simShutterBtn" title="Take Test Photo"></button>
          <button class="cam-btn ${this.portraitBlur ? 'active' : ''}" id="simTogglePortrait">👤 Portrait</button>
        </div>
        ${
          this.lastShotText
            ? `<div style="font-size:0.66rem; text-align:center; color:#6ee7b7; margin-top:4px;">${this.lastShotText}</div>`
            : ''
        }
      `;
    }

    if (this.activeApp === 'display') {
      const hz = p.specs?.display?.refreshRateHz || 120;
      const antutu = (os.antutuScore || 850000).toLocaleString();
      return `
        <div class="sim-app-header">
          <span>${hz}Hz &amp; Gaming Test</span>
          <button class="cam-btn" id="simCamClose">✕</button>
        </div>
        <div class="sim-fps-track">
          <div style="display:flex; justify-content:space-between; font-size:0.68rem; margin-bottom:4px;">
            <span>Standard 60Hz</span><span>30/60 FPS cap</span>
          </div>
          <div class="sim-fps-ball" id="ball60" style="background:#94a3b8; box-shadow:none;"></div>
        </div>
        <div class="sim-fps-track">
          <div style="display:flex; justify-content:space-between; font-size:0.68rem; margin-bottom:4px;">
            <span>This Phone (${hz}Hz)</span><span style="color:#6ee7b7;">${hz} FPS Ultra</span>
          </div>
          <div class="sim-fps-ball" id="ballMax"></div>
        </div>
        <div class="sim-widget-card" style="margin-top:4px;">
          <div><strong>Chipset:</strong> ${p.specs?.platform?.chipset || 'Flagship SoC'}</div>
          <div><strong>AnTuTu Score:</strong> <span style="color:#38bdf8;">${antutu}</span></div>
          <div><strong>Peak Brightness:</strong> ${p.specs?.display?.peakNits || 1500} nits</div>
        </div>
        <div class="sim-widget-card" id="touchPad" style="flex:1; display:grid; place-items:center; cursor:crosshair; margin-bottom:0;">
          <span id="touchStatus" style="opacity:0.85;">Tap or drag here to test touch response</span>
        </div>
      `;
    }

    if (this.activeApp === 'dialer') {
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
      return `
        <div class="sim-app-header">
          <span>Phone Dialer</span>
          <button class="cam-btn" id="simCamClose">✕</button>
        </div>
        <div class="sim-dial-display">${this.dialDigits || 'Try *#06#'}</div>
        <div class="sim-dial-pad">
          ${keys.map((k) => `<button class="sim-dial-key" data-digit="${k}">${k}</button>`).join('')}
        </div>
        <div style="display:flex; gap:6px; margin-top:8px;">
          <button class="btn-primary btn-sm" style="flex:1;" id="simCallBtn">📞 Call</button>
          <button class="cam-btn" id="simBackspaceBtn">⌫</button>
        </div>
        ${
          this.callStatus
            ? `<div class="sim-widget-card" style="margin-top:8px; font-size:0.68rem;">${this.callStatus}</div>`
            : ''
        }
      `;
    }

    if (this.activeApp === 'specs') {
      return `
        <div class="sim-app-header">
          <span>Settings → About Phone</span>
          <button class="cam-btn" id="simCamClose">✕</button>
        </div>
        <div class="sim-about-list">
          <div class="sim-about-row"><span>Device</span><strong>${p.name}</strong></div>
          <div class="sim-about-row"><span>OS Skin</span><strong>${os.skinName || os.version}</strong></div>
          <div class="sim-about-row"><span>Processor</span><strong>${p.specs?.platform?.chipset}</strong></div>
          <div class="sim-about-row"><span>RAM / Variants</span><strong>${p.specs?.memory?.variants?.[0] || '8GB'}</strong></div>
          <div class="sim-about-row"><span>Display</span><strong>${p.specs?.display?.sizeInches}" ${p.specs?.display?.refreshRateHz}Hz</strong></div>
          <div class="sim-about-row"><span>Battery</span><strong>${p.specs?.battery?.capacityMah} mAh (${p.specs?.battery?.wiredWatt}W)</strong></div>
          <div class="sim-about-row"><span>PTA Status</span><strong>${p.ptaStatus}</strong></div>
        </div>
      `;
    }

    if (this.activeApp === 'size') {
      const hMm = p.dimensions?.heightMm || 162;
      const wMm = p.dimensions?.widthMm || 76;
      const scale = 1.05;
      return `
        <div class="sim-app-header">
          <span>Hand &amp; Size Check</span>
          <button class="cam-btn" id="simCamClose">✕</button>
        </div>
        <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
          <div style="position:relative; width:${Math.round(wMm * scale)}px; height:${Math.round(hMm * scale)}px; border:2px solid #38bdf8; border-radius:14px; background:rgba(56,189,248,0.12); display:grid; place-items:center;">
            <span style="font-size:0.65rem; text-align:center;">${p.name}<br/>${hMm} × ${wMm} mm</span>
            <div style="position:absolute; bottom:4px; left:4px; width:${Math.round(54 * scale)}px; height:${Math.round(85.6 * scale)}px; border:1px dashed #fbbf24; border-radius:6px; background:rgba(251,191,36,0.12); display:grid; place-items:center; font-size:0.55rem; color:#fde68a;">
              ATM Card<br/>85.6×54
            </div>
          </div>
          <div style="font-size:0.68rem; color:#cbd5e1; text-align:center;">
            Weight: <strong>${p.dimensions?.weightG || 200}g</strong> • Thickness: <strong>${p.dimensions?.thicknessMm || 8.3}mm</strong>
          </div>
        </div>
      `;
    }

    // Default: Home Screen
    return `
      <div class="sim-home-clock">
        <div class="time">17:40</div>
        <div class="date">${os.skinName || 'Smartphone OS'}</div>
      </div>
      <div class="sim-widget-card">
        <div style="display:flex; justify-content:space-between;">
          <strong>${p.brand} ${p.name}</strong>
          <span>${p.specs?.display?.refreshRateHz || 120}Hz</span>
        </div>
        <div style="opacity:0.85; font-size:0.66rem; margin-top:2px;">
          Tap any app below to test this phone live!
        </div>
      </div>
      <div class="sim-app-grid">
        <button class="sim-icon-btn" data-open="camera">
          <span class="sim-icon-tile" style="background:linear-gradient(135deg,#f59e0b,#ef4444);">📷</span>
          <span class="sim-icon-label">Camera</span>
        </button>
        <button class="sim-icon-btn" data-open="display">
          <span class="sim-icon-tile" style="background:linear-gradient(135deg,#06b6d4,#3b82f6);">🎮</span>
          <span class="sim-icon-label">${p.specs?.display?.refreshRateHz || 120}Hz Lab</span>
        </button>
        <button class="sim-icon-btn" data-open="dialer">
          <span class="sim-icon-tile" style="background:linear-gradient(135deg,#10b981,#059669);">📞</span>
          <span class="sim-icon-label">Dialer</span>
        </button>
        <button class="sim-icon-btn" data-open="specs">
          <span class="sim-icon-tile" style="background:linear-gradient(135deg,#64748b,#334155);">⚙️</span>
          <span class="sim-icon-label">About</span>
        </button>
        <button class="sim-icon-btn" data-open="size">
          <span class="sim-icon-tile" style="background:linear-gradient(135deg,#8b5cf6,#6366f1);">📐</span>
          <span class="sim-icon-label">Size Fit</span>
        </button>
      </div>
      <div class="sim-quick-controls">
        <div style="display:flex; justify-content:space-between;">
          <span>☀️ Brightness (${p.specs?.display?.peakNits || 1500} nits max)</span>
          <span>${this.brightness}%</span>
        </div>
        <input type="range" id="simBrightnessRange" min="35" max="100" value="${this.brightness}" />
      </div>
    `;
  }

  _bindEvents() {
    this.host.querySelectorAll('[data-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeApp = btn.dataset.open;
        this.render();
      });
    });

    this.host.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nav = btn.dataset.nav;
        this.activeApp = nav === 'specs' ? 'specs' : 'home';
        this.render();
      });
    });

    const closeBtn = this.host.querySelector('#simCamClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.activeApp = 'home';
        this.render();
      });
    }

    const brightInput = this.host.querySelector('#simBrightnessRange');
    if (brightInput) {
      brightInput.addEventListener('input', (e) => {
        this.brightness = Number(e.target.value);
        const screen = this.host.querySelector('.sim-screen');
        if (screen) screen.style.filter = `brightness(${this.brightness / 100})`;
      });
    }

    // Camera controls
    this.host.querySelectorAll('[data-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.zoomIndex = Number(btn.dataset.zoom);
        this.render();
      });
    });

    const nightBtn = this.host.querySelector('#simToggleNight');
    if (nightBtn) {
      nightBtn.addEventListener('click', () => {
        this.nightMode = !this.nightMode;
        this.render();
      });
    }

    const portraitBtn = this.host.querySelector('#simTogglePortrait');
    if (portraitBtn) {
      portraitBtn.addEventListener('click', () => {
        this.portraitBlur = !this.portraitBlur;
        this.render();
      });
    }

    const shutterBtn = this.host.querySelector('#simShutterBtn');
    if (shutterBtn) {
      shutterBtn.addEventListener('click', () => {
        const zooms = this.phone.osProfile?.zoomLevels || ['1x'];
        this.lastShotText = `Saved ${this.phone.specs?.camera?.mainMp || 50}MP shot @ ${zooms[this.zoomIndex] || '1x'}`;
        this.render();
      });
    }

    // Dialer controls
    this.host.querySelectorAll('[data-digit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.dialDigits.length < 15) {
          this.dialDigits += btn.dataset.digit;
          this.callStatus = '';
          this.render();
        }
      });
    });

    const backBtn = this.host.querySelector('#simBackspaceBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        this.dialDigits = this.dialDigits.slice(0, -1);
        this.render();
      });
    }

    const callBtn = this.host.querySelector('#simCallBtn');
    if (callBtn) {
      callBtn.addEventListener('click', () => {
        if (this.dialDigits === '*#06#') {
          this.callStatus = `IMEI: 358920114820912 • ${this.phone.ptaStatus}`;
        } else if (this.dialDigits) {
          this.callStatus = `Simulating HD VoLTE call to ${this.dialDigits}...`;
        } else {
          this.callStatus = 'Dial *#06# to verify IMEI & PTA status!';
        }
        this.render();
      });
    }

    // Touch test pad
    const touchPad = this.host.querySelector('#touchPad');
    if (touchPad) {
      const updateTouch = (e) => {
        const rect = touchPad.getBoundingClientRect();
        const x = Math.round(e.clientX - rect.left);
        const y = Math.round(e.clientY - rect.top);
        const st = this.host.querySelector('#touchStatus');
        if (st) st.textContent = `Touch Active (${x}, ${y}) • 240Hz Sampling OK`;
      };
      touchPad.addEventListener('pointerdown', updateTouch);
      touchPad.addEventListener('pointermove', (e) => {
        if (e.buttons > 0) updateTouch(e);
      });
    }
  }

  _startFpsAnimation() {
    const ball60 = this.host.querySelector('#ball60');
    const ballMax = this.host.querySelector('#ballMax');
    if (!ball60 || !ballMax) return;

    const hz = this.phone?.specs?.display?.refreshRateHz || 120;
    let start = performance.now();
    let last60 = 0;

    const tick = (now) => {
      if (this.activeApp !== 'display') return;
      const elapsed = (now - start) / 1000;
      const trackWidth = 185;
      const xMax = ((Math.sin(elapsed * 3.1) + 1) / 2) * trackWidth;
      ballMax.style.transform = `translateX(${xMax}px)`;

      // Simulate stepped 60Hz/30Hz feel vs smooth panel
      if (now - last60 > (hz >= 120 ? 52 : 70)) {
        last60 = now;
        const x60 = ((Math.sin(elapsed * 3.1) + 1) / 2) * trackWidth;
        ball60.style.transform = `translateX(${x60}px)`;
      }
      this.fpsAnimId = requestAnimationFrame(tick);
    };
    this.fpsAnimId = requestAnimationFrame(tick);
  }
}
