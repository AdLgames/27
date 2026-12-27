// 27700 Studio — Interactive Three.js 3D Watch Studio with 2048px Procedural PBR Textures + 2D Fallback
const FINISHES = {
  brass: { base: '#C6A664', highlight: '#DFC589', shadow: '#8B6E36', metalness: 0.86, roughness: 0.34, indexFill: '#F8F6F0', gmtColor: '#B83C2E', label: 'Brushed Brass' },
  copper: { base: '#B5704C', highlight: '#D59370', shadow: '#7D4629', metalness: 0.84, roughness: 0.36, indexFill: '#F8F6F0', gmtColor: '#F3EEE4', label: 'Brushed Copper' },
  steel: { base: '#C4C8CE', highlight: '#E2E5E9', shadow: '#8D9299', metalness: 0.88, roughness: 0.28, indexFill: '#1C283A', gmtColor: '#A82E26', label: 'Brushed Silver Steel' }
};

const state = {
  finish: 'brass',
  movement: 'nh35',
  lume: 'day',
  rotY: -0.22,
  rotX: 0.14,
  targetY: -0.22,
  targetX: 0.14,
  dragging: false,
  lastX: 0,
  lastY: 0
};

const canvas = document.getElementById('WatchStudioCanvas');
const stage = document.getElementById('WatchStage');
const modeLabel = document.getElementById('StudioRenderMode');
const finishReadout = document.getElementById('ActiveFinishLabel');
const movementReadout = document.getElementById('ActiveMovementLabel');
const lumeReadout = document.getElementById('ActiveLumeLabel');
const specPill = document.getElementById('StudioSpecPill');

const drawThamesPath = (ctx, w) => {
  ctx.beginPath();
  ctx.moveTo(0, w * 0.62);
  ctx.bezierCurveTo(w * 0.14, w * 0.56, w * 0.22, w * 0.70, w * 0.34, w * 0.61);
  ctx.bezierCurveTo(w * 0.44, w * 0.53, w * 0.49, w * 0.42, w * 0.58, w * 0.43);
  ctx.bezierCurveTo(w * 0.67, w * 0.44, w * 0.70, w * 0.59, w * 0.78, w * 0.57);
  ctx.bezierCurveTo(w * 0.85, w * 0.55, w * 0.90, w * 0.44, w, w * 0.48);
};

