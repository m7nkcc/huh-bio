// HUH — Vibrant Pixel Landing (3D Pixel Logo + 2 Buttons + Fanned Cards) & Clean 4-Tab Dashboard
import { icon } from './icons.js';
import {
  AVATAR_CATALOG,
  BG_CATALOG,
  ACCENT_COLORS,
  BADGE_CATALOG,
  SOCIAL_PLATFORMS,
  SHOWCASE_PROFILES,
  loadUserProfile,
  saveUserProfile,
  loadAuthState,
  saveAuthState,
} from './data.js';
import { BUILTIN_TRACKS, synth } from './synth.js';
import { buildProfileMarkup, hydrateProfileView, cleanupProfileEffects } from './profile-view.js';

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
  dashTab: 'profile',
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

function updateProfile(patch, { rerenderPanel = false } = {}) {
  state.profile = { ...state.profile, ...patch };
  saveUserProfile(state.profile);
  if (rerenderPanel) render();
  else refreshPreview();
}

// ============================================================================
// 3D EXTRUDED PIXEL "HUH" LOGO SVG (WorkOS Launch Week Style)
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

  <!-- Outer dark pixel shadow/outline (extruded +8, +10) -->
  <g fill="#190c33" transform="translate(8, 10)">
    <!-- H -->
    <rect x="6" y="4" width="26" height="76"/>
    <rect x="52" y="4" width="26" height="76"/>
    <rect x="26" y="32" width="32" height="22"/>
    <!-- U -->
    <rect x="92" y="4" width="26" height="66"/>
    <rect x="138" y="4" width="26" height="66"/>
    <rect x="100" y="58" width="56" height="22"/>
    <!-- H -->
    <rect x="178" y="4" width="26" height="76"/>
    <rect x="224" y="4" width="26" height="76"/>
    <rect x="198" y="32" width="32" height="22"/>
  </g>

  <!-- 3D Extrusion Dithered Purple Layer (+5, +6) -->
  <g fill="url(#dither-side)" stroke="#190c33" stroke-width="4" transform="translate(4, 6)">
    <!-- H -->
    <path d="M10 8h20v26h24V8h20v68H54V50H30v26H10z"/>
    <!-- U -->
    <path d="M96 8h20v48h24V8h20v56h-8v12h-48V64h-8z"/>
    <!-- H -->
    <path d="M182 8h20v26h24V8h20v68h-20V50h-24v26h-20z"/>
  </g>

  <!-- Front Face Bright Lavender/White Pixel Letters -->
  <g fill="url(#face-grad)" stroke="#190c33" stroke-width="4">
    <!-- H -->
    <path d="M10 8h20v26h24V8h20v68H54V50H30v26H10z"/>
    <!-- U -->
    <path d="M96 8h20v48h24V8h20v56h-8v12h-48V64h-8z"/>
    <!-- H -->
    <path d="M182 8h20v26h24V8h20v68h-20V50h-24v26h-20z"/>
  </g>

  <!-- Crisp Top Specular Pixel Highlights -->
  <g fill="#ffffff" opacity="0.9">
    <rect x="14" y="12" width="12" height="4"/>
    <rect x="58" y="12" width="12" height="4"/>
    <rect x="100" y="12" width="12" height="4"/>
    <rect x="144" y="12" width="12" height="4"/>
    <rect x="186" y="12" width="12" height="4"/>
    <rect x="230" y="12" width="12" height="4"/>
  </g>
