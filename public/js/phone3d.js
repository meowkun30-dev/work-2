import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const MM_TO_UNITS = 0.05; // 160mm -> 8.0 world units

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.45, hh * 0.45);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createScreenTexture(phone, colorObj, screenOn) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (!screenOn) {
    const offGrad = ctx.createLinearGradient(0, 0, 512, 1024);
    offGrad.addColorStop(0, '#090d14');
    offGrad.addColorStop(0.5, '#030508');
    offGrad.addColorStop(1, '#0c1322');
    ctx.fillStyle = offGrad;
    ctx.fillRect(0, 0, 512, 1024);
    // Subtle reflection sheen
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.lineTo(512, 340);
    ctx.lineTo(512, 510);
    ctx.lineTo(0, 290);
    ctx.closePath();
    ctx.fill();
  } else {
    const colors = phone.osProfile?.wallpaperGradient || ['#0f172a', '#1d4ed8', '#38bdf8'];
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.55, colors[1] || colors[0]);
    grad.addColorStop(1, colors[2] || colorObj?.accentHex || '#38bdf8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Decorative glowing orbs
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.arc(380, 320, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(56,189,248,0.16)';
    ctx.beginPath();
    ctx.arc(120, 740, 190, 0, Math.PI * 2);
    ctx.fill();

    // Lockscreen Clock
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 104px sans-serif';
    ctx.fillText('17:40', 256, 220);

    ctx.font = '600 24px sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText(`${phone.brand} • ${phone.osProfile?.version || '5G'}`, 256, 265);

    // Model & Specs Lockscreen Pill
    ctx.fillStyle = 'rgba(7, 11, 20, 0.56)';
    ctx.beginPath();
    ctx.roundRect(54, 720, 404, 156, 26);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(phone.name, 256, 772);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(`${phone.specs?.display?.sizeInches || 6.7}" ${phone.specs?.display?.refreshRateHz || 120}Hz • ${phone.specs?.camera?.mainMp || 50}MP`, 256, 814);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '500 18px sans-serif';
    ctx.fillText('Khizo Zone 3D Preview', 256, 850);

    // Home bar
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.roundRect(176, 985, 160, 8, 4);
    ctx.fill();
  }

  // Front cutout / bezel notch
  const notchType = phone.hardware3d?.screenNotch || 'punch-hole';
  ctx.fillStyle = '#020408';
  if (notchType === 'dynamic-island') {
    ctx.beginPath();
    ctx.roundRect(192, 26, 128, 32, 16);
    ctx.fill();
  } else if (notchType === 'teardrop') {
    ctx.beginPath();
    ctx.arc(256, 26, 18, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(256, 36, 13, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export class Phone3DViewer {
  constructor(containerEl) {
    this.container = containerEl;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.phoneGroup = null;
    this.frameMaterial = null;
    this.backMaterial = null;
    this.accentMaterials = [];
    this.screenMaterial = null;
    this.phone = null;
    this.activeColor = null;
    this.screenOn = true;
    this.autoRotate = false;
    this.animId = null;
    this.resizeObserver = null;
    this.targetCamPos = null;
  }

  init() {
    if (this.renderer) return;

    const width = Math.max(this.container.clientWidth, 300);
    const height = Math.max(this.container.clientHeight, 360);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    this.camera.position.set(5.4, 2.5, 11.2);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 6.5;
    this.controls.maxDistance = 18;
    this.controls.enablePan = false;

    // Studio Lighting Setup (highlights titanium/aluminum bevels & camera glass)
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(8, 12, 10);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 1.5);
    rimLight.position.set(-10, 4, -9);
    this.scene.add(rimLight);

    const bottomFill = new THREE.DirectionalLight(0x34d399, 0.75);
    bottomFill.position.set(2, -10, 5);
    this.scene.add(bottomFill);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);

    const animate = () => {
      this.animId = requestAnimationFrame(animate);
      if (this.targetCamPos) {
        this.camera.position.lerp(this.targetCamPos, 0.14);
        if (this.camera.position.distanceTo(this.targetCamPos) < 0.05) {
          this.camera.position.copy(this.targetCamPos);
          this.targetCamPos = null;
        }
      }
      this.controls.autoRotate = this.autoRotate;
      this.controls.autoRotateSpeed = 2.4;
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  handleResize() {
    if (!this.renderer || !this.camera || !this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  loadPhone(phone, colorIndex = 0) {
    this.init();
    this.phone = phone;
    this.activeColor = phone.colors?.[colorIndex] || {
      name: 'Obsidian',
      hex: '#262930',
      frameHex: '#3f4451',
      accentHex: '#38bdf8'
    };

    if (this.phoneGroup) {
      this.scene.remove(this.phoneGroup);
      this.phoneGroup.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }

    this.accentMaterials = [];
    this.phoneGroup = new THREE.Group();

    const dims = phone.dimensions || {
      heightMm: 162,
      widthMm: 76,
      thicknessMm: 8.3,
      cornerRadiusMm: 9
    };

    const h = dims.heightMm * MM_TO_UNITS;
    const w = dims.widthMm * MM_TO_UNITS;
    const d = dims.thicknessMm * MM_TO_UNITS;
    const r = (dims.cornerRadiusMm || 9) * MM_TO_UNITS;

    // 1. Metallic/Polymer Side Frame Chassis
    const isTitanium = (phone.hardware3d?.frameMaterial || '').includes('titanium');
    const isPolymer = (phone.hardware3d?.frameMaterial || '').includes('polymer');

    this.frameMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(this.activeColor.frameHex || this.activeColor.hex),
      metalness: isPolymer ? 0.3 : isTitanium ? 0.88 : 0.82,
      roughness: isPolymer ? 0.48 : isTitanium ? 0.28 : 0.22
    });

    const chassisShape = createRoundedRectShape(w, h, r);
    const bevel = 0.035;
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: d - bevel * 2,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 4,
      curveSegments: 18
    });
    chassisGeo.center();
    const chassisMesh = new THREE.Mesh(chassisGeo, this.frameMaterial);
    this.phoneGroup.add(chassisMesh);

    // 2. Front Glass + Active Screen
    const bezelScale = 1 - ((phone.hardware3d?.bezelMm || 1.8) * 2) / dims.widthMm;
    const screenW = w * Math.min(0.96, Math.max(0.88, bezelScale));
    const screenH = h * Math.min(0.97, Math.max(0.9, bezelScale + 0.01));

    const frontBezelMat = new THREE.MeshStandardMaterial({
      color: 0x05070c,
      metalness: 0.1,
      roughness: 0.12
    });
    const frontGlassShape = createRoundedRectShape(w * 0.98, h * 0.985, r * 0.95);
    const frontGlassGeo = new THREE.ShapeGeometry(frontGlassShape, 18);
    const frontGlassMesh = new THREE.Mesh(frontGlassGeo, frontBezelMat);
    frontGlassMesh.position.z = d / 2 + 0.004;
    this.phoneGroup.add(frontGlassMesh);

    const screenTex = createScreenTexture(phone, this.activeColor, this.screenOn);
    this.screenMaterial = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: screenTex,
      emissiveIntensity: this.screenOn ? 0.72 : 0.04,
      roughness: 0.15,
      metalness: 0.08
    });

    const screenShape = createRoundedRectShape(screenW, screenH, r * 0.85);
    const screenGeo = new THREE.ShapeGeometry(screenShape, 18);
    // Normalize UVs for ShapeGeometry
    const pos = screenGeo.attributes.position;
    const uvAttr = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uvAttr[i * 2] = (pos.getX(i) + screenW / 2) / screenW;
      uvAttr[i * 2 + 1] = (pos.getY(i) + screenH / 2) / screenH;
    }
    screenGeo.setAttribute('uv', new THREE.BufferAttribute(uvAttr, 2));

    const screenMesh = new THREE.Mesh(screenGeo, this.screenMaterial);
    screenMesh.position.z = d / 2 + 0.009;
    this.phoneGroup.add(screenMesh);

    // 3. Back Panel
    const isLeather = (phone.hardware3d?.backFinish || '').includes('leather');
    this.backMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(this.activeColor.hex),
      metalness: isLeather ? 0.05 : 0.25,
      roughness: isLeather ? 0.78 : 0.24
    });

    const backShape = createRoundedRectShape(w * 0.975, h * 0.98, r * 0.94);
    const backGeo = new THREE.ShapeGeometry(backShape, 18);
    const backMesh = new THREE.Mesh(backGeo, this.backMaterial);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -d / 2 - 0.005;
    this.phoneGroup.add(backMesh);

    // 4. Side Hardware: Buttons, SIM Tray, Antenna Lines, USB-C Port & Speaker Holes
    this._addSideHardware(w, h, d, phone);

    // 5. Model-Specific Back Camera Island
    this._addCameraModule(w, h, d, phone);

    this.scene.add(this.phoneGroup);
    this.setCameraPreset('iso');
  }

  _addSideHardware(w, h, d, phone) {
    const btnMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(this.activeColor.frameHex || '#64748b').multiplyScalar(1.08),
      metalness: 0.9,
      roughness: 0.22
    });
    const darkPortMat = new THREE.MeshStandardMaterial({
      color: 0x090d14,
      metalness: 0.4,
      roughness: 0.5
    });

    // Right edge: Power button + Volume rockers (or Camera Control)
    const powerGeo = new THREE.BoxGeometry(0.06, 0.58, 0.14);
    const powerBtn = new THREE.Mesh(powerGeo, btnMat);
    powerBtn.position.set(w / 2 + 0.02, h * 0.08, 0);
    this.phoneGroup.add(powerBtn);

    const volUpGeo = new THREE.BoxGeometry(0.06, 0.48, 0.13);
    const isIphone = phone.osProfile?.family === 'ios';
    const volX = isIphone ? -w / 2 - 0.02 : w / 2 + 0.02;
    const volUpY = isIphone ? h * 0.14 : h * 0.23;

    const volUp = new THREE.Mesh(volUpGeo, btnMat);
    volUp.position.set(volX, volUpY, 0);
    this.phoneGroup.add(volUp);

    const volDown = new THREE.Mesh(volUpGeo, btnMat);
    volDown.position.set(volX, volUpY - 0.62, 0);
    this.phoneGroup.add(volDown);

    if (isIphone) {
      // Action button
      const actionBtn = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.13), btnMat);
      actionBtn.position.set(-w / 2 - 0.02, h * 0.25, 0);
      this.phoneGroup.add(actionBtn);
    }

    // SIM Tray outline on left edge
    const simTray = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.85, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 })
    );
    simTray.position.set(-w / 2 - 0.005, -h * 0.12, 0);
    this.phoneGroup.add(simTray);

    // Bottom edge: USB-C Port + Speaker holes
    const usbcOuter = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.04, 0.16), darkPortMat);
    usbcOuter.position.set(0, -h / 2 - 0.005, 0);
    this.phoneGroup.add(usbcOuter);

    const usbcPin = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.045, 0.05), btnMat);
    usbcPin.position.set(0, -h / 2 - 0.008, 0);
    this.phoneGroup.add(usbcPin);

    for (let i = -3; i <= 3; i++) {
      if (Math.abs(i) < 2) continue;
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 12), darkPortMat);
      hole.position.set(i * 0.26, -h / 2 - 0.005, 0);
      this.phoneGroup.add(hole);
    }
  }

  _createLens(radius, depth = 0.12, ringColor = 0x1e293b) {
    const group = new THREE.Group();
    const ringMat = new THREE.MeshStandardMaterial({
      color: ringColor,
      metalness: 0.9,
      roughness: 0.2
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x030712,
      metalness: 0.95,
      roughness: 0.05
    });
    const opticMat = new THREE.MeshStandardMaterial({
      color: 0x0f2b4c,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.22,
      metalness: 0.8,
      roughness: 0.1
    });

    const outer = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.04, depth, 28), ringMat);
    outer.rotation.x = Math.PI / 2;
    group.add(outer);

    const inner = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.78, radius * 0.78, depth + 0.02, 24), glassMat);
    inner.rotation.x = Math.PI / 2;
    group.add(inner);

    const pupil = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.34, radius * 0.34, depth + 0.03, 20), opticMat);
    pupil.rotation.x = Math.PI / 2;
    group.add(pupil);

    return group;
  }

  _addCameraModule(w, h, d, phone) {
    const style = phone.hardware3d?.cameraStyle || 'samsung-rings';
    const backZ = -d / 2;
    const moduleGroup = new THREE.Group();
    moduleGroup.position.z = backZ;

    const plateauMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(this.activeColor.hex).multiplyScalar(0.85),
      metalness: 0.55,
      roughness: 0.18
    });
    const flashMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfde047,
      emissiveIntensity: 0.3,
      roughness: 0.2
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(this.activeColor.accentHex || '#38bdf8'),
      emissive: new THREE.Color(this.activeColor.accentHex || '#38bdf8'),
      emissiveIntensity: 0.65,
      roughness: 0.25
    });
    this.accentMaterials.push(accentMat);

    if (style === 'iphone-pro' || style === 'iphone-dual') {
      const size = w * 0.44;
      const pShape = createRoundedRectShape(size, size, 0.32);
      const pGeo = new THREE.ExtrudeGeometry(pShape, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03 });
      pGeo.center();
      const plateau = new THREE.Mesh(pGeo, plateauMat);
      plateau.position.set(w * 0.22, h * 0.32, -0.06);
      moduleGroup.add(plateau);

      const positions =
        style === 'iphone-pro'
          ? [
              [0.36, 0.44],
              [0.36, -0.44],
              [-0.38, 0.0]
            ]
          : [
              [0.34, 0.36],
              [-0.34, -0.36]
            ];

      positions.forEach(([lx, ly]) => {
        const lens = this._createLens(0.32, 0.14);
        lens.position.set(w * 0.22 + lx, h * 0.32 + ly, -0.14);
        moduleGroup.add(lens);
      });

      const flash = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), flashMat);
      flash.rotation.x = Math.PI / 2;
      flash.position.set(w * 0.22 - 0.36, h * 0.32 + 0.42, -0.11);
      moduleGroup.add(flash);
    } else if (style === 'pixel-visor') {
      const visorW = w * 0.86;
      const visorH = 1.05;
      const vShape = createRoundedRectShape(visorW, visorH, 0.48);
      const vGeo = new THREE.ExtrudeGeometry(vShape, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03 });
      vGeo.center();
      const visor = new THREE.Mesh(vGeo, this.frameMaterial);
      visor.position.set(0, h * 0.29, -0.09);
      moduleGroup.add(visor);

      const glassPill = new THREE.Mesh(
        new THREE.ExtrudeGeometry(createRoundedRectShape(visorW * 0.88, visorH * 0.72, 0.32), { depth: 0.04 }),
        new THREE.MeshStandardMaterial({ color: 0x05070c, metalness: 0.8, roughness: 0.1 })
      );
      glassPill.geometry.center();
      glassPill.position.set(0, h * 0.29, -0.2);
      moduleGroup.add(glassPill);

      [-0.75, 0.0, 0.72].forEach((lx) => {
        const lens = this._createLens(0.24, 0.06, 0x334155);
        lens.position.set(lx, h * 0.29, -0.22);
        moduleGroup.add(lens);
      });
    } else if (style === 'circle-pro') {
      const cy = h * 0.25;
      const ringRadius = w * 0.36;
      const island = new THREE.Mesh(
        new THREE.CylinderGeometry(ringRadius, ringRadius * 1.03, 0.18, 42),
        new THREE.MeshStandardMaterial({ color: 0x0b0f17, metalness: 0.75, roughness: 0.2 })
      );
      island.rotation.x = Math.PI / 2;
      island.position.set(0, cy, -0.09);
      moduleGroup.add(island);

      const accentRing = new THREE.Mesh(new THREE.TorusGeometry(ringRadius * 0.96, 0.025, 12, 42), accentMat);
      accentRing.position.set(0, cy, -0.18);
      moduleGroup.add(accentRing);

      [
        [-0.42, 0.42],
        [0.42, 0.42],
        [-0.42, -0.42],
        [0.42, -0.42]
      ].forEach(([lx, ly]) => {
        const lens = this._createLens(0.24, 0.1, 0x334155);
        lens.position.set(lx, cy + ly, -0.17);
        moduleGroup.add(lens);
      });
    } else if (style === 'nothing-glyph') {
      // Exposed central charging coil + 3 glowing Glyph LED bars!
      const coil = new THREE.Mesh(
        new THREE.TorusGeometry(w * 0.22, 0.06, 12, 36),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })
      );
      coil.position.set(0, 0, -0.02);
      moduleGroup.add(coil);

      const glyphTop = new THREE.Mesh(new THREE.TorusGeometry(w * 0.28, 0.035, 10, 28, Math.PI * 0.8), accentMat);
      glyphTop.rotation.z = Math.PI * 0.1;
      glyphTop.position.set(0, h * 0.25, -0.04);
      moduleGroup.add(glyphTop);

      const glyphBottom = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 0.04), accentMat);
      glyphBottom.position.set(0, -h * 0.3, -0.03);
      moduleGroup.add(glyphBottom);

      [-0.36, 0.36].forEach((lx) => {
        const lens = this._createLens(0.24, 0.12);
        lens.position.set(lx, h * 0.26, -0.08);
        moduleGroup.add(lens);
      });
    } else if (style === 'cyber-gaming') {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.11, h * 0.56, 0.04), accentMat);
      strip.rotation.z = 0.32;
      strip.position.set(-0.2, -0.35, -0.03);
      moduleGroup.add(strip);

      const pGeo = new THREE.BoxGeometry(w * 0.42, h * 0.22, 0.12);
      const plateau = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.25 }));
      plateau.position.set(w * 0.22, h * 0.31, -0.06);
      moduleGroup.add(plateau);

      [0.42, 0.0, -0.42].forEach((ly) => {
        const lens = this._createLens(0.22, 0.12);
        lens.position.set(w * 0.22, h * 0.31 + ly, -0.12);
        moduleGroup.add(lens);
      });
    } else {
      // Samsung floating rings / Vivo / Pill dual default
      const xOff = w * 0.27;
      [0.36, 0.25, 0.14].forEach((yRatio, idx) => {
        const lens = this._createLens(idx === 2 ? 0.21 : 0.26, 0.14, 0x94a3b8);
        lens.position.set(xOff, h * yRatio, -0.07);
        moduleGroup.add(lens);
      });
      const flash = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 14), flashMat);
      flash.rotation.x = Math.PI / 2;
      flash.position.set(xOff - 0.52, h * 0.3, -0.04);
      moduleGroup.add(flash);
    }

    this.phoneGroup.add(moduleGroup);
  }

  updateColor(colorObj) {
    this.activeColor = colorObj;
    if (this.frameMaterial) {
      this.frameMaterial.color.set(colorObj.frameHex || colorObj.hex);
    }
    if (this.backMaterial) {
      this.backMaterial.color.set(colorObj.hex);
    }
    for (const mat of this.accentMaterials) {
      mat.color.set(colorObj.accentHex || '#38bdf8');
      mat.emissive.set(colorObj.accentHex || '#38bdf8');
    }
    if (this.phone && this.screenMaterial) {
      const nextTex = createScreenTexture(this.phone, colorObj, this.screenOn);
      if (this.screenMaterial.map) this.screenMaterial.map.dispose();
      this.screenMaterial.map = nextTex;
      this.screenMaterial.emissiveMap = nextTex;
      this.screenMaterial.needsUpdate = true;
    }
  }

  toggleScreen() {
    this.screenOn = !this.screenOn;
    if (this.phone && this.screenMaterial) {
      const nextTex = createScreenTexture(this.phone, this.activeColor, this.screenOn);
      if (this.screenMaterial.map) this.screenMaterial.map.dispose();
      this.screenMaterial.map = nextTex;
      this.screenMaterial.emissiveMap = nextTex;
      this.screenMaterial.emissiveIntensity = this.screenOn ? 0.72 : 0.04;
      this.screenMaterial.needsUpdate = true;
    }
    return this.screenOn;
  }

  toggleAutoRotate() {
    this.autoRotate = !this.autoRotate;
    return this.autoRotate;
  }

  setCameraPreset(view) {
    const dist = 12.2;
    const map = {
      iso: new THREE.Vector3(5.6, 2.4, 10.8),
      front: new THREE.Vector3(0, 0, dist),
      back: new THREE.Vector3(0, 0, -dist),
      left: new THREE.Vector3(-dist, 0, 0),
      right: new THREE.Vector3(dist, 0, 0),
      top: new THREE.Vector3(0, dist, 0.6),
      bottom: new THREE.Vector3(0, -dist, 0.6)
    };
    this.targetCamPos = map[view] || map.iso;
    this.controls.target.set(0, 0, 0);
  }

  dispose() {
    if (this.animId) cancelAnimationFrame(this.animId);
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }
  }
}
