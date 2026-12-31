// ============================================================================
// HUH v3 — Main App Controller
// 1. Vibrant Pixel Sunset Landing + 3D Pixel HUH Logo + Live Curved CRT Showcase
// 2. BOHEMIAN·JTA Streetwear Pixel Character Dashboard (50 Hair, 50 Face, 24 Eyes,
//    60 Tops, 30 Pants, 30 Shoes, Gear, CD Audio Upload, Links & Discord)
// 3. Locked No-Scroll Curved CRT TV + WayHard Profile View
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
  computeStreetStats,
  renderCharacterFull,
  renderCharacterPortrait,
  renderItemPreview,
} from './avatar-engine.js';
import { BUILTIN_TRACKS, synth } from './synth.js';
import { mountCrtProfileView, cleanupProfileView } from './profile-view.js';

const appRoot = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');
const toastRoot = document.getElementById('toast-root');

function getCurrentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) return hash.startsWith('/') ? hash : `/${hash}`;
  return '/';
}

const state = {
  profile: loadUserProfile(),
  auth: loadAuthState(),
  route: getCurrentRoute(),
  wardrobeCat: 'hair', // hair | face | eyes | tops | pants | shoes | gear | cd
  genderFilter: 'all', // all | boys | girls
};

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  toastRoot.appendChild(el);
  setTimeout(() => el.remove(), 2400);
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

function updateProfile(patch, { rerender = false } = {}) {
  state.profile = { ...state.profile, ...patch };
  saveUserProfile(state.profile);
  if (rerender) render();
}

function updateAvatar(patch, { rerenderWardrobe = true } = {}) {
  state.profile.avatarConfig = { ...state.profile.avatarConfig, ...patch };
  saveUserProfile(state.profile);
  if (rerenderWardrobe) renderDashboard();
  else repaintDashboardCanvases();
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

// ============================================================================
// AUTH MODAL (Mock Discord, Google, Email)
// ============================================================================
function openAuthModal(mode = 'signup') {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="auth-bg">
      <div class="modal-card dark">
        <div class="modal-head">
          <h2>${mode === 'login' ? 'LOG IN TO HUH' : 'CREATE YOUR HUH'}</h2>
          <button class="nav-pill-btn" id="close-auth">×</button>
        </div>
        <div class="field-row">
          <label>USERNAME HANDLE (huh.lol/@)</label>
          <input class="modal-input" id="auth-user" value="${escapeHtml(state.profile.username)}" placeholder="morish" />
        </div>
        <button class="oauth-btn" data-oauth="discord">${icon('discord')} Continue with Discord</button>
        <button class="oauth-btn" data-oauth="google">${icon('google')} Continue with Google</button>
        <form id="auth-email-form" style="display:flex;gap:8px;margin-top:8px">
          <input class="modal-input" type="email" id="auth-email" placeholder="Email address..." required />
          <button type="submit" class="pix-btn pix-btn-purple pix-btn-sm">GO</button>
        </form>
        <p style="font-size:11px;opacity:0.65;margin-top:12px;text-align:center">Demo Mode · OAuth ready for Phase 2</p>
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
    close();
    toast(`Welcome @${handle}!`);
    navigate('/dashboard');
  };

  modalRoot.querySelectorAll('[data-oauth]').forEach((b) => b.addEventListener('click', () => finish(b.dataset.oauth)));
  modalRoot.querySelector('#auth-email-form').addEventListener('submit', (e) => { e.preventDefault(); finish('email'); });
}

