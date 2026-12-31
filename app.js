// ============================================================================
// HUH v4 — Main App Controller
// 1. Vibrant Pixel Sunset Landing + 3D HUH Logo + 2 Glossy Pixel Buttons
// 2. WayHard 3D Studio Dashboard (NO SCROLL! 3D Character on Left, START /
//    CHARACTER / SETTING on Right, Tilted Spinning CD, HUH Package Box)
// 3. "Swag + Accessories" Glossy Dark Chrome 3D Locker (NO SCROLL! 3D Character
//    on Left with Chrome < > Spin Arrows + 3-Col Glossy Item Grid on Right!)
// 4. Live Curved CRT TV 3D Profile View (via START)
// ============================================================================
import { icon } from './icons.js';
import {
  CRT_COLORS,
  SOCIAL_PLATFORMS,
  SHOWCASE_PROFILES,
  loadUserProfile,
  saveUserProfile,
  loadAuthState,
  saveAuthState,
} from './data.js';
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
  renderCharacterPortrait,
  renderItemPreview,
} from './avatar-engine.js';
import { Character3DStage } from './character3d.js';
import { BUILTIN_TRACKS, synth } from './synth.js';
import { mountCrtProfileView, cleanupProfileView } from './profile-view.js';

const appRoot = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');
const toastRoot = document.getElementById('toast-root');

let activeDash3D = null;
let swagClockTimer = null;

function disposeDash3D() {
  if (activeDash3D) { activeDash3D.dispose(); activeDash3D = null; }
  if (swagClockTimer) { clearInterval(swagClockTimer); swagClockTimer = null; }
}

function getCurrentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) return hash.startsWith('/') ? hash : `/${hash}`;
  return '/';
}

function getAmPmClock() {
  const d = new Date();
  let h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m}${ampm}`;
}

const state = {
  profile: loadUserProfile(),
  auth: loadAuthState(),
  route: getCurrentRoute(),
  dashMode: 'home', // 'home' (WayHard Menu: START / CHARACTER / SETTING) | 'character' (Swag + Accessories 3D Locker) | 'setting'
  swagCat: 'tops', // hair | face | eyes | tops | pants | shoes | gear
  genderFilter: 'all',
};

function escapeHtml(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  toastRoot.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function navigate(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (window.location.hash !== `#${normalized}`) {
    window.location.hash = `#${normalized}`;
  }
  state.route = normalized;
  synth.stop();
  render();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => {
  state.route = getCurrentRoute();
  synth.stop();
  render();
});

function updateProfile(patch) {
  state.profile = { ...state.profile, ...patch };
  saveUserProfile(state.profile);
}

// ============================================================================
// 3D EXTRUDED PIXEL "HUH" LOGO SVG
// ============================================================================
const HUH_3D_LOGO_SVG = `
<svg class="logo-3d-svg" viewBox="0 0 260 96" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-label="HUH">
  <defs>
    <pattern id="dither-side" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="#6b34c9"/>
      <rect x="0" y="0" width="2" height="2" fill="#4e1f9e"/>
      <rect x="2" y="2" width="2" height="2" fill="#4e1f9e"/>
    </pattern>
    <linearGradient id="face-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#e9d8ff"/>
      <stop offset="100%" stop-color="#c69cff"/>
    </linearGradient>
  </defs>
  <g fill="#190c33" transform="translate(8, 10)">
    <rect x="6" y="4" width="26" height="76"/><rect x="52" y="4" width="26" height="76"/><rect x="26" y="32" width="32" height="22"/>
    <rect x="92" y="4" width="26" height="66"/><rect x="138" y="4" width="26" height="66"/><rect x="100" y="58" width="56" height="22"/>
    <rect x="178" y="4" width="26" height="76"/><rect x="224" y="4" width="26" height="76"/><rect x="198" y="32" width="32" height="22"/>
  </g>
  <g fill="url(#dither-side)" stroke="#190c33" stroke-width="4" transform="translate(4, 6)">
    <path d="M10 8h20v26h24V8h20v68H54V50H30v26H10z"/>
    <path d="M96 8h20v48h24V8h20v56h-8v12h-48V64h-8z"/>
    <path d="M182 8h20v26h24V8h20v68h-20V50h-24v26h-20z"/>
  </g>
  <g fill="url(#face-grad)" stroke="#190c33" stroke-width="4">
    <path d="M10 8h20v26h24V8h20v68H54V50H30v26H10z"/>
    <path d="M96 8h20v48h24V8h20v56h-8v12h-48V64h-8z"/>
    <path d="M182 8h20v26h24V8h20v68h-20V50h-24v26h-20z"/>
  </g>
  <g fill="#ffffff" opacity="0.9">
    <rect x="14" y="12" width="12" height="4"/><rect x="58" y="12" width="12" height="4"/>
    <rect x="100" y="12" width="12" height="4"/><rect x="144" y="12" width="12" height="4"/>
    <rect x="186" y="12" width="12" height="4"/><rect x="230" y="12" width="12" height="4"/>
  </g>
</svg>
`;