// Procedural 2048px PBR Canvas Maps (Albedo + Bump + Roughness)
const buildDialMaps = (finishKey, size = 2048) => {
  const pal = FINISHES[finishKey] || FINISHES.brass;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  // Base brushed metallic gradient
  const grad = ctx.createRadialGradient(cx * 0.82, cy * 0.74, size * 0.05, cx, cy, size * 0.65);
  grad.addColorStop(0, pal.highlight);
  grad.addColorStop(0.55, pal.base);
  grad.addColorStop(1, pal.shadow);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#909090';
  bCtx.fillRect(0, 0, size, size);

  // Horizontal hair-line brushing
  for (let i = 0; i < 650; i++) {
    const y = (i / 650) * size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.035)';
    ctx.fillRect(0, y, size, 1.4);
  }

  // Subtle EPSG:27700 Cartesian Grid
  ctx.strokeStyle = finishKey === 'steel' ? 'rgba(14,31,56,0.09)' : 'rgba(20,16,8,0.09)';
  ctx.lineWidth = size * 0.0012;
  const step = size / 10;
  for (let g = step; g < size; g += step) {
    ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(size, g); ctx.stroke();
  }

  // Deterministic central London arterial road geometry
  const roads = [
    [[0.12, 0.25], [0.48, 0.34], [0.85, 0.28]],
    [[0.10, 0.42], [0.40, 0.46], [0.92, 0.38]],
    [[0.22, 0.12], [0.36, 0.52], [0.30, 0.90]],
    [[0.52, 0.08], [0.55, 0.46], [0.62, 0.92]],
    [[0.72, 0.10], [0.64, 0.48], [0.76, 0.88]],
    [[0.18, 0.78], [0.50, 0.70], [0.86, 0.76]],
    [[0.30, 0.22], [0.60, 0.30], [0.82, 0.18]],
    [[0.14, 0.50], [0.52, 0.36], [0.88, 0.52]],
    [[0.44, 0.14], [0.46, 0.84]],
    [[0.28, 0.40], [0.68, 0.66]],
    [[0.78, 0.22], [0.22, 0.70]]
  ];
  ctx.lineCap = 'round';
  bCtx.lineCap = 'round';
  roads.forEach((pts, idx) => {
    const lw = idx < 5 ? size * 0.0055 : size * 0.003;
    ctx.strokeStyle = finishKey === 'steel' ? 'rgba(22,36,56,0.34)' : 'rgba(22,17,10,0.38)';
    ctx.lineWidth = lw;
    ctx.beginPath();
    pts.forEach(([x, y], pIdx) => (pIdx === 0 ? ctx.moveTo(x * size, y * size) : ctx.lineTo(x * size, y * size)));
    ctx.stroke();

    bCtx.strokeStyle = '#606060';
    bCtx.lineWidth = lw * 1.1;
    bCtx.beginPath();
    pts.forEach(([x, y], pIdx) => (pIdx === 0 ? bCtx.moveTo(x * size, y * size) : bCtx.lineTo(x * size, y * size)));
    bCtx.stroke();
  });

  // Secondary micro-streets radiating inside circle
  for (let a = 0; a < 48; a++) {
    const ang = (a / 48) * Math.PI * 2;
    const r0 = size * (0.12 + ((a * 37) % 18) * 0.012);
    const r1 = r0 + size * (0.08 + ((a * 19) % 12) * 0.008);
    ctx.strokeStyle = finishKey === 'steel' ? 'rgba(22,36,56,0.18)' : 'rgba(22,17,10,0.20)';
    ctx.lineWidth = size * 0.0018;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang + 0.06) * r1, cy + Math.sin(ang + 0.06) * r1);
    ctx.stroke();
  }

  // Deep-etched River Thames S-bend with dark navy lacquer infill
  drawThamesPath(bCtx, size);
  bCtx.strokeStyle = '#141414';
  bCtx.lineWidth = size * 0.072;
  bCtx.lineCap = 'round';
  bCtx.stroke();

  drawThamesPath(ctx, size);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = size * 0.078;
  ctx.stroke();

  drawThamesPath(ctx, size);
  ctx.strokeStyle = '#0D213B';
  ctx.lineWidth = size * 0.064;
  ctx.stroke();

  drawThamesPath(ctx, size);
  ctx.strokeStyle = 'rgba(60, 108, 162, 0.25)';
  ctx.lineWidth = size * 0.020;
  ctx.stroke();

  // Outer minute track
  ctx.strokeStyle = finishKey === 'steel' ? '#1A2434' : 'rgba(18,16,12,0.55)';
  for (let m = 0; m < 60; m++) {
    const ang = (m / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = m % 5 === 0;
    const rOuter = size * 0.468;
    const rInner = isHour ? size * 0.436 : size * 0.452;
    ctx.lineWidth = isHour ? size * 0.0035 : size * 0.0016;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
    ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
    ctx.stroke();
  }

  // Micro-etched British National Grid coordinates above 6 o'clock (sterile upper dial)
  ctx.fillStyle = finishKey === 'steel' ? '#111A28' : '#1B1610';
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(size * 0.017)}px monospace`;
  ctx.fillText('TQ 300 804  EPSG:27700', cx, size * 0.725);
  ctx.font = `400 ${Math.round(size * 0.013)}px monospace`;
  ctx.fillText("51°30'26\"N  0°07'39\"W", cx, size * 0.752);

  return { colorCanvas, bumpCanvas };
};

// Synchronise UI buttons & labels
const updateUI = () => {
  const pal = FINISHES[state.finish] || FINISHES.brass;
  if (finishReadout) finishReadout.textContent = pal.label;
  if (movementReadout) movementReadout.textContent = state.movement === 'nh34' ? 'NH34 GMT (2.80 mm stack)' : 'NH35 / NH38 (No-Date)';
  if (lumeReadout) lumeReadout.textContent = state.lume === 'night' ? 'Lume Preview' : 'Daylight';
  if (specPill) specPill.textContent = state.movement === 'nh34' ? '28.5 mm / NH34 GMT / 2.80 mm pinion' : '28.5 mm / NH35 & NH38 / No-date';
  document.documentElement.setAttribute('data-lume', state.lume);
  document.querySelectorAll('[data-finish]').forEach((b) => b.classList.toggle('is-active', b.dataset.finish === state.finish));
  document.querySelectorAll('[data-movement]').forEach((b) => b.classList.toggle('is-active', b.dataset.movement === state.movement));
  document.querySelectorAll('[data-lume-btn]').forEach((b) => b.classList.toggle('is-active', b.dataset.lumeBtn === state.lume));
  const conciergeBtn = document.getElementById('ConciergeLumeBtn');
  if (conciergeBtn) conciergeBtn.setAttribute('aria-pressed', String(state.lume === 'night'));
};

let onStateChange = () => {};

const bindControls = () => {
  document.querySelectorAll('[data-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.finish = btn.dataset.finish;
      updateUI();
      onStateChange('finish');
    });
  });
  document.querySelectorAll('[data-movement]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.movement = btn.dataset.movement;
      updateUI();
      onStateChange('movement');
    });
  });
  document.querySelectorAll('[data-lume-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lume = btn.dataset.lumeBtn;
      updateUI();
      onStateChange('lume');
    });
  });
  window.addEventListener('studio:lume', (e) => {
    if (e.detail && e.detail.mode) {
      state.lume = e.detail.mode;
      updateUI();
      onStateChange('lume');
    }
  });

  if (canvas) {
    canvas.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.targetY = Math.max(-0.85, Math.min(0.85, state.targetY + dx * 0.008));
      state.targetX = Math.max(-0.55, Math.min(0.55, state.targetX + dy * 0.008));
    });
    const endDrag = () => { state.dragging = false; };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  }
};

// Graceful High-DPI 2D Canvas Fallback if WebGL or Three.js CDN is unavailable
const start2DFallback = () => {
  if (!canvas || !stage) return;
  if (modeLabel) modeLabel.textContent = '2D Preview';
  const ctx = canvas.getContext('2d');
  let cachedFinish = null;
  let dialImg = null;

  const ensureDial = () => {
    if (cachedFinish !== state.finish) {
      cachedFinish = state.finish;
      dialImg = buildDialMaps(state.finish, 1024).colorCanvas;
    }
  };

  const render = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(200, Math.round(rect.width));
    const h = Math.max(200, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ensureDial();
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.34;

    // Steel case & lugs
    ctx.fillStyle = state.lume === 'night' ? '#262C36' : '#C8CCD2';
    ctx.fillRect(cx - r * 0.62, cy - r * 1.24, r * 0.24, r * 2.48);
    ctx.fillRect(cx + r * 0.38, cy - r * 1.24, r * 0.24, r * 2.48);
    ctx.fillRect(cx + r * 1.0, cy - r * 0.14, r * 0.16, r * 0.28);

    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.09, 0, Math.PI * 2);
    ctx.fillStyle = state.lume === 'night' ? '#1E242E' : '#D9DCE0';
    ctx.fill();
    ctx.strokeStyle = state.lume === 'night' ? '#364152' : '#9AA0A8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Clipped procedural map dial
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(dialImg, cx - r, cy - r, r * 2, r * 2);
    if (state.lume === 'night') {
      ctx.fillStyle = 'rgba(4, 10, 20, 0.72)';
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    ctx.restore();

    // Baton indices
    const isNight = state.lume === 'night';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = isNight ? '#8BF7E2' : FINISHES[state.finish].indexFill;
      if (isNight) { ctx.shadowColor = '#66F0D6'; ctx.shadowBlur = 12; }
      ctx.fillRect(r * 0.74, -(i % 3 === 0 ? 4 : 2.5), r * 0.17, i % 3 === 0 ? 8 : 5);
      ctx.restore();
    }

    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;

    const drawHand = (angle, len, width, color, glow) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle - Math.PI / 2);
      ctx.fillStyle = color;
      if (glow) { ctx.shadowColor = '#66F0D6'; ctx.shadowBlur = 10; }
      ctx.fillRect(-len * 0.15, -width / 2, len, width);
      ctx.restore();
    };

    if (state.movement === 'nh34') {
      drawHand(((now.getUTCHours() + min / 60) / 24) * Math.PI * 2, r * 0.76, 3.2, isNight ? '#8BF7E2' : FINISHES[state.finish].gmtColor, isNight);
    }
    drawHand((hr / 12) * Math.PI * 2, r * 0.56, 7, isNight ? '#8BF7E2' : '#161D28', isNight);
    drawHand((min / 60) * Math.PI * 2, r * 0.80, 5, isNight ? '#8BF7E2' : '#161D28', isNight);
    drawHand((sec / 60) * Math.PI * 2, r * 0.88, 1.8, isNight ? '#7BF5DF' : '#0E1F38', isNight);

    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#D5D8DC';
    ctx.fill();

    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
};

// Primary Three.js WebGL Studio
const initThreeStudio = async () => {
  if (!canvas || !stage) return;
  try {
    const THREE = await import('three');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const watchGroup = new THREE.Group();
    scene.add(watchGroup);

    // Lighting rig (gallery daylight vs night lume)
    const ambLight = new THREE.AmbientLight(0xffffff, 0.85);
    const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.2);
    keyLight.position.set(3.5, 4.2, 6);
    const rimLight = new THREE.DirectionalLight(0xd9e4f5, 1.1);
    rimLight.position.set(-4, -2, 3);
    scene.add(ambLight, keyLight, rimLight);

    // Case & Bezel (316L brushed steel aesthetic)
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xd6d9de, metalness: 0.92, roughness: 0.24 });
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.94, 0.14, 32, 96), steelMat);
    bezel.position.z = 0.08;
    watchGroup.add(bezel);

    const caseBody = new THREE.Mesh(new THREE.CylinderGeometry(2.04, 1.98, 0.44, 72), steelMat);
    caseBody.rotation.x = Math.PI / 2;
    caseBody.position.z = -0.18;
    watchGroup.add(caseBody);

    // Four architectural lugs
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sy]) => {
      const lug = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.88, 0.34), steelMat);
      lug.position.set(sx * 1.14, sy * 1.88, -0.18);
      lug.rotation.z = sx * sy * 0.06;
      watchGroup.add(lug);
    });

    // Fluted Crown at 3 o'clock
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 28), steelMat);
    crown.rotation.z = Math.PI / 2;
    crown.position.set(2.14, 0, -0.14);
    watchGroup.add(crown);

    // 2048px Procedural PBR Dial Surface
    let textures = buildDialMaps(state.finish, 2048);
    let dialTex = new THREE.CanvasTexture(textures.colorCanvas);
    dialTex.anisotropy = 8;
    dialTex.colorSpace = THREE.SRGBColorSpace;
    let bumpTex = new THREE.CanvasTexture(textures.bumpCanvas);

    const dialMat = new THREE.MeshStandardMaterial({
      map: dialTex,
      bumpMap: bumpTex,
      bumpScale: 0.045,
      metalness: FINISHES[state.finish].metalness,
      roughness: FINISHES[state.finish].roughness
    });
    const dial = new THREE.Mesh(new THREE.CircleGeometry(1.86, 96), dialMat);
    dial.position.z = 0.01;
    watchGroup.add(dial);

    // Applied Raised Baton Indices with Super-LumiNova inlays
    const lumeMat = new THREE.MeshStandardMaterial({
      color: 0xf4f7f5,
      emissive: 0x000000,
      emissiveIntensity: 0,
      roughness: 0.25,
      metalness: 0.2
    });
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const isCardinal = i % 3 === 0;
      const baton = new THREE.Mesh(
        new THREE.BoxGeometry(isCardinal ? 0.08 : 0.048, isCardinal ? 0.28 : 0.22, 0.05),
        lumeMat
      );
      baton.position.set(Math.sin(ang) * 1.48, Math.cos(ang) * 1.48, 0.035);
      baton.rotation.z = -ang;
      watchGroup.add(baton);
    }

    // Subtle domed crystal sheen
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      roughness: 0.04,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.03
    });
    const crystal = new THREE.Mesh(new THREE.CircleGeometry(1.88, 72), crystalMat);
    crystal.position.z = 0.19;
    watchGroup.add(crystal);

    // Hands group
    const handMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, metalness: 0.85, roughness: 0.22 });
    const gmtMat = new THREE.MeshStandardMaterial({ color: 0xb83c2e, metalness: 0.5, roughness: 0.3 });

    const makeHandPivot = (len, w, z, mat) => {
      const g = new THREE.Group();
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.025), mat);
      mesh.position.y = len * 0.34;
      mesh.position.z = z;
      g.add(mesh);
      watchGroup.add(g);
      return g;
    };

    const hourHand = makeHandPivot(1.06, 0.11, 0.085, handMat);
    const minHand = makeHandPivot(1.52, 0.075, 0.115, handMat);
    const secHand = makeHandPivot(1.64, 0.028, 0.145, gmtMat);
    const gmtHand = makeHandPivot(1.42, 0.055, 0.068, gmtMat);
    gmtHand.visible = state.movement === 'nh34';

    const pinionCap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.11, 24), steelMat);
    pinionCap.rotation.x = Math.PI / 2;
    pinionCap.position.z = 0.12;
    watchGroup.add(pinionCap);

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(200, rect.width);
      const h = Math.max(200, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    new ResizeObserver(resize).observe(stage);

    const applyLighting = () => {
      const night = state.lume === 'night';
      ambLight.intensity = night ? 0.12 : 0.85;
      keyLight.intensity = night ? 0.25 : 2.2;
      rimLight.intensity = night ? 0.18 : 1.1;
      lumeMat.emissive.setHex(night ? 0x67f5dc : 0x000000);
      lumeMat.emissiveIntensity = night ? 2.2 : 0;
      lumeMat.color.setHex(night ? 0xa3ffef : 0xf4f7f5);
      handMat.emissive.setHex(night ? 0x52e8ce : 0x000000);
      handMat.emissiveIntensity = night ? 1.15 : 0;
      gmtMat.emissive.setHex(night ? 0x52e8ce : 0x000000);
      gmtMat.emissiveIntensity = night ? 1.25 : 0;
    };

    onStateChange = (kind) => {
      if (kind === 'finish') {
        const pal = FINISHES[state.finish] || FINISHES.brass;
        textures = buildDialMaps(state.finish, 2048);
        dialTex.dispose();
        bumpTex.dispose();
        dialTex = new THREE.CanvasTexture(textures.colorCanvas);
        dialTex.anisotropy = 8;
        dialTex.colorSpace = THREE.SRGBColorSpace;
        bumpTex = new THREE.CanvasTexture(textures.bumpCanvas);
        dialMat.map = dialTex;
        dialMat.bumpMap = bumpTex;
        dialMat.metalness = pal.metalness;
        dialMat.roughness = pal.roughness;
        dialMat.needsUpdate = true;
      } else if (kind === 'movement') {
        gmtHand.visible = state.movement === 'nh34';
      } else if (kind === 'lume') {
        applyLighting();
      }
    };

    applyLighting();
    const clock = new THREE.Clock();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const autoY = (!state.dragging && !reduced) ? Math.sin(t * 0.45) * 0.24 : 0;
      const autoX = (!state.dragging && !reduced) ? Math.cos(t * 0.35) * 0.08 : 0;
      state.rotY += ((state.targetY + autoY) - state.rotY) * 0.06;
      state.rotX += ((state.targetX + autoX) - state.rotX) * 0.06;
      watchGroup.rotation.y = state.rotY;
      watchGroup.rotation.x = state.rotX;

      const now = new Date();
      const sec = now.getSeconds() + now.getMilliseconds() / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;
      secHand.rotation.z = -(sec / 60) * Math.PI * 2;
      minHand.rotation.z = -(min / 60) * Math.PI * 2;
      hourHand.rotation.z = -(hr / 12) * Math.PI * 2;
      gmtHand.rotation.z = -((now.getUTCHours() + min / 60) / 24) * Math.PI * 2;

      renderer.render(scene, camera);
    };
    animate();
  } catch {
    start2DFallback();
  }
};

bindControls();
updateUI();
initThreeStudio();