// ============================================================================
// OPTIONS MODAL INSIDE STREETWEAR DASHBOARD (Links, Discord, Bio, CRT Color)
// ============================================================================
function openOptionsModal() {
  const p = state.profile;
  const dc = p.connections.discord;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="opt-bg">
      <div class="modal-card">
        <div class="modal-head">
          <h2>OPTIONS · LINKS, DISCORD & CRT</h2>
          <button class="jta-pill-btn" id="close-opt">DONE</button>
        </div>

        <div class="field-row">
          <label>BIO</label>
          <input class="modal-input" id="opt-bio" value="${escapeHtml(p.bio)}" />
        </div>

        <div class="field-row">
          <label>CRT TV SCREEN COLOR</label>
          <div class="swatch-strip">
            ${CRT_COLORS.map((c) => `
              <button class="swatch-dot ${p.crtTheme === c.id ? 'active' : ''}" style="background:${c.hex};width:30px;height:30px" title="${c.name}" data-crt-color="${c.id}"></button>
            `).join('')}
          </div>
        </div>

        <div class="field-row">
          <label>DISCORD HANDLE & ACTIVITY</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <input class="modal-input" id="opt-dc-handle" value="${escapeHtml(dc.handle)}" placeholder="Discord Handle" />
            <input class="modal-input" id="opt-dc-act" value="${escapeHtml(dc.activity)}" placeholder="Status text" />
          </div>
        </div>

        <div class="field-row">
          <label>SOCIAL LINKS (ACTIVE ON CRT MENU)</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
            ${SOCIAL_PLATFORMS.slice(0, 6).map((sp) => {
              const found = p.socials.find((s) => s.platform === sp.id) || { platform: sp.id, url: '', enabled: false };
              return `<input class="modal-input" style="font-size:11px;padding:6px 8px" data-opt-social="${sp.id}" value="${escapeHtml(found.url)}" placeholder="${sp.label} URL" />`;
            }).join('')}
          </div>
        </div>

        <div class="field-row">
          <label>ADD CUSTOM LINK</label>
          <form id="opt-add-link" style="display:flex;gap:6px">
            <input class="modal-input" id="opt-l-title" placeholder="Title" required />
            <input class="modal-input" id="opt-l-url" placeholder="https://..." required />
            <button type="submit" class="jta-cat-btn active">+</button>
          </form>
        </div>
      </div>
    </div>
  `;

  const close = () => { modalRoot.innerHTML = ''; };
  modalRoot.querySelector('#close-opt').addEventListener('click', close);
  modalRoot.querySelector('#opt-bg').addEventListener('click', (e) => { if (e.target.id === 'opt-bg') close(); });

  modalRoot.querySelector('#opt-bio').addEventListener('input', (e) => updateProfile({ bio: e.target.value }));
  modalRoot.querySelector('#opt-dc-handle').addEventListener('input', (e) => {
    state.profile.connections.discord.handle = e.target.value;
    saveUserProfile(state.profile);
  });
  modalRoot.querySelector('#opt-dc-act').addEventListener('input', (e) => {
    state.profile.connections.discord.activity = e.target.value;
    saveUserProfile(state.profile);
  });
  modalRoot.querySelectorAll('[data-crt-color]').forEach((b) => {
    b.addEventListener('click', () => {
      updateProfile({ crtTheme: b.dataset.crtColor });
      openOptionsModal();
      toast('CRT screen color updated!');
    });
  });
  modalRoot.querySelectorAll('[data-opt-social]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const id = inp.dataset.optSocial;
      const socials = structuredClone(state.profile.socials);
      const f = socials.find((s) => s.platform === id);
      if (f) { f.url = inp.value; f.enabled = Boolean(inp.value.trim()); }
      else socials.push({ platform: id, url: inp.value, enabled: Boolean(inp.value.trim()) });
      updateProfile({ socials });
    });
  });
  modalRoot.querySelector('#opt-add-link').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = modalRoot.querySelector('#opt-l-title').value.trim();
    let url = modalRoot.querySelector('#opt-l-url').value.trim();
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    const links = [...state.profile.links, { id: `l_${Date.now()}`, title, url, icon: 'link', enabled: true }];
    updateProfile({ links });
    toast(`Added "${title}"!`);
    modalRoot.querySelector('#opt-l-title').value = '';
    modalRoot.querySelector('#opt-l-url').value = '';
  });
}

// ============================================================================
// VIEW 1: VIBRANT PIXEL LANDING PAGE (3D HUH + 2 Buttons + Live CRT Cards)
// ============================================================================
function renderLanding() {
  cleanupProfileView();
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
          <button class="nav-pill-btn" data-nav="/dashboard">Avatar Studio</button>
          <button class="nav-pill-btn" id="top-login-btn">Log In</button>
        </div>
      </header>

      <main class="hero-center">
        <div class="logo-3d-wrap">${HUH_3D_LOGO_SVG}</div>

        <p class="hero-sub">
          Build your pixel streetwear avatar with 200+ brand fits, drop your track on a spinning CD, and launch your retro CRT TV bio page.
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
                  <div class="fan-crt-bottom" style="color:#fff;text-shadow:0 1px 4px rgba(0,0,0,0.8)">
                    <span>Menu</span><span>${escapeHtml(p.displayName)}</span><span>Back</span>
                  </div>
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
    if (c) {
      renderCharacterPortrait(c, p.avatarConfig, {
        mode: p.crtAvatarMode === 'amber' ? 'amber' : 'color',
        crtColor: crt.hex,
      });
    }
  });

  appRoot.querySelector('#hero-signup-btn')?.addEventListener('click', () => openAuthModal('signup'));
  appRoot.querySelector('#hero-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  appRoot.querySelector('#top-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  bindNav(appRoot);
}

// ============================================================================
// VIEW 2: BOHEMIAN·JTA STREETWEAR CHARACTER DASHBOARD (EXACT photo-4.jpg!)
// ============================================================================
function renderDashboard() {
  cleanupProfileView();
  const p = state.profile;
  const cfg = p.avatarConfig;
  const stats = computeStreetStats(cfg);

  const cats = [
    { id: 'hair', label: `HAIR (${HAIRSTYLES.length})` },
    { id: 'face', label: `FACE (${FACE_STYLES.length})` },
    { id: 'eyes', label: `EYES (${EYE_STYLES.length})` },
    { id: 'tops', label: `TOPS (${TOPS.length})` },
    { id: 'pants', label: `PANTS (${PANTS.length})` },
    { id: 'shoes', label: `SHOES (${SHOES.length})` },
    { id: 'gear', label: 'GEAR' },
    { id: 'cd', label: 'MUSIC CD' },
  ];

  const topItem = TOPS[cfg.top] || TOPS[0];
  const pantItem = PANTS[cfg.pants] || PANTS[0];
  const shoeItem = SHOES[cfg.shoes] || SHOES[0];
  const chainItem = CHAINS[cfg.chain] || CHAINS[0];
  const watchItem = WATCHES[cfg.watch] || WATCHES[0];

  appRoot.innerHTML = `
    <div class="jta-shell">
      <div class="jta-frame">
        <!-- LEFT PANEL (BOHEMIAN·JTA Polaroid + Stats + Inventory + SELECT) -->
        <aside class="jta-left">
          <div class="jta-brand-bar">
            <a href="#/" class="jta-title" data-nav="/">HUH · STREET</a>
            <button class="jta-pill-btn" data-nav="/" style="padding:3px 9px;font-size:9px">HOME</button>
          </div>

          <div class="jta-polaroid-zone">
            <div class="jta-polaroid">
              <div class="jta-polaroid-screen">
                <canvas id="jta-polaroid-canvas" class="pixel-canvas"></canvas>
              </div>
              <div class="jta-polaroid-caption">STREETWEAR</div>
            </div>
          </div>

          <div class="jta-stats">
            <div class="jta-stat-row"><span>STYLE:</span><strong>${stats.style}</strong></div>
            <div class="jta-stat-row"><span>CHARISMA:</span><strong>${stats.charisma}</strong></div>
            <div class="jta-stat-row"><span>STREET CRED:</span><strong>${stats.cred}</strong></div>
          </div>

          <div class="jta-inventory-zone">
            <div class="jta-inv-title">INVENTORY</div>
            <div class="jta-inv-grid">
              <button class="jta-inv-cell ${cfg.hair === 40 ? 'active' : ''}" id="inv-airpods" title="Toggle Headphones">
                <canvas id="inv-c-airpods" class="pixel-canvas"></canvas>
                <span>AUDIO</span>
              </button>
              <button class="jta-inv-cell ${cfg.eyewear > 0 ? 'active' : ''}" id="inv-shades" title="Cycle Y2K Shades">
                <canvas id="inv-c-shades" class="pixel-canvas"></canvas>
                <span>SHADES</span>
              </button>
              <button class="jta-inv-cell ${cfg.hair === 29 ? 'active' : ''}" id="inv-bandana" title="Bandana + Locs">
                <canvas id="inv-c-bandana" class="pixel-canvas"></canvas>
                <span>BANDANA</span>
              </button>
              <button class="jta-inv-cell ${FACE_STYLES[cfg.face]?.mouth === 'grillz' ? 'active' : ''}" id="inv-grillz" title="Toggle Grillz">
                <canvas id="inv-c-grillz" class="pixel-canvas"></canvas>
                <span>GRILLZ</span>
              </button>
            </div>

            <div class="jta-select-bar">
              <button class="jta-arrow-btn" id="preset-prev" title="Previous Fit">&laquo;</button>
              <button class="jta-pill-btn" id="preset-random">SELECT</button>
              <button class="jta-arrow-btn" id="preset-next" title="Next Fit">&raquo;</button>
            </div>
          </div>
        </aside>

        <!-- RIGHT MAIN PANEL (OPTIONS / NAME + STREET STAGE + WARDROBE + PLAY) -->
        <main class="jta-right">
          <div class="jta-topbar">
            <button class="jta-pill-btn" id="open-options-btn">OPTIONS</button>
            <div class="jta-name-group">
              <span class="jta-name-label">NAME</span>
              <div class="jta-name-input-wrap">
                <input class="jta-name-input" id="jta-name-input" value="${escapeHtml(p.displayName)}" maxlength="18" />
                <button class="jta-dice-btn" id="jta-dice-btn" title="Randomize Full Streetwear Fit">🎲</button>
              </div>
            </div>
            <button class="jta-pill-btn" id="copy-profile-btn">COPY LINK</button>
          </div>

          <!-- PIXEL STREETWEAR CHARACTER STAGE WITH CALLOUT LEADER LINES (photo-4.jpg!) -->
          <div class="jta-stage">
            <div class="jta-stage-blur"></div>
            <svg class="jta-callout-lines" viewBox="0 0 1000 410" preserveAspectRatio="none">
              <line x1="210" y1="95" x2="455" y2="175" stroke="#111111" stroke-width="2.5" />
              <line x1="210" y1="335" x2="470" y2="365" stroke="#111111" stroke-width="2.5" />
              <line x1="790" y1="75" x2="505" y2="155" stroke="#111111" stroke-width="2.5" />
              <line x1="790" y1="205" x2="545" y2="215" stroke="#111111" stroke-width="2.5" />
              <line x1="790" y1="325" x2="530" y2="280" stroke="#111111" stroke-width="2.5" />
            </svg>

            <button class="jta-callout-box cb-top" data-jump-cat="tops" title="Change Top (60 Brand Fits)">
              <canvas id="cb-c-top" class="pixel-canvas"></canvas>
              <span class="jta-callout-label">${escapeHtml(topItem.name)}</span>
            </button>
            <button class="jta-callout-box cb-shoes" data-jump-cat="shoes" title="Change Sneakers (30 Global Brands)">
              <canvas id="cb-c-shoes" class="pixel-canvas"></canvas>
              <span class="jta-callout-label">${escapeHtml(shoeItem.name)}</span>
            </button>
            <button class="jta-callout-box sm cb-chain" data-jump-cat="gear" title="Change Chain">
              <canvas id="cb-c-chain" class="pixel-canvas"></canvas>
              <span class="jta-callout-label">${escapeHtml(chainItem.name)}</span>
            </button>
            <button class="jta-callout-box sm cb-watch" data-jump-cat="gear" title="Change Watch">
              <canvas id="cb-c-watch" class="pixel-canvas"></canvas>
              <span class="jta-callout-label">${escapeHtml(watchItem.name)}</span>
            </button>
            <button class="jta-callout-box cb-pants" data-jump-cat="pants" title="Change Pants (30 Street Fits)">
              <canvas id="cb-c-pants" class="pixel-canvas"></canvas>
              <span class="jta-callout-label">${escapeHtml(pantItem.name)}</span>
            </button>

            <canvas id="jta-main-char" class="jta-char-canvas pixel-canvas"></canvas>
          </div>

          <!-- WARDROBE CATALOG DRAWER -->
          <div class="jta-wardrobe">
            <div class="jta-cat-tabs">
              ${cats.map((c) => `
                <button class="jta-cat-btn ${state.wardrobeCat === c.id ? 'active' : ''}" data-wcat="${c.id}">${c.label}</button>
              `).join('')}
            </div>

            ${renderWardrobeContent(state.wardrobeCat, cfg, p)}
          </div>

          <!-- BOTTOM BAR (CRT MODE TOGGLES + GREEN PLAY BUTTON) -->
          <div class="jta-bottombar">
            <div class="jta-checks">
              <button class="jta-check-btn" id="mode-amber-btn">
                <span class="jta-square-box ${p.crtAvatarMode === 'amber' ? 'checked' : ''}"></span>
                <span>RETRO CRT</span>
              </button>
              <button class="jta-check-btn" id="mode-color-btn">
                <span class="jta-square-box ${p.crtAvatarMode !== 'amber' ? 'checked' : ''}"></span>
                <span>FULL COLOR</span>
              </button>
            </div>

            <button class="jta-play-btn" id="jta-play-btn">PLAY</button>
          </div>
        </main>
      </div>
    </div>
  `;

  repaintDashboardCanvases();
  bindNav(appRoot);
  bindDashboardEvents();
}

function renderWardrobeContent(cat, cfg, p) {
  if (cat === 'hair') {
    return `
      <div class="jta-sub-toolbar">
        <div class="swatch-strip">
          <span style="font-family:var(--font-pixel);font-size:9px;margin-right:4px">HAIR COLOR:</span>
          ${HAIR_COLORS.map((hc, i) => `
            <button class="swatch-dot ${cfg.hairColor === i ? 'active' : ''}" style="background:${hc.base}" title="${hc.name}" data-av="hairColor" data-val="${i}"></button>
          `).join('')}
        </div>
      </div>
      <div class="jta-items-scroll">
        ${HAIRSTYLES.map((h) => `
          <button class="jta-item-card ${cfg.hair === h.id ? 'active' : ''}" data-av="hair" data-val="${h.id}">
            <span>#${h.id + 1} ${escapeHtml(h.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'face') {
    return `
      <div class="jta-sub-toolbar">
        <div class="swatch-strip">
          <span style="font-family:var(--font-pixel);font-size:9px;margin-right:4px">SKIN TONE:</span>
          ${SKIN_TONES.map((s, i) => `
            <button class="swatch-dot ${cfg.skin === i ? 'active' : ''}" style="background:${s.base}" title="${s.name}" data-av="skin" data-val="${i}"></button>
          `).join('')}
        </div>
      </div>
      <div class="jta-items-scroll">
        ${FACE_STYLES.map((f) => `
          <button class="jta-item-card ${cfg.face === f.id ? 'active' : ''}" data-av="face" data-val="${f.id}">
            <span>#${f.id + 1} ${escapeHtml(f.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'eyes') {
    return `
      <div class="jta-sub-toolbar">
        <div class="swatch-strip">
          <span style="font-family:var(--font-pixel);font-size:9px;margin-right:4px">EYE COLOR:</span>
          ${EYE_COLORS.map((ec, i) => `
            <button class="swatch-dot ${cfg.eyeColor === i ? 'active' : ''}" style="background:${ec}" data-av="eyeColor" data-val="${i}"></button>
          `).join('')}
        </div>
      </div>
      <div class="jta-items-scroll">
        ${EYE_STYLES.map((e) => `
          <button class="jta-item-card ${cfg.eyes === e.id ? 'active' : ''}" data-av="eyes" data-val="${e.id}">
            <span>#${e.id + 1} ${escapeHtml(e.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'tops') {
    const filtered = TOPS.filter((t) => {
      if (state.genderFilter === 'boys') return t.gender === 'Boys' || t.gender === 'Unisex';
      if (state.genderFilter === 'girls') return t.gender === 'Girls' || t.gender === 'Unisex';
      return true;
    });
    return `
      <div class="jta-sub-toolbar">
        <div style="display:flex;gap:6px">
          ${['all', 'boys', 'girls'].map((g) => `
            <button class="jta-cat-btn ${state.genderFilter === g ? 'active' : ''}" data-gfilter="${g}">${g.toUpperCase()}</button>
          `).join('')}
        </div>
        <span style="font-family:var(--font-pixel);font-size:9.5px">${filtered.length} GLOBAL STREETWEAR TOPS</span>
      </div>
      <div class="jta-items-scroll">
        ${filtered.map((t) => `
          <button class="jta-item-card ${cfg.top === t.id ? 'active' : ''}" data-av="top" data-val="${t.id}">
            <span class="jta-color-chip" style="background:${t.primary}"></span>
            <span>${escapeHtml(t.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'pants') {
    return `
      <div class="jta-items-scroll">
        ${PANTS.map((pt) => `
          <button class="jta-item-card ${cfg.pants === pt.id ? 'active' : ''}" data-av="pants" data-val="${pt.id}">
            <span class="jta-color-chip" style="background:${pt.primary}"></span>
            <span>${escapeHtml(pt.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'shoes') {
    return `
      <div class="jta-items-scroll">
        ${SHOES.map((sh) => `
          <button class="jta-item-card ${cfg.shoes === sh.id ? 'active' : ''}" data-av="shoes" data-val="${sh.id}">
            <span class="jta-color-chip" style="background:${sh.primary}"></span>
            <span>${escapeHtml(sh.name)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (cat === 'gear') {
    return `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
        <div>
          <div style="font-family:var(--font-pixel);font-size:9.5px;margin-bottom:6px">CHAINS</div>
          ${CHAINS.map((c) => `
            <button class="jta-item-card ${cfg.chain === c.id ? 'active' : ''}" style="width:100%;margin-bottom:5px" data-av="chain" data-val="${c.id}">
              <span>${escapeHtml(c.name)}</span>
            </button>
          `).join('')}
        </div>
        <div>
          <div style="font-family:var(--font-pixel);font-size:9.5px;margin-bottom:6px">EYEWEAR</div>
          ${EYEWEAR.map((e) => `
            <button class="jta-item-card ${cfg.eyewear === e.id ? 'active' : ''}" style="width:100%;margin-bottom:5px" data-av="eyewear" data-val="${e.id}">
              <span>${escapeHtml(e.name)}</span>
            </button>
          `).join('')}
        </div>
        <div>
          <div style="font-family:var(--font-pixel);font-size:9.5px;margin-bottom:6px">WATCHES</div>
          ${WATCHES.map((w) => `
            <button class="jta-item-card ${cfg.watch === w.id ? 'active' : ''}" style="width:100%;margin-bottom:5px" data-av="watch" data-val="${w.id}">
              <span>${escapeHtml(w.name)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  // MUSIC CD UPLOAD TAB
  return `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:center">
      <div>
        <div style="font-family:var(--font-pixel);font-size:10px;margin-bottom:8px">UPLOAD YOUR SONG TO THE SPINNING CD</div>
        <label class="jta-cat-btn active" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;margin-bottom:10px">
          ↑ UPLOAD MP3 / WAV FILE
          <input type="file" accept="audio/*" id="dash-cd-upload" style="display:none" />
        </label>
        <div style="font-size:12px;color:#444;margin-bottom:8px">
          Current CD Track: <strong>${escapeHtml(p.customTrackTitle || (BUILTIN_TRACKS.find((t) => t.id === p.trackId)?.title || '01. Midnight Rooftop'))}</strong>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${BUILTIN_TRACKS.map((t) => `
            <button class="jta-item-card ${p.trackId === t.id && !p.customAudioUrl ? 'active' : ''}" data-dash-track="${t.id}">
              <span>▶ ${escapeHtml(t.title)}</span>
            </button>
          `).join('')}
        </div>
      </div>
      <div>
        <div style="font-family:var(--font-pixel);font-size:10px;margin-bottom:8px">CRT TV SCREEN GLOW COLOR</div>
        <div class="swatch-strip">
          ${CRT_COLORS.map((c) => `
            <button class="swatch-dot ${p.crtTheme === c.id ? 'active' : ''}" style="background:${c.hex};width:32px;height:32px" title="${c.name}" data-dash-crt="${c.id}"></button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function repaintDashboardCanvases() {
  const cfg = state.profile.avatarConfig;
  const mainC = document.getElementById('jta-main-char');
  if (mainC) renderCharacterFull(mainC, cfg);

  const polC = document.getElementById('jta-polaroid-canvas');
  if (polC) renderCharacterPortrait(polC, cfg, { mode: 'color' });

  const items = [
    ['cb-c-top', 'top'],
    ['cb-c-shoes', 'shoes'],
    ['cb-c-chain', 'chain'],
    ['cb-c-watch', 'watch'],
    ['cb-c-pants', 'pants'],
    ['inv-c-airpods', 'airpods'],
    ['inv-c-shades', 'shades'],
    ['inv-c-bandana', 'bandana'],
    ['inv-c-grillz', 'grillz'],
  ];
  items.forEach(([id, type]) => {
    const el = document.getElementById(id);
    if (el) renderItemPreview(el, type, cfg);
  });
}

function randomizeFit() {
  const rand = (n) => Math.floor(Math.random() * n);
  updateAvatar({
    skin: rand(SKIN_TONES.length),
    hair: rand(HAIRSTYLES.length),
    hairColor: rand(HAIR_COLORS.length),
    face: rand(FACE_STYLES.length),
    eyes: rand(EYE_STYLES.length),
    top: rand(TOPS.length),
    pants: rand(PANTS.length),
    shoes: rand(SHOES.length),
    chain: rand(CHAINS.length),
    eyewear: Math.random() > 0.65 ? rand(EYEWEAR.length) : 0,
    watch: rand(WATCHES.length),
  });
  toast('Randomized Streetwear Fit!');
}

function bindDashboardEvents() {
  appRoot.querySelector('#open-options-btn')?.addEventListener('click', openOptionsModal);
  appRoot.querySelector('#jta-dice-btn')?.addEventListener('click', randomizeFit);
  appRoot.querySelector('#preset-random')?.addEventListener('click', randomizeFit);

  appRoot.querySelector('#preset-prev')?.addEventListener('click', () => {
    const next = (state.profile.avatarConfig.top + TOPS.length - 1) % TOPS.length;
    updateAvatar({ top: next });
  });
  appRoot.querySelector('#preset-next')?.addEventListener('click', () => {
    const next = (state.profile.avatarConfig.top + 1) % TOPS.length;
    updateAvatar({ top: next });
  });

  appRoot.querySelector('#jta-name-input')?.addEventListener('input', (e) => {
    const name = e.target.value;
    const slug = name.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') || 'morish';
    updateProfile({ displayName: name, username: slug });
  });

  appRoot.querySelector('#copy-profile-btn')?.addEventListener('click', () => {
    const url = `${window.location.href.split('#')[0]}#/@${state.profile.username}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    toast(`Copied huh.lol/@${state.profile.username}`);
  });

  // Inventory quick toggles
  appRoot.querySelector('#inv-airpods')?.addEventListener('click', () => {
    updateAvatar({ hair: state.profile.avatarConfig.hair === 40 ? 0 : 40 });
  });
  appRoot.querySelector('#inv-shades')?.addEventListener('click', () => {
    updateAvatar({ eyewear: (state.profile.avatarConfig.eyewear + 1) % EYEWEAR.length });
  });
  appRoot.querySelector('#inv-bandana')?.addEventListener('click', () => {
    updateAvatar({ hair: state.profile.avatarConfig.hair === 29 ? 1 : 29 });
  });
  appRoot.querySelector('#inv-grillz')?.addEventListener('click', () => {
    updateAvatar({ face: state.profile.avatarConfig.face === 4 ? 1 : 4 });
  });

  // Callout boxes jump to matching wardrobe tab
  appRoot.querySelectorAll('[data-jump-cat]').forEach((b) => {
    b.addEventListener('click', () => {
      state.wardrobeCat = b.dataset.jumpCat;
      renderDashboard();
    });
  });

  // Wardrobe category tabs
  appRoot.querySelectorAll('[data-wcat]').forEach((b) => {
    b.addEventListener('click', () => {
      state.wardrobeCat = b.dataset.wcat;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-gfilter]').forEach((b) => {
    b.addEventListener('click', () => {
      state.genderFilter = b.dataset.gfilter;
      renderDashboard();
    });
  });

  // Avatar item selection
  appRoot.querySelectorAll('[data-av]').forEach((b) => {
    b.addEventListener('click', () => {
      updateAvatar({ [b.dataset.av]: Number(b.dataset.val) });
    });
  });

  // Music CD upload in dashboard
  appRoot.querySelector('#dash-cd-upload')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objUrl = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    updateProfile({ customAudioUrl: objUrl, customTrackTitle: cleanName }, { rerender: true });
    synth.setTrack(state.profile.trackId, objUrl);
    synth.play();
    toast(`Loaded "${cleanName}" onto CD!`);
  });

  appRoot.querySelectorAll('[data-dash-track]').forEach((b) => {
    b.addEventListener('click', () => {
      updateProfile({ trackId: b.dataset.dashTrack, customAudioUrl: '', customTrackTitle: '' }, { rerender: true });
      synth.setTrack(b.dataset.dashTrack, '');
      synth.play();
    });
  });

  appRoot.querySelectorAll('[data-dash-crt]').forEach((b) => {
    b.addEventListener('click', () => {
      updateProfile({ crtTheme: b.dataset.dashCrt }, { rerender: true });
      toast('CRT screen color updated!');
    });
  });

  // Bottom bar CRT mode checkboxes & PLAY
  appRoot.querySelector('#mode-amber-btn')?.addEventListener('click', () => {
    updateProfile({ crtAvatarMode: 'amber' }, { rerender: true });
  });
  appRoot.querySelector('#mode-color-btn')?.addEventListener('click', () => {
    updateProfile({ crtAvatarMode: 'color' }, { rerender: true });
  });
  appRoot.querySelector('#jta-play-btn')?.addEventListener('click', () => {
    navigate(`/@${state.profile.username}`);
  });
}

// ============================================================================
// VIEW 3: LOCKED NO-SCROLL CRT TV + WAYHARD PROFILE
// ============================================================================
function renderPublicProfile(username) {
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
  if (path === '/dashboard') renderDashboard();
  else if (path.startsWith('/@')) renderPublicProfile(path.slice(2));
  else renderLanding();
}

render();