</svg>
`;

// ============================================================================
// MOCK AUTH MODAL (Discord, Google, Email)
// ============================================================================
function openAuthModal(mode = 'signup') {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="auth-bg">
      <div class="modal-card">
        <div class="modal-top">
          <h2>${mode === 'login' ? 'LOG IN TO HUH' : 'CLAIM YOUR HUH'}</h2>
          <button class="nav-pill-btn" id="close-auth">×</button>
        </div>

        <div style="margin-bottom:14px">
          <label class="form-label"><span>Username</span><span>huh.lol/@</span></label>
          <input class="ui-input" id="auth-user" value="${escapeHtml(state.profile.username)}" placeholder="yourname" />
        </div>

        <button class="oauth-btn" data-oauth="discord">${icon('discord')} Continue with Discord</button>
        <button class="oauth-btn" data-oauth="google">${icon('google')} Continue with Google</button>

        <form id="auth-email-form" style="margin-top:12px;display:flex;gap:8px">
          <input class="ui-input" type="email" id="auth-email" placeholder="Email address..." required />
          <button type="submit" class="pix-btn pix-btn-purple pix-btn-sm">GO</button>
        </form>

        <p style="font-size:11px;color:var(--text-muted);margin-top:12px;text-align:center">
          Demo Mode — Real Discord & Google OAuth will be connected next.
        </p>
      </div>
    </div>
  `;

  const close = () => { modalRoot.innerHTML = ''; };
  modalRoot.querySelector('#close-auth').addEventListener('click', close);
  modalRoot.querySelector('#auth-bg').addEventListener('click', (e) => {
    if (e.target.id === 'auth-bg') close();
  });

  const finish = (provider) => {
    const raw = modalRoot.querySelector('#auth-user').value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    const handle = raw || state.profile.username || 'm7nk';
    state.auth = { loggedIn: true, provider };
    saveAuthState(state.auth);

    const connections = structuredClone(state.profile.connections);
    if (provider === 'discord') {
      connections.discord.connected = true;
    } else if (provider === 'google') {
      connections.google.connected = true;
      connections.google.email = `${handle}@gmail.com`;
    } else if (provider === 'email') {
      connections.email.connected = true;
      connections.email.address = modalRoot.querySelector('#auth-email').value.trim();
    }

    state.profile = { ...state.profile, username: handle, displayName: handle, connections };
    saveUserProfile(state.profile);
    close();
    toast(`Welcome @${handle}!`);
    navigate('/dashboard');
  };

  modalRoot.querySelectorAll('[data-oauth]').forEach((b) =>
    b.addEventListener('click', () => finish(b.dataset.oauth))
  );
  modalRoot.querySelector('#auth-email-form').addEventListener('submit', (e) => {
    e.preventDefault();
    finish('email');
  });
}

// ============================================================================
// VIEW 1: SIMPLE VIBRANT PIXEL LANDING PAGE
// ============================================================================
function renderLanding() {
  cleanupProfileEffects();
  const showcase = [SHOWCASE_PROFILES.mira, SHOWCASE_PROFILES.m7nk, SHOWCASE_PROFILES.zero];

  appRoot.innerHTML = `
    <div class="landing-hero-page">
      <div class="landing-sky-bg"></div>
      <div class="landing-sky-vignette"></div>

      <header class="top-nav">
        <a href="#/" class="nav-brand" data-nav="/">
          <span class="nav-brand-dot">H</span>
          <span>HUH</span>
        </a>
        <div class="nav-right">
          <button class="nav-pill-btn" data-nav="/dashboard">Editor</button>
          <button class="nav-pill-btn" id="top-login-btn">Log In</button>
        </div>
      </header>

      <main class="hero-center">
        <div class="logo-3d-wrap">${HUH_3D_LOGO_SVG}</div>

        <p class="hero-sub">
          Everything you want, right here. Create your own pixel bio page with music, Discord status, and all your links.
        </p>

        <div class="hero-cta-row">
          <button class="pix-btn pix-btn-purple" id="hero-signup-btn">SIGN UP FREE</button>
          <button class="pix-btn pix-btn-cyan" id="hero-login-btn">LOG IN</button>
        </div>

        <div class="fanned-showcase">
          ${showcase.map((p) => `
            <div class="fan-card" data-nav="/@${escapeHtml(p.username)}">
              ${p.background ? `<div class="fan-card-bg" style="background-image:url('${escapeHtml(p.background)}')"></div>` : ''}
              <div class="fan-card-inner">
                <img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.displayName)}" class="fan-avatar" />
                <div class="fan-name" style="text-shadow:0 0 14px ${escapeHtml(p.accent || '#fff')}">${escapeHtml(p.displayName)}</div>
                <div class="fan-bio">${escapeHtml(p.bio)}</div>
                ${p.connections?.discord?.showWidget ? `
                  <div class="fan-discord-mini">
                    <img src="${escapeHtml(p.avatar)}" alt="dc" />
                    <div style="min-width:0;flex:1">
                      <strong style="display:block;font-size:11px">${escapeHtml(p.connections.discord.handle)}</strong>
                      <span style="opacity:0.65;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(p.connections.discord.activity)}</span>
                    </div>
                  </div>
                ` : ''}
                <div class="fan-socials">
                  ${p.socials.filter((s) => s.enabled).slice(0, 4).map((s) => icon(s.platform)).join('')}
                </div>
              </div>
              <div class="fan-views">${icon('eye')} ${p.views.toLocaleString()}</div>
            </div>
          `).join('')}
        </div>
      </main>

      <footer class="landing-mini-footer">
        HUH © 2026 — Click any profile card above to preview
      </footer>
    </div>
  `;

  appRoot.querySelector('#hero-signup-btn')?.addEventListener('click', () => openAuthModal('signup'));
  appRoot.querySelector('#hero-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  appRoot.querySelector('#top-login-btn')?.addEventListener('click', () => openAuthModal('login'));
  bindNav(appRoot);
}