const CHROME_ARROW_LEFT = `<svg width="34" height="46" viewBox="0 0 34 46" fill="none"><defs><linearGradient id="cgL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#9ca3af"/><stop offset="100%" stop-color="#1f2937"/></linearGradient></defs><path d="M30 4L6 23L30 42L23 23L30 4Z" fill="url(#cgL)" stroke="#ffffff" stroke-width="2"/></svg>`;
const CHROME_ARROW_RIGHT = `<svg width="34" height="46" viewBox="0 0 34 46" fill="none"><defs><linearGradient id="cgR" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#9ca3af"/><stop offset="100%" stop-color="#1f2937"/></linearGradient></defs><path d="M4 4L28 23L4 42L11 23L4 4Z" fill="url(#cgR)" stroke="#ffffff" stroke-width="2"/></svg>`;

// ============================================================================
// AUTH MODAL (Mock Discord, Google, Email -> Opens WayHard 3D Studio!)
// ============================================================================
function openAuthModal(mode = 'signup') {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="auth-bg">
      <div class="modal-card">
        <div class="modal-head">
          <h2>${mode === 'login' ? 'LOG IN TO HUH' : 'CREATE YOUR HUH'}</h2>
          <button class="nav-pill-btn" id="close-auth">×</button>
        </div>
        <input class="modal-input" id="auth-user" value="${escapeHtml(state.profile.username)}" placeholder="Username (huh.lol/@...)" />
        <button class="oauth-btn" data-oauth="discord">${icon('discord')} Continue with Discord</button>
        <button class="oauth-btn" data-oauth="google">${icon('google')} Continue with Google</button>
        <form id="auth-email-form" style="display:flex;gap:8px;margin-top:6px">
          <input class="modal-input" style="margin-bottom:0" type="email" id="auth-email" placeholder="Email address..." required />
          <button type="submit" class="pix-btn pix-btn-purple pix-btn-sm">GO</button>
        </form>
      </div>
    </div>
  `;

  const close = () => { modalRoot.innerHTML = ''; };
  modalRoot.querySelector('#close-auth').addEventListener('click', close);
  modalRoot.querySelector('#auth-bg').addEventListener('click', (e) => { if (e.target.id === 'auth-bg') close(); });

  const finish = (provider) => {
    const raw = modalRoot.querySelector('#auth-user').value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    const handle = raw || state.profile.username || 'morish';
    state.auth = { loggedIn: true, provider };
    saveAuthState(state.auth);
    updateProfile({ username: handle, displayName: handle });
    state.dashMode = 'home';
    close();
    toast(`Welcome @${handle}!`);
    navigate('/dashboard');
  };

  modalRoot.querySelectorAll('[data-oauth]').forEach((b) => b.addEventListener('click', () => finish(b.dataset.oauth)));
  modalRoot.querySelector('#auth-email-form').addEventListener('submit', (e) => { e.preventDefault(); finish('email'); });
}

// ============================================================================
// VIEW 1: VIBRANT PIXEL SUNSET LANDING
// ============================================================================
function renderLanding() {
  cleanupProfileView();
  disposeDash3D();
  const showcase = [SHOWCASE_PROFILES.bohemian, SHOWCASE_PROFILES.morish, SHOWCASE_PROFILES.mira];

  appRoot.innerHTML = `
    <div class="landing-hero-page">
      <div class="landing-sky-bg"></div>
      <div class="landing-sky-vignette"></div>

      <header class="top-nav">
        <a href="#/" class="nav-brand" data-nav="/">
          <span class="nav-brand-dot">H</span>
          <span>HUH</span>
        </a>
        <div style="display:flex;gap:8px">
          <button class="nav-pill-btn" data-nav="/dashboard">3D Studio</button>
          <button class="nav-pill-btn" id="top-login-btn">Log In</button>
        </div>
      </header>

      <main class="hero-center">
        <div class="logo-3d-wrap">${HUH_3D_LOGO_SVG}</div>
        <p class="hero-sub">
          Style your interactive 3D streetwear avatar, drop your song on a spinning CD, and share your retro CRT bio page.
        </p>
        <div class="hero-cta-row">
          <button class="pix-btn pix-btn-purple" id="hero-signup-btn">SIGN UP FREE</button>
          <button class="pix-btn pix-btn-cyan" id="hero-login-btn">LOG IN</button>
        </div>

        <div class="fanned-showcase">
          ${showcase.map((p, idx) => {
            const crt = CRT_COLORS.find((c) => c.id === p.crtTheme) || CRT_COLORS[0];
            return `
              <div class="fan-card" data-nav="/@${escapeHtml(p.username)}">
                <div class="fan-crt-mini" style="background:${crt.bg};color:${crt.ink}">
                  <div class="fan-crt-top"><span>Y||| ✉</span><span>10:34</span></div>
                  <canvas class="fan-crt-canvas pixel-canvas" id="fan-canvas-${idx}"></canvas>
                  <div class="fan-crt-bottom"><span>Menu</span><span>${escapeHtml(p.displayName)}</span><span>Back</span></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </main>
    </div>
  `;

  showcase.forEach((p, idx) => {
    const c = document.getElementById(`fan-canvas-${idx}`);
    const crt = CRT_COLORS.find((x) => x.id === p.crtTheme) || CRT_COLORS[0];
    if (c) renderCharacterPortrait(c, p.avatarConfig, { mode: p.username === 'morish' ? 'amber' : 'color', crtColor: crt.hex });
  });

  appRoot.querySelector('#hero-signup-btn')?.addEventListener('click', () => openAuthModal('signup'));
  appRoot.querySelector('#hero-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  appRoot.querySelector('#top-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  bindNav(appRoot);
}

// ============================================================================
// VIEW 2A: WAYHARD 3D STUDIO DASHBOARD (EXACT photo-1.jpg — NO SCROLL!)
// Left: Live 3D Character | Right: START, CHARACTER, SETTING + Tilted Spinning CD + HUH Package
// ============================================================================
function renderWayHardHome() {
  cleanupProfileView();
  disposeDash3D();
  document.body.classList.add('no-scroll-lock');

  const p = state.profile;
  const trackName = p.customTrackTitle || (BUILTIN_TRACKS.find((t) => t.id === p.trackId)?.title || '01. Midnight Rooftop');

  appRoot.innerHTML = `
    <div class="wh-studio-viewport">
      <!-- Far Left Vertical Watermark & Mini Floating Disc (photo-1.jpg!) -->
      <div class="wh-left-rail">
        <div class="wh-mini-disc"><img src="./assets/y2k-cd.jpg" alt="" /></div>
        <div class="wh-vertical-script">HUH · Studio</div>
        <div style="height:20px"></div>
      </div>

      <!-- Left/Center Interactive 3D Character -->
      <div class="wh-3d-stage">
        <div id="wh-3d-host" class="wh-3d-canvas-host"></div>
        <div class="wh-drag-hint">DRAG TO SPIN 360°</div>
      </div>

      <!-- Right Column: START / CHARACTER / SETTING + Tilted Spinning CD + ESRB Stamp -->
      <div class="wh-right-col">
        ${state.dashMode === 'setting' ? renderInlineSettings(p) : `
          <nav class="wh-main-menu">
            <button class="wh-menu-item active" id="wh-btn-start">
              <span class="wh-blue-arrow">▶</span>
              <span>START</span>
            </button>
            <button class="wh-menu-item" id="wh-btn-character">
              <span class="wh-blue-arrow">▶</span>
              <span>CHARACTER</span>
            </button>
            <button class="wh-menu-item" id="wh-btn-setting">
              <span class="wh-blue-arrow">▶</span>
              <span>SETTING</span>
            </button>
          </nav>
        `}

        <!-- Tilted Spinning Metallic CD (EXACT photo-1.jpg!) -->
        <div class="wh-cd-zone">
          <div class="wh-cd-tilt ${synth.isPlaying ? 'spinning' : ''}" id="wh-cd-btn" title="Click CD to Play / Pause">
            <img src="./assets/y2k-cd.jpg" alt="CD" class="wh-cd-disc" />
          </div>
          <div class="wh-cd-meta">
            <small>${synth.isPlaying ? '● SPINNING' : '○ CLICK CD'}</small>
            <strong>${escapeHtml(trackName)}</strong>
            <label class="wh-cd-upload">
              ↑ UPLOAD MP3
              <input type="file" accept="audio/*" id="wh-cd-upload-input" style="display:none" />
            </label>
          </div>
        </div>

        <!-- Bottom-Right WayHard ESRB Package Box -->
        <div class="wh-esrb-wrap">
          <div class="wh-esrb-caption">HUH PACKAGE</div>
          <div class="wh-esrb-box">
            <div class="wh-esrb-top">
              <div class="wh-esrb-badge">
                <div class="wh-esrb-badge-head">@${escapeHtml(p.username.toUpperCase())}</div>
                <div class="wh-esrb-letter">H</div>
                <div class="wh-esrb-badge-foot">3d experience</div>
              </div>
              <div class="wh-esrb-right">
                <div class="wh-esrb-domain">HUH.LOL</div>
                <div style="font-size:10px;opacity:0.65;margin-top:2px">/@${escapeHtml(p.username)}</div>
              </div>
            </div>
            <div class="wh-esrb-bottom">Online Profile - Real Life 3D Experience</div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Mount live 3D Character (starts with iconic slight back/side 3D angle & smooth idle turn!)
  const host = document.getElementById('wh-3d-host');
  activeDash3D = new Character3DStage(host, p.avatarConfig, {
    interactive: true,
    autoSpinSpeed: 0.005,
    startRotY: 0.28,
    camY: 1.06,
    camZ: 3.55,
    lookY: 0.96,
  });

  // Main menu clicks
  document.getElementById('wh-btn-start')?.addEventListener('click', () => {
    navigate(`/@${state.profile.username}`);
  });
  document.getElementById('wh-btn-character')?.addEventListener('click', () => {
    state.dashMode = 'character';
    renderSwagLocker();
  });
  document.getElementById('wh-btn-setting')?.addEventListener('click', () => {
    state.dashMode = 'setting';
    renderWayHardHome();
  });

  // Inline Settings bindings (if open)
  bindInlineSettings();

  // Tilted CD Play/Pause + Upload
  document.getElementById('wh-cd-btn')?.addEventListener('click', () => {
    synth.setVolume((state.profile.audioVolume ?? 40) / 100);
    if (synth.currentTrack?.id !== state.profile.trackId || synth.customUrl !== (state.profile.customAudioUrl || '')) {
      synth.setTrack(state.profile.trackId, state.profile.customAudioUrl);
    }
    synth.toggle();
    document.getElementById('wh-cd-btn')?.classList.toggle('spinning', synth.isPlaying);
    const sm = appRoot.querySelector('.wh-cd-meta small');
    if (sm) sm.textContent = synth.isPlaying ? '● SPINNING' : '○ CLICK CD';
  });

  document.getElementById('wh-cd-upload-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objUrl = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    updateProfile({ customAudioUrl: objUrl, customTrackTitle: cleanName });
    synth.setTrack(state.profile.trackId, objUrl);
    synth.play();
    toast(`Loaded "${cleanName}" onto CD!`);
    renderWayHardHome();
  });
}

function renderInlineSettings(p) {
  const dc = p.connections.discord;
  return `
    <div class="wh-inline-panel">
      <div class="wh-inline-head">
        <span>SETTING</span>
        <button class="wh-back-mini" id="set-back-btn">← BACK</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
        <div>
          <label class="wh-mini-label">USERNAME</label>
          <input class="wh-input" id="set-user" value="${escapeHtml(p.username)}" />
        </div>
        <div>
          <label class="wh-mini-label">DISCORD HANDLE</label>
          <input class="wh-input" id="set-dc" value="${escapeHtml(dc.handle)}" />
        </div>
      </div>
      <div>
        <label class="wh-mini-label">BIO</label>
        <input class="wh-input" id="set-bio" value="${escapeHtml(p.bio)}" />
      </div>
      <div>
        <label class="wh-mini-label">CRT TV COLOR</label>
        <div style="display:flex;gap:6px">
          ${CRT_COLORS.map((c) => `
            <button data-set-crt="${c.id}" style="width:24px;height:24px;background:${c.hex};border:${p.crtTheme === c.id ? '3px solid #111' : '1.5px solid #666'}"></button>
          `).join('')}
        </div>
      </div>
      <div>
        <label class="wh-mini-label">ADD LINK (TITLE + URL)</label>
        <form id="set-add-link" style="display:flex;gap:4px">
          <input class="wh-input" id="set-lt" placeholder="Title" required />
          <input class="wh-input" id="set-lu" placeholder="https://..." required />
          <button type="submit" class="wh-back-mini">+</button>
        </form>
      </div>
      <div style="display:flex;gap:6px;margin-top:2px">
        <button class="wh-back-mini" id="set-copy-url" style="flex:1">COPY PROFILE URL</button>
        <button class="wh-back-mini" id="set-home-btn">HOME</button>
      </div>
    </div>
  `;
}

function bindInlineSettings() {
  document.getElementById('set-back-btn')?.addEventListener('click', () => {
    state.dashMode = 'home';
    renderWayHardHome();
  });
  document.getElementById('set-user')?.addEventListener('input', (e) => {
    const slug = e.target.value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') || 'morish';
    updateProfile({ username: slug, displayName: e.target.value || slug });
  });
  document.getElementById('set-dc')?.addEventListener('input', (e) => {
    state.profile.connections.discord.handle = e.target.value;
    saveUserProfile(state.profile);
  });
  document.getElementById('set-bio')?.addEventListener('input', (e) => updateProfile({ bio: e.target.value }));
  appRoot.querySelectorAll('[data-set-crt]').forEach((b) => {
    b.addEventListener('click', () => {
      updateProfile({ crtTheme: b.dataset.setCrt });
      renderWayHardHome();
      toast('CRT color updated!');
    });
  });
  document.getElementById('set-add-link')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('set-lt').value.trim();
    let url = document.getElementById('set-lu').value.trim();
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    updateProfile({ links: [...state.profile.links, { id: `l_${Date.now()}`, title, url, icon: 'link', enabled: true }] });
    document.getElementById('set-lt').value = '';
    document.getElementById('set-lu').value = '';
    toast(`Added "${title}"!`);
  });
  document.getElementById('set-copy-url')?.addEventListener('click', () => {
    const url = `${window.location.href.split('#')[0]}#/@${state.profile.username}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    toast(`Copied huh.lol/@${state.profile.username}`);
  });
  document.getElementById('set-home-btn')?.addEventListener('click', () => navigate('/'));
}

// ============================================================================
// VIEW 2B: "SWAG + ACCESSORIES" GLOSSY CHROME 3D LOCKER (EXACT Copy Paste photo!)
// ============================================================================
function renderSwagLocker() {
  cleanupProfileView();
  disposeDash3D();
  document.body.classList.add('no-scroll-lock');

  const p = state.profile;
  const cats = [
    { id: 'hair', label: 'HAIR (50)', focus: 'head' },
    { id: 'face', label: 'FACE (50)', focus: 'head' },
    { id: 'eyes', label: 'EYES (24)', focus: 'head' },
    { id: 'tops', label: 'TOPS (60)', focus: 'tops' },
    { id: 'pants', label: 'PANTS (30)', focus: 'pants' },
    { id: 'shoes', label: 'SHOES (30)', focus: 'shoes' },
    { id: 'gear', label: 'GEAR', focus: 'tops' },
  ];

  appRoot.innerHTML = `
    <div class="swag-viewport">
      <!-- TOP-LEFT GLOSSY CHROME USER PILL (EXACT Copy Paste photo!) -->
      <div class="swag-top-row">
        <div class="swag-user-pill">
          <div class="swag-user-avatar"><canvas id="swag-mini-av" class="pixel-canvas"></canvas></div>
          <span class="swag-user-name">${escapeHtml(p.displayName || p.username)}</span>
          <span class="swag-user-clock" id="swag-clock">${getAmPmClock()}</span>
        </div>
        <button class="swag-cat-pill" id="swag-rand-btn" style="padding:7px 14px">🎲 RANDOM FIT</button>
      </div>

      <!-- MIDDLE: LEFT 3D CHARACTER + CHROME < > ARROWS | RIGHT GLOSSY "Swag + Accessories" PANEL -->
      <div class="swag-middle">
        <div class="swag-char-zone">
          <button class="swag-spin-arrow left" id="swag-spin-left" title="Rotate Left">${CHROME_ARROW_LEFT}</button>
          <div id="swag-3d-host" class="swag-3d-host"></div>
          <button class="swag-spin-arrow right" id="swag-spin-right" title="Rotate Right">${CHROME_ARROW_RIGHT}</button>
        </div>

        <div class="swag-glass-panel">
          <div class="swag-panel-header">Swag + Accessories</div>

          <div class="swag-cat-strip">
            ${cats.map((c) => `
              <button class="swag-cat-pill ${state.swagCat === c.id ? 'active' : ''}" data-scat="${c.id}" data-focus="${c.focus}">${c.label}</button>
            `).join('')}
          </div>

          <div id="swag-panel-body" style="display:flex;flex-direction:column;flex:1;min-height:0">
            ${renderSwagGridMarkup()}
          </div>
        </div>
      </div>

      <!-- BOTTOM CONSOLE BAR: back (X) & start (O) -->
      <div class="swag-bottom-row">
        <button class="console-action-btn" id="swag-back-btn">
          <span>back</span>
          <span class="console-orb">X</span>
        </button>
        <button class="console-action-btn" id="swag-start-btn">
          <span>start</span>
          <span class="console-orb">O</span>
        </button>
      </div>
    </div>
  `;

  // Mini avatar in glossy top-left pill
  const miniAv = document.getElementById('swag-mini-av');
  if (miniAv) renderCharacterPortrait(miniAv, p.avatarConfig, { mode: 'color' });

  // Mount Live 3D Character (stays mounted smoothly while you switch clothes & hair!)
  const host = document.getElementById('swag-3d-host');
  activeDash3D = new Character3DStage(host, p.avatarConfig, {
    interactive: true,
    autoSpinSpeed: 0.0025,
    startRotY: 0.14,
  });
  const initFocus = cats.find((c) => c.id === state.swagCat)?.focus || 'full';
  activeDash3D.focusPart(initFocus);

  // Spin buttons
  document.getElementById('swag-spin-left')?.addEventListener('click', () => {
    if (activeDash3D) activeDash3D.targetRotY -= Math.PI / 3;
  });
  document.getElementById('swag-spin-right')?.addEventListener('click', () => {
    if (activeDash3D) activeDash3D.targetRotY += Math.PI / 3;
  });

  // Randomize fit in 3D
  document.getElementById('swag-rand-btn')?.addEventListener('click', () => {
    const r = (n) => Math.floor(Math.random() * n);
    state.profile.avatarConfig = {
      ...state.profile.avatarConfig,
      skin: r(SKIN_TONES.length),
      hair: r(HAIRSTYLES.length),
      hairColor: r(HAIR_COLORS.length),
      face: r(FACE_STYLES.length),
      eyes: r(EYE_STYLES.length),
      top: r(TOPS.length),
      pants: r(PANTS.length),
      shoes: r(SHOES.length),
      chain: r(CHAINS.length),
      eyewear: Math.random() > 0.6 ? r(EYEWEAR.length) : 0,
      watch: r(WATCHES.length),
    };
    saveUserProfile(state.profile);
    activeDash3D.buildCharacter(state.profile.avatarConfig);
    activeDash3D.triggerShowcaseSpin();
    refreshSwagPanelOnly();
    toast('New 3D Fit Generated!');
  });

  // Category switches (smoothly moves 3D camera WITHOUT reloading WebGL!)
  appRoot.querySelectorAll('[data-scat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.swagCat = btn.dataset.scat;
      appRoot.querySelectorAll('[data-scat]').forEach((x) => x.classList.toggle('active', x === btn));
      activeDash3D?.focusPart(btn.dataset.focus);
      refreshSwagPanelOnly();
    });
  });

  // Bottom console buttons
  document.getElementById('swag-back-btn')?.addEventListener('click', () => {
    state.dashMode = 'home';
    renderWayHardHome();
  });
  document.getElementById('swag-start-btn')?.addEventListener('click', () => {
    navigate(`/@${state.profile.username}`);
  });

  swagClockTimer = setInterval(() => {
    const c = document.getElementById('swag-clock');
    if (c) c.textContent = getAmPmClock();
  }, 15000);

  bindSwagItems();
}

