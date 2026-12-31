// ============================================================================
// HUH 3D — Real-Time Three.js Y2K Streetwear Character Engine
// Smooth vinyl/PS2-Y2K 3D sculpted character (WayHard style) with:
// 50 Hairstyles | 50 Faces | 24 Eyes | 60 Streetwear Tops | 30 Baggy Pants/Skirts
// 30 Global Brand Sneakers | Chains, Shades & Watches | Smooth 3D Camera Focus & Drag Spin
// ============================================================================
import * as THREE from 'https://esm.sh/three@0.170.0';
import {
  SKIN_TONES,
  HAIR_COLORS,
  EYE_COLORS,
  HAIRSTYLES,
  FACE_STYLES,
  EYE_STYLES,
  TOPS,
  PANTS,
  SHOES,
  CHAINS,
  EYEWEAR,
  WATCHES,
} from './avatar-engine.js';

// Helper: Generate crisp 512x512 procedural face texture mapped to front of head sphere
function createFaceTexture(cfg) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const skin = SKIN_TONES[cfg.skin] || SKIN_TONES[2];
  const hc = HAIR_COLORS[cfg.hairColor] || HAIR_COLORS[0];
  const face = FACE_STYLES[cfg.face] || FACE_STYLES[0];
  const eyeCol = EYE_COLORS[cfg.eyeColor] || EYE_COLORS[0];
  const eId = cfg.eyes || 0;

  // Base skin fill with subtle studio gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, skin.hi);
  grad.addColorStop(0.55, skin.base);
  grad.addColorStop(1, skin.shadow);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Ski mask cover
  if (HAIRSTYLES[cfg.hair]?.shape === 'ski_mask') {
    ctx.fillStyle = '#16161d';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = skin.base;
    ctx.beginPath();
    ctx.roundRect(186, 212, 140, 54, 24);
    ctx.fill();
  }

  // Face center on UV sphere is around x=256, y=256
  const cx = 256;
  const ey = 242;

  // Soft cheek blush / freckles
  if (face.extra === 'blush') {
    ctx.fillStyle = 'rgba(255, 105, 155, 0.35)';
    ctx.beginPath(); ctx.ellipse(cx - 56, ey + 34, 24, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 56, ey + 34, 24, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(130, 70, 50, 0.45)';
    [-64, -52, -44, 44, 54, 64].forEach((fx, i) => {
      ctx.beginPath(); ctx.arc(cx + fx, ey + 30 + (i % 2) * 6, 2.2, 0, Math.PI * 2); ctx.fill();
    });
  } else if (face.extra === 'street') {
    // Nose Band-Aid
    ctx.fillStyle = '#f3e5d0';
    ctx.beginPath(); ctx.roundRect(cx - 26, ey + 24, 52, 15, 5); ctx.fill();
    ctx.fillStyle = '#d4bfa0';
    ctx.fillRect(cx - 9, ey + 26, 18, 11);
  }

  // Eyebrows
  ctx.strokeStyle = hc.shadow;
  ctx.lineWidth = face.brows === 1 ? 10 : 7;
  ctx.lineCap = 'round';
  const browTilt = face.brows === 3 ? 6 : face.brows === 2 ? -5 : 0;
  ctx.beginPath();
  ctx.moveTo(cx - 64, ey - 28 - browTilt);
  ctx.quadraticCurveTo(cx - 42, ey - 36, cx - 20, ey - 28 + browTilt);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 20, ey - 28 + browTilt);
  ctx.quadraticCurveTo(cx + 42, ey - 36, cx + 64, ey - 28 - browTilt);
  ctx.stroke();

  // Eyes (24 smooth stylized variants)
  const drawEye = (ex, isRight) => {
    if (eId === 7 || (eId === 6 && isRight)) {
      ctx.strokeStyle = '#141418';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(ex, ey + 2, 15, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      return;
    }
    if (eId === 21) {
      ctx.strokeStyle = '#141418';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(ex - 12, ey - 10); ctx.lineTo(ex + 12, ey + 10);
      ctx.moveTo(ex + 12, ey - 10); ctx.lineTo(ex - 12, ey + 10);
      ctx.stroke();
      return;
    }
    const ry = (eId === 3 || eId === 5 || eId === 15) ? 16 : (eId === 1 || eId === 10 || eId === 13) ? 9 : 13;
    // Sclera
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(ex, ey, 19, ry, 0, 0, Math.PI * 2); ctx.fill();
    // Iris
    ctx.fillStyle = eId === 11 ? '#22d3ee' : eId === 22 ? '#f43f5e' : eyeCol;
    ctx.beginPath(); ctx.arc(ex, ey + 1, Math.min(11, ry - 1), 0, Math.PI * 2); ctx.fill();
    // Pupil
    ctx.fillStyle = '#09090d';
    ctx.beginPath(); ctx.arc(ex, ey + 1, Math.min(6, ry - 4), 0, Math.PI * 2); ctx.fill();
    // Specular highlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(ex - 4, ey - 3, 3.2, 0, Math.PI * 2); ctx.fill();
    if (eId === 5) {
      ctx.beginPath(); ctx.arc(ex + 4, ey + 4, 2, 0, Math.PI * 2); ctx.fill();
    }
    // Upper lash line
    ctx.strokeStyle = '#111116';
    ctx.lineWidth = (eId === 8 || eId === 9) ? 7 : 4.5;
    ctx.beginPath();
    ctx.arc(ex, ey + 2, 19, 1.08 * Math.PI, 1.92 * Math.PI);
    ctx.stroke();
    if (eId === 8 || eId === 9) {
      const wingDir = isRight ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(ex + wingDir * 17, ey - 4);
      ctx.lineTo(ex + wingDir * 27, ey - 11);
      ctx.stroke();
    }
  };

  drawEye(cx - 42, false);
  drawEye(cx + 42, true);

  // Subtle nose bridge + shadow
  ctx.fillStyle = skin.shadow;
  ctx.beginPath(); ctx.ellipse(cx, ey + 34, 8, 5, 0, 0, Math.PI * 2); ctx.fill();

  // Facial hair (if not ski mask)
  if (HAIRSTYLES[cfg.hair]?.shape !== 'ski_mask') {
    if (face.extra === 'morish') {
      ctx.fillStyle = hc.shadow;
      ctx.beginPath(); ctx.roundRect(cx - 26, ey + 48, 52, 8, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(cx - 18, ey + 78, 36, 16, 8); ctx.fill();
    } else if (face.extra === 'beard') {
      ctx.fillStyle = hc.shadow;
      ctx.beginPath();
      ctx.arc(cx, ey + 56, 56, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.fill();
      ctx.fillStyle = skin.base;
      ctx.beginPath(); ctx.ellipse(cx, ey + 64, 24, 12, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Mouth
    const my = ey + 64;
    if (face.mouth === 'smile') {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#5c2828';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, my - 4, 18, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (face.mouth === 'grillz') {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#18181f';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(cx - 20, my - 5, 40, 14, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 12, my - 3, 5, 5);
      ctx.fillRect(cx + 6, my - 3, 5, 5);
    } else if (face.mouth === 'smirk') {
      ctx.strokeStyle = '#5c2e2e';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 14, my + 2);
      ctx.quadraticCurveTo(cx + 4, my + 4, cx + 18, my - 5);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#6b3b36';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 15, my);
      ctx.quadraticCurveTo(cx, my + 4, cx + 15, my);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Helper: Generate 512x512 Streetwear Top Texture (Front & Back WayHard script / brand graphics!)
function createTopTexture(top) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = top.primary;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle fabric shading seams
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  ctx.fillRect(0, 468, 512, 44);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, 512, 34);

  // Front sits around x=256, Back sits around x=0 & x=512 (wrap seam)
  const fx = 256;

  if (top.cut === 'puffer' || top.cut === 'croppuffer') {
    ctx.fillStyle = top.secondary;
    ctx.fillRect(0, 0, 512, 130);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let y = 130; y < 512; y += 72) ctx.fillRect(0, y, 512, 8);
  }
  if (top.cut === 'zip' || top.cut === 'cropzip' || top.cut === 'jacket') {
    ctx.fillStyle = top.secondary;
    ctx.fillRect(fx - 4, 0, 8, 512);
  }

  // Front & Back Graphics
  if (top.graphic === 'box') {
    ctx.fillStyle = top.secondary;
    ctx.fillRect(fx - 64, 150, 128, 44);
    ctx.fillStyle = top.accent;
    ctx.font = 'italic 900 26px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HUH NYC', fx, 181);
  } else if (top.graphic === 'portrait') {
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(fx - 56, 132, 112, 156);
    ctx.fillStyle = '#111116';
    ctx.beginPath(); ctx.arc(fx, 195, 36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(fx - 14, 190, 28, 28);
  } else if (top.graphic === 'ball8') {
    ctx.fillStyle = '#09090d';
    ctx.beginPath(); ctx.arc(fx, 210, 54, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(fx, 210, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#09090d';
    ctx.font = '900 32px Inter'; ctx.textAlign = 'center'; ctx.fillText('8', fx, 222);
  } else if (top.graphic === 'cross') {
    ctx.fillStyle = top.secondary;
    ctx.fillRect(fx - 12, 135, 24, 130);
    ctx.fillRect(fx - 48, 175, 96, 24);
  } else if (top.graphic === 'diag') {
    ctx.fillStyle = top.secondary;
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.translate(fx, 190); ctx.rotate(-0.5);
      ctx.fillRect(-55, -55 + i * 32, 110, 16);
      ctx.restore();
    }
  } else if (top.graphic === 'camo') {
    const blobs = [[60,120,70,40],[180,220,90,50],[310,130,85,45],[410,290,80,55],[110,340,95,50],[260,360,75,45]];
    blobs.forEach(([x, y, w, h], idx) => {
      ctx.fillStyle = idx % 2 ? top.secondary : top.accent;
      ctx.beginPath(); ctx.ellipse(x, y, w * 0.6, h * 0.6, idx, 0, Math.PI * 2); ctx.fill();
    });
  } else if (top.graphic === 'tech') {
    ctx.strokeStyle = top.secondary;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(150, 165); ctx.lineTo(fx, 195); ctx.lineTo(362, 165);
    ctx.stroke();
  } else if (top.graphic === 'star') {
    ctx.fillStyle = top.secondary;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 52 : 22;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      ctx.lineTo(fx + Math.cos(a) * r, 200 + Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
  } else if (top.graphic === 'num') {
    ctx.fillStyle = top.secondary;
    ctx.font = '900 84px Inter'; ctx.textAlign = 'center';
    ctx.fillText('07', fx, 238);
  } else if (top.graphic === 'oval') {
    ctx.strokeStyle = top.secondary; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.ellipse(fx, 195, 42, 24, 0, 0, Math.PI * 2); ctx.stroke();
  } else if (top.graphic === 'plaid') {
    ctx.fillStyle = top.secondary;
    for (let i = 0; i < 512; i += 48) {
      ctx.fillRect(0, i, 512, 10);
      ctx.fillRect(i, 0, 10, 512);
    }
  } else if (top.graphic === 'stripes') {
    ctx.fillStyle = top.secondary;
    for (let y = 30; y < 512; y += 54) ctx.fillRect(0, y, 512, 22);
  } else if (top.graphic === 'word' || top.graphic === 'script') {
    // Iconic Y2K chrome/white curved script across upper shoulders & chest (photo-1.jpg style!)
    ctx.fillStyle = top.secondary;
    ctx.font = 'italic 700 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('HUH STUDIO', fx, 178);
    // Back print too
    ctx.fillText('HUH WORLD', 30, 165);
    ctx.fillText('HUH WORLD', 485, 165);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Helper: Generate 512x512 Pants Texture (Flame Baggy, WayHard Script, Camo, Plaid, Stripes)
function createPantsTexture(pant) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Subtle denim/fabric vertical gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, pant.primary);
  grad.addColorStop(0.65, pant.primary);
  grad.addColorStop(1, '#0d0d12');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  if (pant.pattern === 'flames') {
    ctx.fillStyle = pant.accent;
    for (let x = 0; x < 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 512);
      ctx.lineTo(x + 16, 260 + (x % 3) * 35);
      ctx.lineTo(x + 34, 390);
      ctx.lineTo(x + 48, 220 + (x % 2) * 45);
      ctx.lineTo(x + 64, 512);
      ctx.closePath();
      ctx.fill();
    }
  } else if (pant.pattern === 'stripe') {
    ctx.fillStyle = pant.accent;
    ctx.fillRect(110, 0, 16, 512);
    ctx.fillRect(136, 0, 16, 512);
    ctx.fillRect(360, 0, 16, 512);
    ctx.fillRect(386, 0, 16, 512);
  } else if (pant.pattern === 'stitch') {
    ctx.strokeStyle = pant.accent;
    ctx.lineWidth = 6;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(128, 0); ctx.lineTo(128, 512);
    ctx.moveTo(384, 0); ctx.lineTo(384, 512);
    ctx.stroke();
  } else if (pant.pattern === 'cross') {
    ctx.fillStyle = pant.accent;
    [[140, 190], [340, 260], [220, 350]].forEach(([x, y]) => {
      ctx.fillRect(x - 10, y - 36, 20, 72);
      ctx.fillRect(x - 28, y - 10, 56, 20);
    });
  } else if (pant.pattern === 'plaid') {
    ctx.fillStyle = pant.accent;
    for (let i = 0; i < 512; i += 44) {
      ctx.fillRect(0, i, 512, 8);
      ctx.fillRect(i, 0, 8, 512);
    }
  } else if (pant.pattern === 'camo') {
    ctx.fillStyle = pant.accent;
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.ellipse((i * 83) % 512, (i * 119) % 512, 46, 26, i, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (pant.pattern === 'script') {
    ctx.save();
    ctx.translate(150, 290);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = pant.accent;
    ctx.font = 'italic 700 44px Georgia, serif';
    ctx.fillText('HUH STUDIO', -120, 0);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Helper: Camo Beanie texture (photo-1.jpg iconic camo beanie!)
function createCamoTexture(c1 = '#6e6a64', c2 = '#3f3d39', c3 = '#9d978c') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = c1; ctx.fillRect(0, 0, 256, 256);
  const spots = [[30,40,55,30,c2],[120,80,65,38,c3],[200,50,50,30,c2],[60,150,70,40,c3],[170,170,60,35,c2],[90,220,55,32,c2],[220,210,50,35,c3]];
  spots.forEach(([x, y, rx, ry, col]) => {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, x * 0.02, 0, Math.PI * 2); ctx.fill();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// MAIN 3D CHARACTER VIEWER CLASS
// ============================================================================
export class Character3DStage {
  constructor(container, initialCfg, options = {}) {
    this.container = container;
    this.cfg = initialCfg;
    this.interactive = options.interactive !== false;
    this.autoSpinSpeed = options.autoSpinSpeed ?? 0.004;
    this.disposed = false;
    this.rafId = null;

    // Camera focus targets (smoothly lerped!)
    this.targetCamY = options.camY ?? 1.05;
    this.targetCamZ = options.camZ ?? 3.65;
    this.targetLookY = options.lookY ?? 0.98;

    // Rotation state (supports touch/mouse 360 drag + showcase bounce!)
    this.rotY = options.startRotY ?? 0.22;
    this.targetRotY = this.rotY;
    this.isDragging = false;
    this.lastX = 0;
    this.bounceScale = 1;

    this.initScene();
    this.buildCharacter(this.cfg);
    this.bindPointer();
    this.animate();
  }

  initScene() {
    const w = this.container.clientWidth || 380;
    const h = this.container.clientHeight || 520;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 50);
    this.camera.position.set(0, this.targetCamY, this.targetCamZ);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.cursor = this.interactive ? 'grab' : 'default';

    // Studio 3-Point Lighting (clean WayHard sculptural look!)
    const hemi = new THREE.HemisphereLight(0xffffff, 0x777788, 1.35);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.65);
    key.position.set(2.8, 4.5, 4.2);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xc4b5fd, 1.15);
    rim.position.set(-3.2, 2.8, -3.0);
    this.scene.add(rim);

    const fill = new THREE.DirectionalLight(0xe0f2fe, 0.65);
    fill.position.set(-2.5, 1.2, 2.8);
    this.scene.add(fill);

    // Subtle soft floor shadow disc
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128; shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    const sg = sctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    sg.addColorStop(0, 'rgba(0,0,0,0.34)');
    sg.addColorStop(1, 'rgba(0,0,0,0)');
    sctx.fillStyle = sg; sctx.fillRect(0, 0, 128, 128);
    const shadowMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false });
    const shadowDisc = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.01;
    this.scene.add(shadowDisc);

    this.charRoot = new THREE.Group();
    this.scene.add(this.charRoot);

    this.onResize = () => {
      if (this.disposed) return;
      const nw = this.container.clientWidth || 360;
      const nh = this.container.clientHeight || 480;
      this.camera.aspect = nw / nh;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', this.onResize);
  }

  bindPointer() {
    if (!this.interactive) return;
    const dom = this.renderer.domElement;

    const onDown = (x) => {
      this.isDragging = true;
      this.lastX = x;
      dom.style.cursor = 'grabbing';
    };
    const onMove = (x) => {
      if (!this.isDragging) return;
      const dx = x - this.lastX;
      this.lastX = x;
      this.targetRotY += dx * 0.012;
    };
    const onUp = () => {
      this.isDragging = false;
      dom.style.cursor = 'grab';
    };

    dom.addEventListener('pointerdown', (e) => { dom.setPointerCapture(e.pointerId); onDown(e.clientX); });
    dom.addEventListener('pointermove', (e) => onMove(e.clientX));
    dom.addEventListener('pointerup', onUp);
    dom.addEventListener('pointercancel', onUp);
  }

  focusPart(part) {
    if (part === 'head') {
      this.targetCamY = 1.68;
      this.targetCamZ = 1.95;
      this.targetLookY = 1.65;
      this.targetRotY = 0.06;
    } else if (part === 'tops' || part === 'gear') {
      this.targetCamY = 1.32;
      this.targetCamZ = 2.65;
      this.targetLookY = 1.25;
      this.targetRotY = 0.18;
    } else if (part === 'pants' || part === 'shoes') {
      this.targetCamY = 0.65;
      this.targetCamZ = 2.75;
      this.targetLookY = 0.56;
      this.targetRotY = 0.25;
    } else {
      // Full streetwear view
      this.targetCamY = 1.08;
      this.targetCamZ = 3.7;
      this.targetLookY = 0.98;
    }
  }

  triggerShowcaseSpin() {
    this.bounceScale = 1.06;
    this.targetRotY += 0.35;
  }

  clearCharacter() {
    while (this.charRoot.children.length > 0) {
      const obj = this.charRoot.children[0];
      this.charRoot.remove(obj);
      obj.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (child.material.map) child.material.map.dispose();
          child.material.dispose();
        }
      });
    }
  }

  buildCharacter(cfg) {
    this.cfg = cfg;
    this.clearCharacter();

    const skin = SKIN_TONES[cfg.skin] || SKIN_TONES[2];
    const hc = HAIR_COLORS[cfg.hairColor] || HAIR_COLORS[0];
    const hair = HAIRSTYLES[cfg.hair] || HAIRSTYLES[0];
    const top = TOPS[cfg.top] || TOPS[0];
    const pant = PANTS[cfg.pants] || PANTS[0];
    const shoe = SHOES[cfg.shoes] || SHOES[0];
    const chain = CHAINS[cfg.chain || 0];
    const ew = EYEWEAR[cfg.eyewear || 0];
    const watch = WATCHES[cfg.watch || 0];

    const skinMat = new THREE.MeshStandardMaterial({ color: skin.base, roughness: 0.55, metalness: 0.04 });
    const hairMat = new THREE.MeshStandardMaterial({ color: hc.base, roughness: 0.62, metalness: 0.08 });
    const topTex = createTopTexture(top);
    const topMat = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.72, metalness: 0.06 });
    const pantTex = createPantsTexture(pant);
    const pantMat = new THREE.MeshStandardMaterial({ map: pantTex, roughness: 0.76, metalness: 0.05 });

    const g = new THREE.Group();

    // ------------------------------------------------------------------
    // 1. HEAD + SCULPTED NECK + EARS + DYNAMIC FACE TEXTURE
    // ------------------------------------------------------------------
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.67, 0);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.16, 18), skinMat);
    neck.position.y = -0.19;
    headGroup.add(neck);

    const faceTex = createFaceTexture(cfg);
    const headMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.52, metalness: 0.04 });
    const headGeo = new THREE.SphereGeometry(0.24, 32, 24);
    const headMesh = new THREE.Mesh(headGeo, headMat);
    // Rotate sphere so UV center (u=0.5) faces +Z directly!
    headMesh.rotation.y = -Math.PI / 2;
    headMesh.scale.set(0.95, 1.04, 0.96);
    headGroup.add(headMesh);

    // Ears
    const earGeo = new THREE.SphereGeometry(0.048, 14, 12);
    const leftEar = new THREE.Mesh(earGeo, skinMat); leftEar.position.set(-0.22, -0.02, 0);
    const rightEar = new THREE.Mesh(earGeo, skinMat); rightEar.position.set(0.22, -0.02, 0);
    headGroup.add(leftEar, rightEar);

    // ------------------------------------------------------------------
    // 2. 3D SCULPTED HAIRSTYLES & STREETWEAR HEADGEAR (50 Styles!)
    // ------------------------------------------------------------------
    const hairGroup = new THREE.Group();
    const s = hair.shape;

    if (s === 'beanie_camo' || s === 'beanie_black' || s === 'beanie_dreads' || s === 'fluffy_ears') {
      // Iconic WayHard Camo Beanie (photo-1.jpg!)
      const bMat = s === 'beanie_camo'
        ? new THREE.MeshStandardMaterial({ map: createCamoTexture(), roughness: 0.8 })
        : new THREE.MeshStandardMaterial({ color: '#1a1a22', roughness: 0.8 });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.258, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), bMat);
      dome.position.y = 0.03;
      dome.scale.set(1.0, 1.15, 1.02);
      hairGroup.add(dome);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.042, 14, 32), bMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = 0.04;
      hairGroup.add(cuff);

      if (s === 'beanie_camo' || s === 'beanie_dreads') {
        // Sculpted dreads poking out below beanie (EXACT photo-1.jpg!)
        for (let i = 0; i < 14; i++) {
          const ang = Math.PI * 0.25 + (i / 13) * Math.PI * 1.5;
          const loc = new THREE.Mesh(new THREE.CapsuleGeometry(0.034, 0.14 + (i % 3) * 0.03, 6, 10), hairMat);
          loc.position.set(Math.sin(ang) * 0.21, -0.1, Math.cos(ang) * 0.21);
          loc.rotation.z = Math.sin(ang) * 0.18;
          hairGroup.add(loc);
        }
      }
      if (s === 'fluffy_ears') {
        const earCone = new THREE.ConeGeometry(0.065, 0.12, 8);
        const e1 = new THREE.Mesh(earCone, bMat); e1.position.set(-0.14, 0.28, 0); e1.rotation.z = 0.35;
        const e2 = new THREE.Mesh(earCone, bMat); e2.position.set(0.14, 0.28, 0); e2.rotation.z = -0.35;
        hairGroup.add(e1, e2);
      }
    } else if (s === 'fitted_cap' || s === 'cap_backwards') {
      const capMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.72 });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.252, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
      dome.position.y = 0.03;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.02, 24, 1, false, -0.9, 1.8), capMat);
      brim.position.set(0, 0.06, s === 'fitted_cap' ? 0.14 : -0.14);
      if (s === 'cap_backwards') brim.rotation.y = Math.PI;
      hairGroup.add(dome, brim);
    } else if (s === 'bucket_hat') {
      const bMat = new THREE.MeshStandardMaterial({ color: '#e7e2d5', roughness: 0.85 });
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.18, 24), bMat);
      crown.position.y = 0.16;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.07, 24, 1, true), bMat);
      brim.position.y = 0.06;
      hairGroup.add(crown, brim);
    } else if (s === 'curly_fro' || s === 'halo_afro' || s === 'twist_out') {
      const r = s === 'halo_afro' ? 0.135 : 0.105;
      const count = 24;
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count) * 0.68;
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), hairMat);
        puff.position.set(Math.sin(phi) * Math.cos(theta) * 0.23, Math.cos(phi) * 0.22 + 0.06, Math.sin(phi) * Math.sin(theta) * 0.23);
        hairGroup.add(puff);
      }
    } else if (s === 'dreads_short' || s === 'dreads_long' || s === 'bandana_locs' || s === 'long_dreads_tied') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.248, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
      cap.position.y = 0.02;
      hairGroup.add(cap);
      const len = s === 'dreads_long' || s === 'long_dreads_tied' ? 0.34 : 0.2;
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const front = Math.cos(ang) > 0.35;
        const loc = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, front ? 0.12 : len, 6, 10), hairMat);
        loc.position.set(Math.sin(ang) * 0.22, front ? 0.04 : -len * 0.25, Math.cos(ang) * 0.22);
        loc.rotation.z = Math.sin(ang) * 0.22;
        hairGroup.add(loc);
      }
      if (s === 'bandana_locs') {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.238, 0.026, 10, 28), new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.7 }));
        band.rotation.x = Math.PI / 2; band.position.y = 0.09;
        hairGroup.add(band);
      }
    } else if (s === 'twin_buns' || s === 'space_buns_long') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.25, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
      cap.position.y = 0.02;
      const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 14), hairMat); b1.position.set(-0.21, 0.23, -0.02);
      const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 14), hairMat); b2.position.set(0.21, 0.23, -0.02);
      hairGroup.add(cap, b1, b2);
      if (s === 'space_buns_long') {
        const back = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.42, 18, 1, false, Math.PI * 0.65, Math.PI * 1.7), hairMat);
        back.position.set(0, -0.15, -0.04);
        hairGroup.add(back);
      }
    } else if (s === 'high_ponytail') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.25, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
      cap.position.y = 0.02;
      const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.34, 8, 14), hairMat);
      tail.position.set(0, 0.05, -0.28);
      tail.rotation.x = 0.35;
      hairGroup.add(cap, tail);
    } else if (s === 'long_straight' || s === 'long_wavy' || s === 'hime_cut' || s === 'braids_twin' || s === 'pigtails') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.255, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat);
      cap.position.y = 0.02;
      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.48, 20), hairMat);
      back.position.set(0, -0.16, -0.06);
      back.scale.set(1.04, 1, 0.72);
      hairGroup.add(cap, back);
      // Front side bangs
      const lBang = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.22, 6, 10), hairMat); lBang.position.set(-0.21, -0.06, 0.09);
      const rBang = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.22, 6, 10), hairMat); rBang.position.set(0.21, -0.06, 0.09);
      hairGroup.add(lBang, rBang);
    } else if (s === 'buzz_cut' || s === 'crown_waves' || s === 'taper_fade') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.246, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.5), hairMat);
      cap.position.y = 0.025;
      hairGroup.add(cap);
    } else if (s === 'spiky_up' || s === 'mohawk_punk' || s === 'faux_hawk') {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), hairMat);
      cap.position.y = 0.02;
      hairGroup.add(cap);
      for (let i = -2; i <= 2; i++) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 8), hairMat);
        sp.position.set(i * 0.06, 0.28 - Math.abs(i) * 0.02, 0.02 - Math.abs(i) * 0.02);
        sp.rotation.z = -i * 0.22;
        hairGroup.add(sp);
      }
    } else if (s !== 'ski_mask') {
      // Fluffy / Messy Anime / Curtains / Wolf Cut / Bob / Layered K-pop / Mullet
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.262, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
      cap.position.y = 0.03;
      hairGroup.add(cap);
      const spikes = 10;
      for (let i = 0; i < spikes; i++) {
        const ang = (i / spikes) * Math.PI * 2;
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 8), hairMat);
        tuft.position.set(Math.sin(ang) * 0.21, 0.09, Math.cos(ang) * 0.21);
        tuft.rotation.x = Math.cos(ang) * 1.15;
        tuft.rotation.z = -Math.sin(ang) * 1.15;
        hairGroup.add(tuft);
      }
      if (s === 'wolf_cut' || s === 'mullet_street' || s === 'bob_cut') {
        const mullet = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.26, 0.26, 16), hairMat);
        mullet.position.set(0, -0.1, -0.09);
        mullet.scale.set(1, 1, 0.65);
        hairGroup.add(mullet);
      }
      if (s === 'headphones_fluffy') {
        const hpMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.25, metalness: 0.65 });
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.025, 10, 28, Math.PI), hpMat);
        band.position.y = 0.03;
        const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.055, 18), hpMat);
        c1.rotation.z = Math.PI / 2; c1.position.set(-0.265, -0.01, 0);
        const c2 = c1.clone(); c2.position.x = 0.265;
        hairGroup.add(band, c1, c2);
      }
    }
    headGroup.add(hairGroup);

    // Eyewear (3D Glossy Shades!)
    if (ew && ew.id > 0) {
      const glassMat = new THREE.MeshStandardMaterial({ color: ew.color || '#09090d', roughness: 0.12, metalness: 0.85 });
      const frameMat = new THREE.MeshStandardMaterial({ color: ew.frame || '#e2e8f0', roughness: 0.2, metalness: 0.9 });
      const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.062, 0.025), glassMat);
      lensL.position.set(-0.072, 0.02, 0.235); lensL.rotation.y = -0.18;
      const lensR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.062, 0.025), glassMat);
      lensR.position.set(0.072, 0.02, 0.235); lensR.rotation.y = 0.18;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.016, 0.02), frameMat);
      bridge.position.set(0, 0.028, 0.242);
      headGroup.add(lensL, lensR, bridge);
    }

    g.add(headGroup);

    // ------------------------------------------------------------------
    // 3. TORSO + OVERSIZED STREETWEAR TOP + ARMS & HANDS (WayHard Proportions!)
    // ------------------------------------------------------------------
    const isCrop = top.cut === 'crop' || top.cut === 'cropzip' || top.cut === 'croppuffer';
    const isPuffer = top.cut === 'puffer' || top.cut === 'croppuffer';
    const torsoH = isCrop ? 0.42 : 0.62;
    const torsoRadTop = isPuffer ? 0.30 : 0.255;
    const torsoRadBot = isCrop ? 0.22 : 0.275;

    const torsoGeo = new THREE.CylinderGeometry(torsoRadTop, torsoRadBot, torsoH, 28, 4);
    const torso = new THREE.Mesh(torsoGeo, topMat);
    torso.scale.set(1.06, 1, 0.72);
    torso.position.set(0, isCrop ? 1.24 : 1.15, 0);
    g.add(torso);

    // Rounded shoulders dome
    const shoulderGeo = new THREE.SphereGeometry(torsoRadTop * 0.98, 24, 16);
    const shoulders = new THREE.Mesh(shoulderGeo, topMat);
    shoulders.scale.set(1.12, 0.46, 0.72);
    shoulders.position.set(0, 1.43, 0);
    g.add(shoulders);

    // Midriff if crop top
    if (isCrop) {
      const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.24, 20), skinMat);
      belly.scale.set(1, 1, 0.72);
      belly.position.set(0, 0.94, 0);
      g.add(belly);
    }

    // Hood behind neck if hoodie
    if (top.cut === 'hoodie') {
      const hood = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.065, 12, 24), topMat);
      hood.rotation.x = Math.PI / 2.2;
      hood.position.set(0, 1.44, -0.05);
      g.add(hood);
    }

    // Sleeves + Forearms + Hands
    const isShort = top.cut === 'tee' || top.cut === 'jersey' || top.cut === 'crop';
    const sleeveMat = top.cut === 'varsity' ? new THREE.MeshStandardMaterial({ color: top.secondary, roughness: 0.75 }) : topMat;

    [-1, 1].forEach((side) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * (isPuffer ? 0.34 : 0.30), 1.38, 0);
      armGroup.rotation.z = side * 0.14;

      const slLen = isShort ? 0.24 : 0.48;
      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(isPuffer ? 0.105 : 0.088, slLen, 8, 16), sleeveMat);
      sleeve.position.y = -slLen * 0.48;
      armGroup.add(sleeve);

      const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.24, 8, 12), skinMat);
      forearm.position.y = -0.38;
      armGroup.add(forearm);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 12), skinMat);
      hand.scale.set(0.88, 1.18, 0.75);
      hand.position.y = -0.54;
      armGroup.add(hand);

      // Wristwatch on right wrist!
      if (side === 1 && watch && watch.id > 0) {
        const wMat = new THREE.MeshStandardMaterial({ color: watch.color, roughness: 0.2, metalness: 0.9 });
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.016, 10, 20), wMat);
        band.rotation.x = Math.PI / 2;
        band.position.y = -0.47;
        armGroup.add(band);
      }

      g.add(armGroup);
    });

    // Metallic Chain around neck
    if (chain && chain.id > 0) {
      const chMat = new THREE.MeshStandardMaterial({ color: chain.color, roughness: 0.18, metalness: 0.92 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.015, 10, 28), chMat);
      ring.rotation.x = Math.PI / 2.6;
      ring.position.set(0, 1.41, 0.075);
      g.add(ring);
      if (chain.style === 'rosary') {
        const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.11, 0.014), chMat);
        crossV.position.set(0, 1.29, 0.215);
        const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.022, 0.014), chMat);
        crossH.position.set(0, 1.315, 0.215);
        g.add(crossV, crossH);
      }
    }

    // ------------------------------------------------------------------
    // 4. SCULPTED BAGGY FLARED STREETWEAR JEANS / SKIRT (EXACT photo-1.jpg!)
    // ------------------------------------------------------------------
    if (pant.cut === 'skirt') {
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.36, 26), pantMat);
      skirt.position.set(0, 0.72, 0);
      g.add(skirt);
      [-0.12, 0.12].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.52, 8, 16), skinMat);
        leg.position.set(lx, 0.36, 0);
        g.add(leg);
      });
    } else {
      // Pelvis block
      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.255, 22, 16), pantMat);
      hip.scale.set(1.05, 0.65, 0.78);
      hip.position.set(0, 0.84, 0);
      g.add(hip);

      // LatheGeometry profile for iconic voluminous flared baggy JNCO / WayHard jeans!
      const isBaggy = pant.cut === 'baggy' || pant.cut === 'cargo';
      const legPoints = isBaggy
        ? [
            new THREE.Vector2(0.02, 0.0),
            new THREE.Vector2(0.185, 0.03),
            new THREE.Vector2(0.205, 0.14), // wide flared puddle hem!
            new THREE.Vector2(0.165, 0.38),
            new THREE.Vector2(0.135, 0.64),
            new THREE.Vector2(0.145, 0.78),
          ]
        : pant.cut === 'jogger'
          ? [
              new THREE.Vector2(0.02, 0.0),
              new THREE.Vector2(0.085, 0.04),
              new THREE.Vector2(0.105, 0.32),
              new THREE.Vector2(0.13, 0.62),
              new THREE.Vector2(0.135, 0.78),
            ]
          : [
              new THREE.Vector2(0.02, 0.0),
              new THREE.Vector2(0.145, 0.04),
              new THREE.Vector2(0.145, 0.38),
              new THREE.Vector2(0.135, 0.64),
              new THREE.Vector2(0.14, 0.78),
            ];

      const legGeo = new THREE.LatheGeometry(legPoints, 24);
      [-1, 1].forEach((side) => {
        const leg = new THREE.Mesh(legGeo, pantMat);
        leg.position.set(side * 0.145, 0.10, 0);
        leg.rotation.z = side * -0.04;
        g.add(leg);
      });
    }

    // ------------------------------------------------------------------
    // 5. CHUNKY 3D GLOBAL BRAND SNEAKERS
    // ------------------------------------------------------------------
    const shoeUpperMat = new THREE.MeshStandardMaterial({ color: shoe.primary, roughness: 0.55, metalness: 0.08 });
    const shoeAccMat = new THREE.MeshStandardMaterial({ color: shoe.secondary, roughness: 0.5 });
    const shoeSoleMat = new THREE.MeshStandardMaterial({ color: shoe.sole, roughness: 0.75 });

    [-1, 1].forEach((side) => {
      const sGroup = new THREE.Group();
      sGroup.position.set(side * 0.15, 0.08, 0.05);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.06, 0.30), shoeSoleMat);
      sole.position.y = -0.03;
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.13, 8, 16), shoeUpperMat);
      upper.rotation.x = Math.PI / 2;
      upper.position.set(0, 0.035, 0.01);
      const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 10), shoeAccMat);
      toeCap.scale.set(1, 0.65, 0.9);
      toeCap.position.set(0, 0.02, 0.11);
      sGroup.add(sole, upper, toeCap);

      if (shoe.shape === 'high' || shoe.shape === 'boot') {
        const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.085, 0.13, 16), shoeUpperMat);
        collar.position.set(0, 0.11, -0.04);
        sGroup.add(collar);
      }
      g.add(sGroup);
    });

    this.charRoot.add(g);
  }

  animate() {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(() => this.animate());

    const t = performance.now() * 0.001;

    // Gentle auto-turn when not dragging
    if (!this.isDragging && this.autoSpinSpeed) {
      this.targetRotY += this.autoSpinSpeed;
    }

    // Smooth inertia rotation
    this.rotY += (this.targetRotY - this.rotY) * 0.1;
    this.charRoot.rotation.y = this.rotY;

    // Subtle alive breathing/floating
    this.charRoot.position.y = Math.sin(t * 2.1) * 0.022;

    // Smooth pop bounce settle
    this.bounceScale += (1 - this.bounceScale) * 0.14;
    this.charRoot.scale.setScalar(this.bounceScale);

    // Smooth camera focus interpolation
    this.camera.position.y += (this.targetCamY - this.camera.position.y) * 0.09;
    this.camera.position.z += (this.targetCamZ - this.camera.position.z) * 0.09;
    this.camera.lookAt(0, this.targetLookY, 0);

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);
    this.clearCharacter();
    this.renderer.dispose();
  }
}