// ============================================================================
// VIEW 2: CLEAN 4-TAB DASHBOARD CUSTOMIZER
// ============================================================================
function renderDashboard() {
  const p = state.profile;
  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'user' },
    { id: 'design', label: 'Design', icon: 'sliders' },
    { id: 'links', label: 'Links & Discord', icon: 'link' },
    { id: 'music', label: 'Music', icon: 'music' },
  ];

  appRoot.innerHTML = `
    <div class="dash-shell">
      <aside class="dash-sidebar">
        <a href="#/" class="dash-brand" data-nav="/">
          <span class="nav-brand-dot">H</span>
          <span>HUH</span>
        </a>

        ${tabs.map((t) => `
          <button class="dash-tab-btn ${state.dashTab === t.id ? 'active' : ''}" data-tab="${t.id}">
            ${icon(t.icon)}
            <span>${t.label}</span>
          </button>
        `).join('')}

        <div class="dash-side-bottom">
          <button class="pix-btn pix-btn-purple pix-btn-sm" data-nav="/@${escapeHtml(p.username)}" style="width:100%">
            OPEN LIVE ↗
          </button>
          <button class="pix-btn pix-btn-dark pix-btn-sm" id="copy-link-btn" style="width:100%">
            COPY LINK
          </button>
        </div>
      </aside>

      <section class="dash-main">
        <div class="dash-top">
          <div>
            <h1>${tabs.find((t) => t.id === state.dashTab)?.label}</h1>
            <p>huh.lol/@${escapeHtml(p.username)} — Auto-saved</p>
          </div>
          <button class="pix-btn pix-btn-cyan pix-btn-sm" data-nav="/@${escapeHtml(p.username)}">VIEW PROFILE ↗</button>
        </div>

        ${renderTabBody(state.dashTab, p)}
      </section>

      <aside class="dash-preview">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span style="font-family:var(--font-pixel);font-size:11px;color:var(--text-muted)">LIVE PREVIEW</span>
          <span style="font-size:11px;color:#a259ff">@${escapeHtml(p.username)}</span>
        </div>
        <div class="preview-phone-frame" id="dash-preview-box"></div>
      </aside>
    </div>
  `;

  refreshPreview();
  bindNav(appRoot);
  bindDashEvents();
}

function refreshPreview() {
  const box = document.getElementById('dash-preview-box');
  if (!box) return;
  box.innerHTML = buildProfileMarkup(state.profile, { embedded: true, entered: true });
  hydrateProfileView(box, state.profile, { embedded: true });
}