function refreshSwagPanelOnly() {
  const body = document.getElementById('swag-panel-body');
  if (!body) return;
  body.innerHTML = renderSwagGridMarkup();
  const miniAv = document.getElementById('swag-mini-av');
  if (miniAv) renderCharacterPortrait(miniAv, state.profile.avatarConfig, { mode: 'color' });
  bindSwagItems();
}

function renderSwagGridMarkup() {
  const cfg = state.profile.avatarConfig;
  const cat = state.swagCat;

  if (cat === 'hair') {
    return `
      <div class="swag-swatch-bar">
        ${HAIR_COLORS.map((hc, i) => `<button class="swag-swatch ${cfg.hairColor === i ? 'active' : ''}" style="background:${hc.base}" title="${hc.name}" data-av="hairColor" data-val="${i}"></button>`).join('')}
      </div>
      <div class="swag-items-grid">
        ${HAIRSTYLES.map((h) => `
          <button class="swag-item-tile ${cfg.hair === h.id ? 'active' : ''}" data-av="hair" data-val="${h.id}">
            <div class="swag-tile-thumb" style="background:rgba(255,255,255,0.08);font-family:var(--font-pixel);font-size:12px">#${h.id + 1}</div>
            <span class="swag-tile-name">${escapeHtml(h.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'face') {
    return `
      <div class="swag-swatch-bar">
        ${SKIN_TONES.map((s, i) => `<button class="swag-swatch ${cfg.skin === i ? 'active' : ''}" style="background:${s.base}" title="${s.name}" data-av="skin" data-val="${i}"></button>`).join('')}
      </div>
      <div class="swag-items-grid">
        ${FACE_STYLES.map((f) => `
          <button class="swag-item-tile ${cfg.face === f.id ? 'active' : ''}" data-av="face" data-val="${f.id}">
            <div class="swag-tile-thumb" style="background:${SKIN_TONES[cfg.skin].base};color:#111;font-family:var(--font-pixel);font-size:11px">#${f.id + 1}</div>
            <span class="swag-tile-name">${escapeHtml(f.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'eyes') {
    return `
      <div class="swag-swatch-bar">
        ${EYE_COLORS.map((ec, i) => `<button class="swag-swatch ${cfg.eyeColor === i ? 'active' : ''}" style="background:${ec}" data-av="eyeColor" data-val="${i}"></button>`).join('')}
      </div>
      <div class="swag-items-grid">
        ${EYE_STYLES.map((e) => `
          <button class="swag-item-tile ${cfg.eyes === e.id ? 'active' : ''}" data-av="eyes" data-val="${e.id}">
            <div class="swag-tile-thumb" style="background:rgba(255,255,255,0.08);font-family:var(--font-pixel);font-size:11px">◉ ◉</div>
            <span class="swag-tile-name">${escapeHtml(e.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'tops') {
    const list = TOPS.filter((t) => {
      if (state.genderFilter === 'boys') return t.gender === 'Boys' || t.gender === 'Unisex';
      if (state.genderFilter === 'girls') return t.gender === 'Girls' || t.gender === 'Unisex';
      return true;
    });
    return `
      <div class="swag-swatch-bar">
        ${['all', 'boys', 'girls'].map((g) => `<button class="swag-cat-pill ${state.genderFilter === g ? 'active' : ''}" data-gfilter="${g}">${g.toUpperCase()}</button>`).join('')}
      </div>
      <div class="swag-items-grid">
        ${list.map((t) => `
          <button class="swag-item-tile ${cfg.top === t.id ? 'active' : ''}" data-av="top" data-val="${t.id}">
            <div class="swag-tile-thumb"><canvas class="pixel-canvas" data-thumb-type="top" data-thumb-id="${t.id}"></canvas></div>
            <span class="swag-tile-name">${escapeHtml(t.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'pants') {
    return `
      <div class="swag-items-grid">
        ${PANTS.map((pt) => `
          <button class="swag-item-tile ${cfg.pants === pt.id ? 'active' : ''}" data-av="pants" data-val="${pt.id}">
            <div class="swag-tile-thumb"><canvas class="pixel-canvas" data-thumb-type="pants" data-thumb-id="${pt.id}"></canvas></div>
            <span class="swag-tile-name">${escapeHtml(pt.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'shoes') {
    return `
      <div class="swag-items-grid">
        ${SHOES.map((sh) => `
          <button class="swag-item-tile ${cfg.shoes === sh.id ? 'active' : ''}" data-av="shoes" data-val="${sh.id}">
            <div class="swag-tile-thumb"><canvas class="pixel-canvas" data-thumb-type="shoes" data-thumb-id="${sh.id}"></canvas></div>
            <span class="swag-tile-name">${escapeHtml(sh.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  // GEAR (Chains + Eyewear + Watches)
  return `
    <div class="swag-items-grid">
      ${CHAINS.map((c) => `
        <button class="swag-item-tile ${cfg.chain === c.id ? 'active' : ''}" data-av="chain" data-val="${c.id}">
          <div class="swag-tile-thumb"><canvas class="pixel-canvas" data-thumb-type="chain" data-thumb-id="${c.id}"></canvas></div>
          <span class="swag-tile-name">${escapeHtml(c.name)}</span>
        </button>
      `).join('')}
      ${EYEWEAR.map((e) => `
        <button class="swag-item-tile ${cfg.eyewear === e.id ? 'active' : ''}" data-av="eyewear" data-val="${e.id}">
          <div class="swag-tile-thumb"><canvas class="pixel-canvas" data-thumb-type="shades" data-thumb-id="${e.id}"></canvas></div>
          <span class="swag-tile-name">${escapeHtml(e.name)}</span>
        </button>
      `).join('')}
      ${WATCHES.map((w) => `
        <button class="swag-item-tile ${cfg.watch === w.id ? 'active' : ''}" data-av="watch" data-val="${w.id}">
          <div class="swag-tile-thumb"><canvas class="pixel-canvas" data-thumb-type="watch" data-thumb-id="${w.id}"></canvas></div>
          <span class="swag-tile-name">${escapeHtml(w.name)}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function bindSwagItems() {
  const body = document.getElementById('swag-panel-body');
  if (!body) return;

  // Render visual thumbnails for every item tile inside the Swag + Accessories panel!
  body.querySelectorAll('canvas[data-thumb-type]').forEach((cv) => {
    const type = cv.dataset.thumbType;
    const id = Number(cv.dataset.thumbId);
    const previewCfg = { ...state.profile.avatarConfig };
    if (type === 'top') previewCfg.top = id;
    if (type === 'pants') previewCfg.pants = id;
    if (type === 'shoes') previewCfg.shoes = id;
    if (type === 'chain') previewCfg.chain = id;
    if (type === 'shades') previewCfg.eyewear = id;
    if (type === 'watch') previewCfg.watch = id;
    renderItemPreview(cv, type, previewCfg);
  });

  body.querySelectorAll('[data-gfilter]').forEach((b) => {
    b.addEventListener('click', () => {
      state.genderFilter = b.dataset.gfilter;
      refreshSwagPanelOnly();
    });
  });

  body.querySelectorAll('[data-av]').forEach((b) => {
    b.addEventListener('click', () => {
      const key = b.dataset.av;
      const val = Number(b.dataset.val);
      state.profile.avatarConfig = { ...state.profile.avatarConfig, [key]: val };
      saveUserProfile(state.profile);
      if (activeDash3D) {
        activeDash3D.buildCharacter(state.profile.avatarConfig);
        activeDash3D.triggerShowcaseSpin();
      }
      refreshSwagPanelOnly();
    });
  });
}

// ============================================================================
// VIEW 3: LIVE 3D CRT PROFILE
// ============================================================================
function renderPublicProfile(username) {
  disposeDash3D();
  const clean = username.toLowerCase();
  const isOwn = clean === state.profile.username.toLowerCase();
  const profile = isOwn ? state.profile : (SHOWCASE_PROFILES[clean] || state.profile);

  if (isOwn) {
    state.profile.views = (state.profile.views || 0) + 1;
    saveUserProfile(state.profile);
  }

  mountCrtProfileView(appRoot, profile, {
    onNavigate: navigate,
    onUploadAudio: (url, title) => {
      if (isOwn) {
        state.profile.customAudioUrl = url;
        state.profile.customTrackTitle = title;
        saveUserProfile(state.profile);
      }
      toast(`Loaded "${title}" onto CD!`);
    },
  });
}

function bindNav(scope) {
  scope.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(el.dataset.nav);
    });
  });
}

function render() {
  const path = state.route;
  if (path === '/dashboard') {
    if (state.dashMode === 'character') renderSwagLocker();
    else renderWayHardHome();
  } else if (path.startsWith('/@')) {
    renderPublicProfile(path.slice(2));
  } else {
    renderLanding();
  }
}

render();