function renderTabBody(tab, p) {
  if (tab === 'profile') {
    return `
      <div class="card-panel">
        <div class="card-panel-head"><span>IDENTITY</span></div>
        <div class="form-grid">
          <div>
            <label class="form-label"><span>Username</span></label>
            <input class="ui-input" data-field="username" value="${escapeHtml(p.username)}" />
          </div>
          <div>
            <label class="form-label"><span>Display Name</span></label>
            <input class="ui-input" data-field="displayName" value="${escapeHtml(p.displayName)}" />
          </div>
          <div class="form-full">
            <label class="form-label"><span>Bio</span></label>
            <input class="ui-input" data-field="bio" value="${escapeHtml(p.bio)}" placeholder="Short bio..." />
          </div>
        </div>
      </div>

      <div class="card-panel">
        <div class="card-panel-head">
          <span>AVATAR</span>
          <label class="pix-btn pix-btn-dark pix-btn-sm" style="cursor:pointer">
            UPLOAD
            <input type="file" accept="image/*" id="upload-avatar" style="display:none" />
          </label>
        </div>
        <div class="picker-grid" style="margin-bottom:14px">
          ${AVATAR_CATALOG.map((a) => `
            <button class="pick-tile ${p.avatar === a.src ? 'active' : ''}" data-pick-avatar="${a.src}">
              <img src="${a.src}" alt="${a.label}" class="pixelated" />
              <span>${a.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="chip-row">
          <button class="ui-chip ${p.avatarShape === 'circle' ? 'active' : ''}" data-set="avatarShape" data-val="circle">Circle Avatar</button>
          <button class="ui-chip ${p.avatarShape === 'square' ? 'active' : ''}" data-set="avatarShape" data-val="square">Rounded Pixel</button>
        </div>
      </div>

      <div class="card-panel">
        <div class="card-panel-head"><span>BADGES</span></div>
        <div class="chip-row">
          ${BADGE_CATALOG.map((b) => `
            <button class="ui-chip ${p.badges.includes(b.id) ? 'active' : ''}" data-toggle-badge="${b.id}">
              ${icon(b.icon)} ${b.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (tab === 'design') {
    return `
      <div class="card-panel">
        <div class="card-panel-head">
          <span>PIXEL BACKGROUND</span>
          <label class="pix-btn pix-btn-dark pix-btn-sm" style="cursor:pointer">
            UPLOAD BG
            <input type="file" accept="image/*" id="upload-bg" style="display:none" />
          </label>
        </div>
        <div class="picker-grid wide" style="margin-bottom:16px">
          ${BG_CATALOG.map((bg) => `
            <button class="pick-tile wide ${p.background === bg.src ? 'active' : ''}" data-pick-bg="${bg.src}">
              ${bg.src ? `<img src="${bg.src}" alt="${bg.label}" class="pixelated" />` : `<div style="aspect-ratio:16/9;background:#050508;display:grid;place-items:center;font-size:11px;color:#666">Pure Black</div>`}
              <span>${bg.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="form-grid">
          <div>
            <label class="form-label"><span>Background Blur</span><span id="val-bgBlur">${p.bgBlur}px</span></label>
            <input type="range" class="ui-range" min="0" max="14" value="${p.bgBlur}" data-range="bgBlur" />
          </div>
          <div>
            <label class="form-label"><span>Background Dim</span><span id="val-bgDim">${p.bgDim}%</span></label>
            <input type="range" class="ui-range" min="0" max="85" value="${p.bgDim}" data-range="bgDim" />
          </div>
          <div class="form-full">
            <label class="form-label"><span>Glass Card Opacity (0% = Clean Floating guns.lol)</span><span id="val-cardOpacity">${p.cardOpacity}%</span></label>
            <input type="range" class="ui-range" min="0" max="85" value="${p.cardOpacity}" data-range="cardOpacity" />
          </div>
        </div>
      </div>

      <div class="card-panel">
        <div class="card-panel-head"><span>GLOW COLOR & EFFECTS</span></div>
        <label class="form-label"><span>Accent Glow</span></label>
        <div class="color-row" style="margin-bottom:16px">
          ${ACCENT_COLORS.map((c) => `
            <button class="color-swatch ${p.accent === c.value ? 'active' : ''}" style="background:${c.value}" title="${c.label}" data-set="accent" data-val="${c.value}"></button>
          `).join('')}
        </div>

        <label class="form-label"><span>Particles</span></label>
        <div class="chip-row" style="margin-bottom:14px">
          ${['none', 'stars', 'snow', 'rain'].map((fx) => `
            <button class="ui-chip ${p.effect === fx ? 'active' : ''}" data-set="effect" data-val="${fx}">${fx}</button>
          `).join('')}
        </div>

        <div class="toggle-line">
          <div><strong style="font-size:13px">Click-to-Enter Splash</strong></div>
          <button class="ui-switch ${p.enterScreen ? 'on' : ''}" data-toggle="enterScreen"></button>
        </div>
        ${p.enterScreen ? `
          <div style="margin-top:10px">
            <input class="ui-input" data-field="enterText" value="${escapeHtml(p.enterText)}" placeholder="click to enter..." />
          </div>
        ` : ''}
      </div>
    `;
  }

  if (tab === 'links') {
    const dc = p.connections.discord;
    return `
      <div class="card-panel">
        <div class="card-panel-head"><span>DISCORD PRESENCE CARD</span></div>
        <div class="toggle-line" style="margin-bottom:12px">
          <div><strong style="font-size:13px">Show Discord Card on Profile</strong></div>
          <button class="ui-switch ${dc.showWidget ? 'on' : ''}" id="toggle-dc-widget"></button>
        </div>
        <div class="form-grid">
          <div>
            <label class="form-label"><span>Discord Name</span></label>
            <input class="ui-input" id="dc-handle" value="${escapeHtml(dc.handle)}" />
          </div>
          <div>
            <label class="form-label"><span>Badge Tag</span></label>
            <input class="ui-input" id="dc-tag" value="${escapeHtml(dc.tag || '')}" placeholder="🦋 Vibe" />
          </div>
          <div>
            <label class="form-label"><span>Status Text</span></label>
            <input class="ui-input" id="dc-activity" value="${escapeHtml(dc.activity)}" />
          </div>
          <div>
            <label class="form-label"><span>Presence Dot</span></label>
            <select class="ui-select" id="dc-status">
              <option value="online" ${dc.status === 'online' ? 'selected' : ''}>Online (Green)</option>
              <option value="idle" ${dc.status === 'idle' ? 'selected' : ''}>Idle (Yellow)</option>
              <option value="dnd" ${dc.status === 'dnd' ? 'selected' : ''}>Do Not Disturb (Red)</option>
              <option value="offline" ${dc.status === 'offline' ? 'selected' : ''}>Offline (Gray)</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card-panel">
        <div class="card-panel-head"><span>GLOWING SOCIAL ICONS</span></div>
        <div class="form-grid">
          ${SOCIAL_PLATFORMS.map((sp) => {
            const found = p.socials.find((s) => s.platform === sp.id) || { platform: sp.id, url: '', enabled: false };
            return `
              <div style="background:#0a0a12;border:1px solid rgba(255,255,255,0.09);border-radius:12px;padding:10px">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                  <span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600">${icon(sp.icon)} ${sp.label}</span>
                  <button class="ui-switch ${found.enabled ? 'on' : ''}" data-social-toggle="${sp.id}"></button>
                </div>
                <input class="ui-input" style="padding:7px 9px;font-size:12px" placeholder="${sp.placeholder}" value="${escapeHtml(found.url)}" data-social-url="${sp.id}" />
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card-panel">
        <div class="card-panel-head"><span>EXTRA LINK BUTTONS</span></div>
        ${p.links.map((lnk) => `
          <div class="item-row">
            ${icon(lnk.icon || 'link')}
            <div class="item-row-info"><strong>${escapeHtml(lnk.title)}</strong><small>${escapeHtml(lnk.url)}</small></div>
            <button class="nav-pill-btn" data-del-link="${lnk.id}">×</button>
          </div>
        `).join('')}
        <form id="add-link-form" class="form-grid" style="margin-top:10px">
          <input class="ui-input" id="nl-title" placeholder="Link Title" required />
          <input class="ui-input" id="nl-url" placeholder="https://..." required />
          <button type="submit" class="pix-btn pix-btn-purple pix-btn-sm form-full">+ ADD LINK</button>
        </form>
      </div>
    `;
  }

  if (tab === 'music') {
    return `
      <div class="card-panel">
        <div class="card-panel-head"><span>PROFILE AUDIO</span></div>
        ${BUILTIN_TRACKS.map((t) => `
          <div class="item-row" style="border-color:${p.trackId === t.id && !p.customAudioUrl ? '#a259ff' : 'rgba(255,255,255,0.1)'}">
            <button class="pix-btn pix-btn-purple pix-btn-sm" data-pick-track="${t.id}">
              ${p.trackId === t.id && synth.isPlaying ? icon('pause') : icon('play')}
            </button>
            <div class="item-row-info">
              <strong>${escapeHtml(t.title)}</strong>
              <small>${escapeHtml(t.artist)}</small>
            </div>
          </div>
        `).join('')}
        <div style="margin-top:14px">
          <label class="form-label"><span>Custom MP3 URL (optional)</span></label>
          <input class="ui-input" data-field="customAudioUrl" value="${escapeHtml(p.customAudioUrl || '')}" placeholder="https://.../song.mp3" />
        </div>
        <div style="margin-top:14px">
          <label class="form-label"><span>Volume</span><span id="val-audioVolume">${p.audioVolume}%</span></label>
          <input type="range" class="ui-range" min="0" max="100" value="${p.audioVolume}" data-range="audioVolume" />
        </div>
        <div class="toggle-line" style="margin-top:8px">
          <div><strong style="font-size:13px">Autoplay on Click-to-Enter</strong></div>
          <button class="ui-switch ${p.autoplayAudio ? 'on' : ''}" data-toggle="autoplayAudio"></button>
        </div>
      </div>
    `;
  }

  return '';
}

function bindDashEvents() {
  appRoot.querySelectorAll('[data-tab]').forEach((b) =>
    b.addEventListener('click', () => { state.dashTab = b.dataset.tab; renderDashboard(); })
  );

  appRoot.querySelector('#copy-link-btn')?.addEventListener('click', () => {
    const url = `${window.location.href.split('#')[0]}#/@${state.profile.username}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    toast(`Copied huh.lol/@${state.profile.username}`);
  });

  appRoot.querySelectorAll('[data-field]').forEach((inp) =>
    inp.addEventListener('input', () => {
      let v = inp.value;
      if (inp.dataset.field === 'username') v = v.toLowerCase().replace(/[^a-z0-9._-]/g, '');
      updateProfile({ [inp.dataset.field]: v });
    })
  );

  appRoot.querySelectorAll('[data-range]').forEach((inp) =>
    inp.addEventListener('input', () => {
      const k = inp.dataset.range;
      const v = Number(inp.value);
      const lbl = document.getElementById(`val-${k}`);
      if (lbl) lbl.textContent = k === 'bgBlur' ? `${v}px` : `${v}%`;
      if (k === 'audioVolume') synth.setVolume(v / 100);
      updateProfile({ [k]: v });
    })
  );

  appRoot.querySelectorAll('[data-set]').forEach((b) =>
    b.addEventListener('click', () => updateProfile({ [b.dataset.set]: b.dataset.val }, { rerenderPanel: true }))
  );

  appRoot.querySelectorAll('[data-toggle]').forEach((b) =>
    b.addEventListener('click', () => updateProfile({ [b.dataset.toggle]: !state.profile[b.dataset.toggle] }, { rerenderPanel: true }))
  );

  appRoot.querySelectorAll('[data-pick-avatar]').forEach((b) =>
    b.addEventListener('click', () => updateProfile({ avatar: b.dataset.pickAvatar }, { rerenderPanel: true }))
  );
  appRoot.querySelectorAll('[data-pick-bg]').forEach((b) =>
    b.addEventListener('click', () => updateProfile({ background: b.dataset.pickBg }, { rerenderPanel: true }))
  );

  appRoot.querySelector('#upload-avatar')?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => updateProfile({ avatar: r.result }, { rerenderPanel: true });
    r.readAsDataURL(f);
  });
  appRoot.querySelector('#upload-bg')?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => updateProfile({ background: r.result }, { rerenderPanel: true });
    r.readAsDataURL(f);
  });

  appRoot.querySelectorAll('[data-toggle-badge]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.toggleBadge;
      const badges = state.profile.badges.includes(id)
        ? state.profile.badges.filter((x) => x !== id)
        : [...state.profile.badges, id];
      updateProfile({ badges }, { rerenderPanel: true });
    })
  );

  // Discord widget controls
  appRoot.querySelector('#toggle-dc-widget')?.addEventListener('click', () => {
    const connections = structuredClone(state.profile.connections);
    connections.discord.showWidget = !connections.discord.showWidget;
    updateProfile({ connections }, { rerenderPanel: true });
  });
  ['handle', 'tag', 'activity', 'status'].forEach((field) => {
    const el = appRoot.querySelector(`#dc-${field}`);
    el?.addEventListener(field === 'status' ? 'change' : 'input', () => {
      const connections = structuredClone(state.profile.connections);
      connections.discord[field] = el.value;
      updateProfile({ connections });
    });
  });

  // Socials
  appRoot.querySelectorAll('[data-social-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.socialToggle;
      const socials = structuredClone(state.profile.socials);
      const f = socials.find((s) => s.platform === id);
      if (f) f.enabled = !f.enabled;
      else socials.push({ platform: id, url: `https://${id}.com`, enabled: true });
      updateProfile({ socials }, { rerenderPanel: true });
    })
  );
  appRoot.querySelectorAll('[data-social-url]').forEach((inp) =>
    inp.addEventListener('input', () => {
      const id = inp.dataset.socialUrl;
      const socials = structuredClone(state.profile.socials);
      const f = socials.find((s) => s.platform === id);
      if (f) f.url = inp.value;
      else socials.push({ platform: id, url: inp.value, enabled: true });
      updateProfile({ socials });
    })
  );

  // Links
  appRoot.querySelector('#add-link-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = appRoot.querySelector('#nl-title').value.trim();
    let url = appRoot.querySelector('#nl-url').value.trim();
    if (!title || !url) return;
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    const links = [...state.profile.links, { id: `l_${Date.now()}`, title, subtitle: '', url, icon: 'link', enabled: true }];
    updateProfile({ links }, { rerenderPanel: true });
    toast('Link added!');
  });
  appRoot.querySelectorAll('[data-del-link]').forEach((b) =>
    b.addEventListener('click', () => {
      const links = state.profile.links.filter((l) => l.id !== b.dataset.delLink);
      updateProfile({ links }, { rerenderPanel: true });
    })
  );

  // Music tracks
  appRoot.querySelectorAll('[data-pick-track]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.pickTrack;
      const same = state.profile.trackId === id && !state.profile.customAudioUrl;
      updateProfile({ trackId: id, customAudioUrl: '' }, { rerenderPanel: true });
      synth.setVolume((state.profile.audioVolume ?? 35) / 100);
      if (same && synth.isPlaying) synth.stop();
      else { synth.setTrack(id, ''); synth.play(); }
      renderDashboard();
    })
  );
}

// ============================================================================
// VIEW 3: LIVE PUBLIC PROFILE
// ============================================================================
function renderPublicProfile(username) {
  const clean = username.toLowerCase();
  const isOwn = clean === state.profile.username.toLowerCase();
  const profile = isOwn ? state.profile : (SHOWCASE_PROFILES[clean] || state.profile);

  if (isOwn) {
    state.profile.views = (state.profile.views || 0) + 1;
    saveUserProfile(state.profile);
  }

  appRoot.innerHTML = buildProfileMarkup(profile, { embedded: false, entered: false });
  hydrateProfileView(appRoot, profile, { embedded: false });
  bindNav(appRoot);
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
