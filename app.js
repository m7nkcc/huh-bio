// HUH — Main SPA Controller (Landing, Mock Auth, 7-Tab Customizer Dashboard, Live Profile)
import { icon } from './icons.js';
import {
  AVATAR_CATALOG,
  BG_CATALOG,
  BADGE_CATALOG,
  SOCIAL_PLATFORMS,
  FONTS,
  TEMPLATES,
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
  dashTab: 'overview',
  previewDevice: 'desktop',
  uiTheme: 'obsidian',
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
  setTimeout(() => el.remove(), 2600);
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
  if (rerenderPanel) {
    render();
  } else {
    refreshPreviewPane();
  }
}

function toggleGlobalUiTheme() {
  state.uiTheme = state.uiTheme === 'obsidian' ? 'paper' : 'obsidian';
  document.body.classList.toggle('theme-paper', state.uiTheme === 'paper');
  render();
}

// ============================================================================
// AUTH MODAL (Mock Discord, Google, Email — ready for real OAuth wiring later)
// ============================================================================
function openAuthModal(prefillHandle = '') {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="auth-backdrop">
      <div class="modal-box">
        <div class="modal-head">
          <h2>${icon('sparkle')} CLAIM YOUR HUH</h2>
          <button class="px-btn px-btn-xs" id="close-modal">X</button>
        </div>
        <p style="font-size:12px;color:var(--text-muted);margin-bottom:16px">
          Connect Discord, Google, or Email to customize your monochrome pixel bio page.
          <span style="display:block;margin-top:4px;opacity:0.75">[ Demo Mode — OAuth wiring ready for Phase 2 ]</span>
        </p>

        <div style="margin-bottom:14px">
          <label class="field-label"><span>USERNAME HANDLE</span><span>huh.lol/@</span></label>
          <input class="px-input" id="auth-handle" placeholder="yourname" value="${escapeHtml(prefillHandle || state.profile.username)}" />
        </div>

        <div class="oauth-stack">
          <button class="oauth-btn" data-oauth="discord">${icon('discord')} Continue with Discord</button>
          <button class="oauth-btn" data-oauth="google">${icon('google')} Continue with Google</button>
        </div>

        <div class="divider-or">OR EMAIL</div>

        <form id="email-auth-form" style="display:flex;flex-direction:column;gap:10px">
          <input class="px-input" type="email" id="auth-email" placeholder="you@domain.com" value="${escapeHtml(state.profile.connections.email.address || '')}" required />
          <button type="submit" class="px-btn px-btn-primary" style="width:100%">${icon('mail')} Continue with Email</button>
        </form>
      </div>
    </div>
  `;

  const close = () => { modalRoot.innerHTML = ''; };
  modalRoot.querySelector('#close-modal').addEventListener('click', close);
  modalRoot.querySelector('#auth-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'auth-backdrop') close();
  });

  const completeAuth = (provider) => {
    const rawHandle = modalRoot.querySelector('#auth-handle').value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
    const handle = rawHandle || state.profile.username || 'kael';
    state.auth = { loggedIn: true, provider };
    saveAuthState(state.auth);

    const connections = structuredClone(state.profile.connections);
    if (provider === 'discord') {
      connections.discord.connected = true;
      connections.discord.handle = `${handle}.px`;
    } else if (provider === 'google') {
      connections.google.connected = true;
      connections.google.email = `${handle}@gmail.com`;
    } else if (provider === 'email') {
      const emailVal = modalRoot.querySelector('#auth-email').value.trim();
      connections.email.connected = true;
      connections.email.address = emailVal || `${handle}@huh.lol`;
    }

    state.profile = {
      ...state.profile,
      username: handle,
      displayName: state.profile.displayName === 'KAEL' && handle !== 'kael' ? handle.toUpperCase() : state.profile.displayName,
      connections,
    };
    saveUserProfile(state.profile);
    close();
    toast(`Connected via ${provider.toUpperCase()} as @${handle}`);
    navigate('/dashboard');
  };

  modalRoot.querySelectorAll('[data-oauth]').forEach((btn) => {
    btn.addEventListener('click', () => completeAuth(btn.dataset.oauth));
  });
  modalRoot.querySelector('#email-auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    completeAuth('email');
  });
}

// ============================================================================
// QR SHARE MODAL
// ============================================================================
function openQrModal() {
  const base = window.location.href.split('#')[0];
  const url = `${base}#/@${state.profile.username}`;
  // Deterministic monochrome pixel QR matrix visual
  const cells = [];
  let seed = 42;
  for (let i = 0; i < state.profile.username.length; i++) seed += state.profile.username.charCodeAt(i) * (i + 7);
  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      const corner =
        (r < 5 && c < 5) || (r < 5 && c > 9) || (r > 9 && c < 5);
      const border = corner && (r === 0 || r === 4 || r === 10 || r === 14 || c === 0 || c === 4 || c === 10 || c === 14);
      const center = corner && ((r === 2 && c === 2) || (r === 2 && c === 12) || (r === 12 && c === 2));
      const bit = corner ? (border || center) : ((seed * (r + 3) * (c + 5) + r * 17 + c * 31) % 3 === 0);
      cells.push(`<div style="background:${bit ? '#000' : '#fff'}"></div>`);
    }
  }

  modalRoot.innerHTML = `
    <div class="modal-backdrop" id="qr-backdrop">
      <div class="modal-box" style="text-align:center">
        <div class="modal-head">
          <h2>${icon('qr')} SHARE PROFILE</h2>
          <button class="px-btn px-btn-xs" id="close-qr">X</button>
        </div>
        <div style="width:180px;height:180px;margin:0 auto 16px;padding:10px;background:#fff;border:2px solid var(--border-strong);display:grid;grid-template-columns:repeat(15,1fr)">
          ${cells.join('')}
        </div>
        <div style="font-family:var(--font-pixel);font-size:12px;margin-bottom:14px">huh.lol/@${escapeHtml(state.profile.username)}</div>
        <div style="display:flex;gap:8px;justify-content:center">
          <button class="px-btn px-btn-primary px-btn-sm" id="copy-profile-url">${icon('copy')} Copy Link</button>
          <button class="px-btn px-btn-sm" id="open-live-from-qr">${icon('external')} Open Live</button>
        </div>
      </div>
    </div>
  `;

  const close = () => { modalRoot.innerHTML = ''; };
  modalRoot.querySelector('#close-qr').addEventListener('click', close);
  modalRoot.querySelector('#qr-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'qr-backdrop') close();
  });
  modalRoot.querySelector('#copy-profile-url').addEventListener('click', () => {
    navigator.clipboard?.writeText(url).catch(() => {});
    toast('Copied profile link!');
  });
  modalRoot.querySelector('#open-live-from-qr').addEventListener('click', () => {
    close();
    navigate(`/@${state.profile.username}`);
  });
}

// ============================================================================
// VIEW 1: LANDING PAGE
// ============================================================================
function renderLanding() {
  cleanupProfileEffects();
  appRoot.innerHTML = `
    <div class="landing bg-dots">
      <header class="navbar">
        <div class="navbar-inner">
          <a href="/" class="brand" data-nav="/">
            <span class="brand-mark">H</span>
            <span>HUH</span>
          </a>
          <nav class="nav-links">
            <a href="#features">Features</a>
            <a href="#showcase">Showcase</a>
            <button data-nav="/dashboard">Customizer</button>
          </nav>
          <div class="nav-actions">
            <button class="px-btn px-btn-ghost px-btn-sm" id="theme-toggle" title="Toggle Dark / Paper B&W">
              ${state.uiTheme === 'paper' ? icon('moon') : icon('sun')}
            </button>
            ${state.auth.loggedIn ? `
              <button class="px-btn px-btn-primary px-btn-sm" data-nav="/dashboard">Dashboard</button>
            ` : `
              <button class="px-btn px-btn-ghost px-btn-sm" id="nav-login">Log in</button>
              <button class="px-btn px-btn-primary px-btn-sm" id="nav-signup">Sign up</button>
            `}
          </div>
        </div>
      </header>

      <section class="hero">
        <div>
          <div class="hero-kicker">
            <span class="dot"></span>
            <span>MONOCHROME PIXEL BIO-LINK PLATFORM</span>
          </div>
          <h1>Everything you are,<br/>in one quiet pixel page.</h1>
          <p class="lead">
            Claim your handle on <strong>HUH</strong>. Build a calm black-and-white pixel profile with custom scenes, ambient chiptune music, Discord presence, and all your links in one place.
          </p>

          <form class="claim-bar" id="hero-claim-form">
            <span class="claim-prefix">huh.lol/@</span>
            <input class="claim-input" id="hero-handle-input" placeholder="yourname" autocomplete="off" />
            <button type="submit" class="claim-btn">CLAIM NOW</button>
          </form>

          <div class="hero-sub-actions">
            <button class="px-btn px-btn-sm" data-nav="/dashboard">${icon('sliders')} Open Live Editor</button>
            <button class="px-btn px-btn-ghost px-btn-sm" data-nav="/@${escapeHtml(state.profile.username)}">${icon('eye')} View Demo Profile</button>
          </div>
        </div>

        <div class="hero-showcase-wrap">
          <div class="hero-preview-window">
            <div class="window-bar">
              <div class="window-dots"><span></span><span></span><span></span></div>
              <span>huh.lol/@${escapeHtml(state.profile.username)}</span>
              <button class="px-btn px-btn-xs" data-nav="/@${escapeHtml(state.profile.username)}">OPEN ↗</button>
            </div>
            <div id="hero-mini-profile" style="height:490px;overflow:hidden">
              ${buildProfileMarkup(state.profile, { embedded: true, entered: true })}
            </div>
          </div>
        </div>
      </section>

      <section class="stats-strip">
        <div class="stats-grid">
          <div class="stat-cell"><div class="stat-val">100%</div><div class="stat-label">Monochrome Pixel</div></div>
          <div class="stat-cell"><div class="stat-val">30+</div><div class="stat-label">Customization Controls</div></div>
          <div class="stat-cell"><div class="stat-val">4 TRACKS</div><div class="stat-label">Built-in Synth Audio</div></div>
          <div class="stat-cell"><div class="stat-val">0 ADS</div><div class="stat-label">Clean & Calm Forever</div></div>
        </div>
      </section>

      <section class="section" id="features">
        <div class="section-head">
          <div>
            <h2>Built for deep customization.</h2>
            <p>Everything you love about modern bio pages — stripped down to crisp black & white pixels.</p>
          </div>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">${icon('layers')}</div>
            <h3>Pixel Scenes & Effects</h3>
            <p>Choose calm monochrome pixel art backgrounds, Bayer dithering, CRT scanlines, pixel snow, rain, or twinkling stars.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${icon('music')}</div>
            <h3>Ambient Profile Audio</h3>
            <p>Classic Click-to-Enter splash screen paired with built-in lo-fi & 8-bit synth tracks or your own custom audio URL.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${icon('plug')}</div>
            <h3>Discord, Google & Email</h3>
            <p>Link your accounts seamlessly and display a live monochrome Discord presence widget right on your bio card.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${icon('sliders')}</div>
            <h3>30+ Visual Controls</h3>
            <p>Fine-tune card opacity, blur, pixel/double/dashed borders, stamp avatar frames, custom cursors, and typewriter bios.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${icon('link')}</div>
            <h3>Tactile Link Cards</h3>
            <p>Chunky pixel buttons with crisp 1-bit icons, subtitles, reordering, and live click counters for every link.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">${icon('grid')}</div>
            <h3>One-Click Templates</h3>
            <p>Switch between Midnight Rooftop, Rainy CRT, 1-Bit Paper Light Mode, Quiet Subway, or Pure Void in a single click.</p>
          </div>
        </div>
      </section>

      <section class="section" id="showcase">
        <div class="section-head">
          <div>
            <h2>Live Community Profiles</h2>
            <p>Click any profile to experience the full Click-to-Enter view and soundscape.</p>
          </div>
        </div>
        <div class="showcase-grid">
          ${Object.values(SHOWCASE_PROFILES).map((p) => `
            <div class="showcase-card" data-nav="/@${escapeHtml(p.username)}">
              <div class="showcase-banner" style="background-image:url('${escapeHtml(p.background || './assets/bg-rooftop.jpg')}')"></div>
              <div class="showcase-body">
                <div class="showcase-top">
                  <div class="avatar-frame frame-${escapeHtml(p.avatarFrame)}" style="width:64px;height:64px">
                    <img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.displayName)}" class="pixelated" />
                  </div>
                  <div class="showcase-meta">
                    <h3>${escapeHtml(p.displayName)}</h3>
                    <span>huh.lol/@${escapeHtml(p.username)}</span>
                  </div>
                </div>
                <p style="font-size:12px;color:var(--text-muted)">${escapeHtml(p.bio)}</p>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:4px">
                  <span class="px-tag">${icon('eye')} ${p.views.toLocaleString()}</span>
                  <span class="px-tag px-tag-bright">Visit ↗</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <footer class="footer">
        <strong>HUH</strong> — Monochrome Pixel Bio Platform • Crafted in Black & White
      </footer>
    </div>
  `;

  hydrateProfileView(appRoot.querySelector('#hero-mini-profile'), state.profile, { embedded: true });

  appRoot.querySelector('#theme-toggle')?.addEventListener('click', toggleGlobalUiTheme);
  appRoot.querySelector('#nav-login')?.addEventListener('click', () => openAuthModal());
  appRoot.querySelector('#nav-signup')?.addEventListener('click', () => openAuthModal());
  appRoot.querySelector('#hero-claim-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = appRoot.querySelector('#hero-handle-input').value.trim();
    openAuthModal(val);
  });
  bindNavLinks(appRoot);
}

// ============================================================================
// VIEW 2: FULL 7-TAB CUSTOMIZER DASHBOARD
// ============================================================================
function renderDashboard() {
  const p = state.profile;
  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'grid' },
    { id: 'profile', label: 'Profile', icon: 'user' },
    { id: 'appearance', label: 'Appearance', icon: 'sliders' },
    { id: 'links', label: 'Links', icon: 'link' },
    { id: 'music', label: 'Music', icon: 'music' },
    { id: 'connections', label: 'Connections', icon: 'plug' },
    { id: 'templates', label: 'Templates', icon: 'layers' },
  ];

  appRoot.innerHTML = `
    <div class="dash-shell">
      <aside class="dash-sidebar">
        <div class="dash-brand-row">
          <a href="/" class="brand" data-nav="/">
            <span class="brand-mark">H</span>
            <span>HUH</span>
          </a>
          <button class="px-btn px-btn-xs" id="dash-theme-btn" title="Toggle Editor B&W">
            ${state.uiTheme === 'paper' ? icon('moon') : icon('sun')}
          </button>
        </div>

        ${tabs.map((t) => `
          <button class="dash-nav-btn ${state.dashTab === t.id ? 'active' : ''}" data-tab="${t.id}">
            ${icon(t.icon)}
            <span>${t.label}</span>
          </button>
        `).join('')}

        <div class="dash-sidebar-footer">
          <button class="px-btn px-btn-primary px-btn-sm" data-nav="/@${escapeHtml(p.username)}" style="width:100%">
            ${icon('external')} View Live Page
          </button>
          <button class="px-btn px-btn-ghost px-btn-sm" id="dash-share-btn" style="width:100%">
            ${icon('qr')} Share & QR
          </button>
        </div>
      </aside>

      <section class="dash-main">
        <div class="dash-header">
          <div>
            <h1>${tabs.find((t) => t.id === state.dashTab)?.label || 'Dashboard'}</h1>
            <p>huh.lol/@${escapeHtml(p.username)} — Changes save automatically</p>
          </div>
          <div style="display:flex;gap:8px">
            <button class="px-btn px-btn-sm" id="copy-handle-btn">${icon('copy')} Copy URL</button>
            <button class="px-btn px-btn-primary px-btn-sm" data-nav="/@${escapeHtml(p.username)}">Open Live ↗</button>
          </div>
        </div>

        <div id="dash-tab-body">
          ${renderDashTabContent(state.dashTab, p)}
        </div>
      </section>

      <aside class="dash-preview-pane">
        <div class="preview-toolbar">
          <span class="px-tag px-tag-bright">LIVE PREVIEW</span>
          <div style="display:flex;gap:6px">
            <button class="px-btn px-btn-xs ${state.previewDevice === 'desktop' ? 'px-btn-primary' : ''}" data-device="desktop" title="Desktop">${icon('monitor')}</button>
            <button class="px-btn px-btn-xs ${state.previewDevice === 'mobile' ? 'px-btn-primary' : ''}" data-device="mobile" title="Mobile">${icon('phone')}</button>
          </div>
        </div>
        <div class="preview-stage ${state.previewDevice === 'mobile' ? 'mobile-mode' : ''}" id="live-preview-stage"></div>
      </aside>
    </div>
  `;

  refreshPreviewPane();
  bindNavLinks(appRoot);
  bindDashboardEvents();
}

function refreshPreviewPane() {
  const stage = document.getElementById('live-preview-stage');
  if (!stage) return;
  stage.innerHTML = buildProfileMarkup(state.profile, { embedded: true, entered: true });
  hydrateProfileView(stage, state.profile, { embedded: true });
}

function renderDashTabContent(tab, p) {
  if (tab === 'overview') {
    const totalClicks = p.links.reduce((sum, l) => sum + (l.clicks || 0), 0);
    const heatLevels = [0,1,2,1,3,4,2,1,0,2,3,4,3,2, 1,2,3,2,4,3,1,0,1,2,4,4,3,2, 2,1,3,4,2,1,2,3,4,2,3,4,4,3];
    return `
      <div class="stats-grid" style="margin-bottom:18px">
        <div class="stat-cell"><div class="stat-val">${p.views.toLocaleString()}</div><div class="stat-label">Profile Views</div></div>
        <div class="stat-cell"><div class="stat-val">${totalClicks.toLocaleString()}</div><div class="stat-label">Link Clicks</div></div>
        <div class="stat-cell"><div class="stat-val">${p.links.filter((l) => l.enabled).length}</div><div class="stat-label">Active Links</div></div>
        <div class="stat-cell"><div class="stat-val">${p.badges.length}</div><div class="stat-label">Pixel Badges</div></div>
      </div>

      <div class="panel-card">
        <div class="panel-title">
          <span>${icon('grid')} 42-DAY PROFILE ACTIVITY</span>
          <span class="px-tag">MONOCHROME HEATMAP</span>
        </div>
        <div class="heatmap-grid">
          ${heatLevels.map((lv, i) => `<div class="heat-cell ${lv ? `l${lv}` : ''}" title="Day ${i + 1}: ${lv * 18} views"></div>`).join('')}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-title"><span>${icon('bolt')} QUICK ACTIONS</span></div>
        <div class="chip-row">
          <button class="px-btn px-btn-sm" data-tab="appearance">${icon('sliders')} Customize Theme</button>
          <button class="px-btn px-btn-sm" data-tab="links">${icon('link')} Manage Links</button>
          <button class="px-btn px-btn-sm" data-tab="music">${icon('music')} Pick Music</button>
          <button class="px-btn px-btn-sm" data-tab="connections">${icon('plug')} Connect Accounts</button>
          <button class="px-btn px-btn-sm" id="reset-demo-btn">${icon('trash')} Reset Defaults</button>
        </div>
      </div>
    `;
  }

  if (tab === 'profile') {
    return `
      <div class="panel-card">
        <div class="panel-title"><span>${icon('user')} IDENTITY</span></div>
        <div class="field-grid">
          <div>
            <label class="field-label"><span>USERNAME</span><span>huh.lol/@</span></label>
            <input class="px-input" data-field="username" value="${escapeHtml(p.username)}" />
          </div>
          <div>
            <label class="field-label"><span>DISPLAY NAME</span></label>
            <input class="px-input" data-field="displayName" value="${escapeHtml(p.displayName)}" />
          </div>
          <div>
            <label class="field-label"><span>ROLE / TAG</span></label>
            <input class="px-input" data-field="tag" value="${escapeHtml(p.tag)}" placeholder="Designer & Dev" />
          </div>
          <div>
            <label class="field-label"><span>LOCATION</span></label>
            <input class="px-input" data-field="location" value="${escapeHtml(p.location)}" placeholder="Cairo, EG" />
          </div>
          <div class="field-full">
            <label class="field-label"><span>BIO</span></label>
            <textarea class="px-textarea" data-field="bio">${escapeHtml(p.bio)}</textarea>
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-title">
          <span>${icon('sparkle')} PIXEL AVATAR</span>
          <label class="px-btn px-btn-xs" style="cursor:pointer">
            Upload Custom
            <input type="file" accept="image/*" id="upload-avatar" style="display:none" />
          </label>
        </div>
        <div class="asset-grid" style="margin-bottom:14px">
          ${AVATAR_CATALOG.map((a) => `
            <button class="asset-tile ${p.avatar === a.src ? 'selected' : ''}" data-pick-avatar="${a.src}">
              <img src="${a.src}" alt="${a.label}" class="pixelated" />
              <span>${a.label}</span>
            </button>
          `).join('')}
        </div>
        <label class="field-label"><span>AVATAR FRAME STYLE</span></label>
        <div class="chip-row">
          ${['stamp', 'pixel', 'brackets', 'circle'].map((f) => `
            <button class="px-chip ${p.avatarFrame === f ? 'active' : ''}" data-set="avatarFrame" data-val="${f}">${f.toUpperCase()}</button>
          `).join('')}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-title"><span>${icon('crown')} PROFILE BADGES</span></div>
        <div class="chip-row">
          ${BADGE_CATALOG.map((b) => `
            <button class="px-chip ${p.badges.includes(b.id) ? 'active' : ''}" data-toggle-badge="${b.id}">
              ${icon(b.icon)} ${b.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (tab === 'appearance') {
    return `
      <div class="panel-card">
        <div class="panel-title">
          <span>${icon('layers')} PIXEL BACKGROUND SCENE</span>
          <label class="px-btn px-btn-xs" style="cursor:pointer">
            Upload Image
            <input type="file" accept="image/*" id="upload-bg" style="display:none" />
          </label>
        </div>
        <div class="asset-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px">
          ${BG_CATALOG.map((bg) => `
            <button class="asset-tile wide ${p.background === bg.src ? 'selected' : ''}" data-pick-bg="${bg.src}">
              ${bg.src && !bg.src.startsWith('pattern:') ? `
                <img src="${bg.src}" alt="${bg.label}" class="pixelated" />
              ` : `
                <div style="aspect-ratio:16/9;background:#080808;display:grid;place-items:center;font-family:var(--font-pixel);font-size:10px;color:#777" class="${bg.src === 'pattern:dots' ? 'bg-dots' : bg.src === 'pattern:grid' ? 'bg-grid' : ''}">${bg.label}</div>
              `}
              <span>${bg.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="field-grid">
          <div>
            <label class="field-label"><span>BG BLUR</span><span id="val-bgBlur">${p.bgBlur}px</span></label>
            <input type="range" class="px-range" min="0" max="16" value="${p.bgBlur}" data-range="bgBlur" />
          </div>
          <div>
            <label class="field-label"><span>BG DIMMING</span><span id="val-bgDim">${p.bgDim}%</span></label>
            <input type="range" class="px-range" min="0" max="90" value="${p.bgDim}" data-range="bgDim" />
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-title"><span>${icon('sliders')} MONOCHROME THEME & CARD</span></div>
        <div style="margin-bottom:14px">
          <label class="field-label"><span>MONOCHROME PALETTE</span></label>
          <div class="chip-row">
            ${[
              { id: 'obsidian', label: 'Obsidian Dark' },
              { id: 'highcontrast', label: '1-Bit Pure Black' },
              { id: 'paper', label: 'Paper Light B&W' },
            ].map((th) => `
              <button class="px-chip ${p.theme === th.id ? 'active' : ''}" data-set="theme" data-val="${th.id}">${th.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="field-grid" style="margin-bottom:14px">
          <div>
            <label class="field-label"><span>CARD LAYOUT</span></label>
            <div class="chip-row">
              ${['classic', 'split', 'compact', 'wide'].map((ly) => `
                <button class="px-chip ${p.cardLayout === ly ? 'active' : ''}" data-set="cardLayout" data-val="${ly}">${ly}</button>
              `).join('')}
            </div>
          </div>
          <div>
            <label class="field-label"><span>CARD BORDER</span></label>
            <div class="chip-row">
              ${['pixel', 'double', 'dashed', 'minimal'].map((bd) => `
                <button class="px-chip ${p.cardBorder === bd ? 'active' : ''}" data-set="cardBorder" data-val="${bd}">${bd}</button>
              `).join('')}
            </div>
          </div>
        </div>

        <div style="margin-bottom:14px">
          <label class="field-label"><span>CARD OPACITY</span><span id="val-cardOpacity">${p.cardOpacity}%</span></label>
          <input type="range" class="px-range" min="25" max="100" value="${p.cardOpacity}" data-range="cardOpacity" />
        </div>

        <div>
          <label class="field-label"><span>PIXEL FONT</span></label>
          <div class="chip-row">
            ${FONTS.map((f) => `
              <button class="px-chip ${p.font === f.id ? 'active' : ''}" data-set="font" data-val="${f.id}">${f.label}</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-title"><span>${icon('sparkle')} EFFECTS, CURSOR & ENTER SCREEN</span></div>
        <div class="field-grid" style="margin-bottom:14px">
          <div>
            <label class="field-label"><span>AMBIENT PARTICLES</span></label>
            <div class="chip-row">
              ${['none', 'stars', 'snow', 'rain'].map((fx) => `
                <button class="px-chip ${p.effect === fx ? 'active' : ''}" data-set="effect" data-val="${fx}">${fx}</button>
              `).join('')}
            </div>
          </div>
          <div>
            <label class="field-label"><span>USERNAME EFFECT</span></label>
            <div class="chip-row">
              ${['none', 'glow', 'glitch'].map((nf) => `
                <button class="px-chip ${p.nameEffect === nf ? 'active' : ''}" data-set="nameEffect" data-val="${nf}">${nf}</button>
              `).join('')}
            </div>
          </div>
          <div class="field-full">
            <label class="field-label"><span>CUSTOM CURSOR</span></label>
            <div class="chip-row">
              ${['default', 'pixel', 'crosshair'].map((c) => `
                <button class="px-chip ${p.cursor === c ? 'active' : ''}" data-set="cursor" data-val="${c}">${c}</button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="toggle-row">
          <div class="toggle-info"><strong>CRT Scanlines Overlay</strong><small>Subtle retro monitor lines across the background</small></div>
          <button class="px-switch ${p.scanlines ? 'on' : ''}" data-toggle="scanlines"></button>
        </div>
        <div class="toggle-row">
          <div class="toggle-info"><strong>Typewriter Bio Animation</strong><small>Types out your bio character by character</small></div>
          <button class="px-switch ${p.typewriter ? 'on' : ''}" data-toggle="typewriter"></button>
        </div>
        <div class="toggle-row">
          <div class="toggle-info"><strong>Show Profile Views</strong><small>Display view counter at the bottom of your card</small></div>
          <button class="px-switch ${p.showViews ? 'on' : ''}" data-toggle="showViews"></button>
        </div>
        <div class="toggle-row">
          <div class="toggle-info"><strong>Click-to-Enter Splash Screen</strong><small>Classic guns.lol entrance screen (also enables autoplay audio)</small></div>
          <button class="px-switch ${p.enterScreen ? 'on' : ''}" data-toggle="enterScreen"></button>
        </div>
        ${p.enterScreen ? `
          <div style="margin-top:12px">
            <label class="field-label"><span>ENTER SCREEN TEXT</span></label>
            <input class="px-input" data-field="enterText" value="${escapeHtml(p.enterText)}" />
          </div>
        ` : ''}
      </div>
    `;
  }

  if (tab === 'links') {
    return `
      <div class="panel-card">
        <div class="panel-title"><span>${icon('globe')} SOCIAL ICON ROW</span></div>
        <div class="field-grid">
          ${SOCIAL_PLATFORMS.map((sp) => {
            const existing = p.socials.find((s) => s.platform === sp.id) || { platform: sp.id, url: '', enabled: false };
            return `
              <div style="border:1px solid var(--border);padding:10px;background:var(--bg)">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                  <span style="display:inline-flex;align-items:center;gap:6px;font-family:var(--font-pixel);font-size:10px">${icon(sp.icon)} ${sp.label}</span>
                  <button class="px-switch ${existing.enabled ? 'on' : ''}" data-social-toggle="${sp.id}"></button>
                </div>
                <input class="px-input" style="padding:7px 9px;font-size:12px" placeholder="${sp.placeholder}" value="${escapeHtml(existing.url)}" data-social-url="${sp.id}" />
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-title">
          <span>${icon('link')} CUSTOM LINK CARDS</span>
          <button class="px-btn px-btn-primary px-btn-xs" id="add-link-btn">${icon('plus')} Add Link</button>
        </div>
        <div id="links-editor-list">
          ${p.links.map((lnk, idx) => `
            <div class="link-item-row">
              <div class="link-icon-box" style="width:28px;height:28px">${icon(lnk.icon || 'link')}</div>
              <div class="link-item-main">
                <strong>${escapeHtml(lnk.title)}</strong>
                <small>${escapeHtml(lnk.url)}</small>
              </div>
              <button class="px-btn px-btn-xs" data-move-link="${idx}" data-dir="-1" title="Move Up">${icon('arrowUp')}</button>
              <button class="px-btn px-btn-xs" data-move-link="${idx}" data-dir="1" title="Move Down">${icon('arrowDown')}</button>
              <button class="px-btn px-btn-xs" data-del-link="${lnk.id}" title="Delete">${icon('trash')}</button>
            </div>
          `).join('')}
        </div>

        <form id="new-link-form" style="margin-top:14px;padding-top:14px;border-top:2px solid var(--border);display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <input class="px-input" id="nl-title" placeholder="Button Title (e.g. My YouTube)" required />
          <input class="px-input" id="nl-subtitle" placeholder="Short subtitle (optional)" />
          <input class="px-input" id="nl-url" placeholder="https://..." required />
          <select class="px-select" id="nl-icon">
            <option value="sparkle">Icon: Sparkle</option>
            <option value="link">Icon: Link</option>
            <option value="music">Icon: Music</option>
            <option value="discord">Icon: Discord</option>
            <option value="github">Icon: GitHub</option>
            <option value="youtube">Icon: YouTube</option>
            <option value="instagram">Icon: Instagram</option>
            <option value="gamepad">Icon: Gamepad</option>
            <option value="star">Icon: Star</option>
            <option value="mail">Icon: Mail</option>
          </select>
          <button type="submit" class="px-btn px-btn-primary px-btn-sm" style="grid-column:1/-1">${icon('plus')} Save New Link Card</button>
        </form>
      </div>
    `;
  }

  if (tab === 'music') {
    return `
      <div class="panel-card">
        <div class="panel-title"><span>${icon('music')} BUILT-IN PIXEL SYNTH TRACKS</span></div>
        <p style="font-size:12px;color:var(--text-muted);margin-bottom:14px">
          Calm monochrome lo-fi & 8-bit ambient loops generated live in the browser — click any track to select and audition.
        </p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
          ${BUILTIN_TRACKS.map((t) => `
            <div class="link-item-row" style="margin-bottom:0;border-color:${p.trackId === t.id && !p.customAudioUrl ? 'var(--border-strong)' : 'var(--border)'}">
              <button class="px-btn px-btn-xs ${p.trackId === t.id && !p.customAudioUrl ? 'px-btn-primary' : ''}" data-pick-track="${t.id}">
                ${p.trackId === t.id && synth.isPlaying ? icon('pause') : icon('play')}
              </button>
              <div class="link-item-main">
                <strong>${escapeHtml(t.title)}</strong>
                <small>${escapeHtml(t.artist)} • ${t.bpm} BPM</small>
              </div>
              ${p.trackId === t.id && !p.customAudioUrl ? '<span class="px-tag px-tag-bright">ACTIVE</span>' : ''}
            </div>
          `).join('')}
        </div>

        <div class="field-grid" style="margin-bottom:14px">
          <div>
            <label class="field-label"><span>CUSTOM AUDIO URL (OPTIONAL MP3)</span></label>
            <input class="px-input" data-field="customAudioUrl" value="${escapeHtml(p.customAudioUrl || '')}" placeholder="https://.../track.mp3" />
          </div>
          <div>
            <label class="field-label"><span>CUSTOM TRACK TITLE</span></label>
            <input class="px-input" data-field="customTrackTitle" value="${escapeHtml(p.customTrackTitle || '')}" placeholder="Leave blank for default" />
          </div>
          <div class="field-full">
            <label class="field-label"><span>DEFAULT VOLUME</span><span id="val-audioVolume">${p.audioVolume}%</span></label>
            <input type="range" class="px-range" min="0" max="100" value="${p.audioVolume}" data-range="audioVolume" />
          </div>
        </div>

        <div class="toggle-row">
          <div class="toggle-info"><strong>Show Audio Player on Profile</strong><small>Displays the minimalist equalizer bar on your card</small></div>
          <button class="px-switch ${p.showAudioPlayer ? 'on' : ''}" data-toggle="showAudioPlayer"></button>
        </div>
        <div class="toggle-row">
          <div class="toggle-info"><strong>Autoplay on Enter</strong><small>Automatically starts music when visitors click to enter</small></div>
          <button class="px-switch ${p.autoplayAudio ? 'on' : ''}" data-toggle="autoplayAudio"></button>
        </div>
      </div>
    `;
  }

  if (tab === 'connections') {
    const c = p.connections;
    return `
      <div class="panel-card">
        <div class="panel-title">
          <span>${icon('plug')} LINKED ACCOUNTS</span>
          <span class="px-tag">DEMO MODE</span>
        </div>
        <p style="font-size:12px;color:var(--text-muted);margin-bottom:14px">
          Mock account connections so you can preview how Discord, Google, and Email linking look on your profile before wiring real OAuth keys.
        </p>

        <div class="link-item-row">
          <div class="link-icon-box">${icon('discord')}</div>
          <div class="link-item-main">
            <strong>Discord</strong>
            <small>${c.discord.connected ? `Connected as ${escapeHtml(c.discord.handle)}` : 'Not connected'}</small>
          </div>
          <button class="px-btn px-btn-xs ${c.discord.connected ? '' : 'px-btn-primary'}" data-conn-toggle="discord">
            ${c.discord.connected ? 'Disconnect' : 'Connect'}
          </button>
        </div>

        <div class="link-item-row">
          <div class="link-icon-box">${icon('google')}</div>
          <div class="link-item-main">
            <strong>Google Account</strong>
            <small>${c.google.connected ? `Connected as ${escapeHtml(c.google.email)}` : 'Not connected'}</small>
          </div>
          <button class="px-btn px-btn-xs ${c.google.connected ? '' : 'px-btn-primary'}" data-conn-toggle="google">
            ${c.google.connected ? 'Disconnect' : 'Connect'}
          </button>
        </div>

        <div class="link-item-row">
          <div class="link-icon-box">${icon('mail')}</div>
          <div class="link-item-main">
            <strong>Email Login</strong>
            <small>${c.email.connected ? `Verified: ${escapeHtml(c.email.address)}` : 'Not linked'}</small>
          </div>
          <button class="px-btn px-btn-xs ${c.email.connected ? '' : 'px-btn-primary'}" data-conn-toggle="email">
            ${c.email.connected ? 'Unlink' : 'Link Email'}
          </button>
        </div>
      </div>

      ${c.discord.connected ? `
        <div class="panel-card">
          <div class="panel-title"><span>${icon('discord')} DISCORD PRESENCE WIDGET</span></div>
          <div class="toggle-row" style="margin-bottom:12px">
            <div class="toggle-info"><strong>Show Presence Card on Profile</strong><small>Displays your handle and live status inside your bio page</small></div>
            <button class="px-switch ${c.discord.showWidget ? 'on' : ''}" id="toggle-discord-widget"></button>
          </div>
          <div class="field-grid">
            <div>
              <label class="field-label"><span>DISCORD HANDLE</span></label>
              <input class="px-input" id="dc-handle" value="${escapeHtml(c.discord.handle)}" />
            </div>
            <div>
              <label class="field-label"><span>CUSTOM ACTIVITY / STATUS</span></label>
              <input class="px-input" id="dc-activity" value="${escapeHtml(c.discord.activity)}" />
            </div>
          </div>
        </div>
      ` : ''}
    `;
  }

  if (tab === 'templates') {
    return `
      <div class="panel-card">
        <div class="panel-title"><span>${icon('layers')} ONE-CLICK MONOCHROME TEMPLATES</span></div>
        <p style="font-size:12px;color:var(--text-muted);margin-bottom:16px">
          Instantly apply a curated black-and-white pixel style to your profile without losing your bio or links.
        </p>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:14px">
          ${TEMPLATES.map((tpl) => `
            <div style="border:2px solid var(--border);background:var(--bg);padding:16px;display:flex;flex-direction:column;gap:10px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <strong style="font-family:var(--font-pixel);font-size:12px">${escapeHtml(tpl.name)}</strong>
                <span class="px-tag">${tpl.patch.theme}</span>
              </div>
              <p style="font-size:12px;color:var(--text-muted);flex:1">${escapeHtml(tpl.desc)}</p>
              <button class="px-btn px-btn-primary px-btn-sm" data-apply-template="${tpl.id}">Apply Template</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  return '';
}

function bindDashboardEvents() {
  appRoot.querySelector('#dash-theme-btn')?.addEventListener('click', toggleGlobalUiTheme);
  appRoot.querySelector('#dash-share-btn')?.addEventListener('click', openQrModal);
  appRoot.querySelector('#copy-handle-btn')?.addEventListener('click', () => {
    const base = window.location.href.split('#')[0];
    const url = `${base}#/@${state.profile.username}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    toast(`Copied huh.lol/@${state.profile.username}`);
  });

  appRoot.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dashTab = btn.dataset.tab;
      renderDashboard();
    });
  });

  appRoot.querySelectorAll('[data-device]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.previewDevice = btn.dataset.device;
      renderDashboard();
    });
  });

  // Text inputs
  appRoot.querySelectorAll('[data-field]').forEach((input) => {
    input.addEventListener('input', () => {
      const key = input.dataset.field;
      let val = input.value;
      if (key === 'username') val = val.toLowerCase().replace(/[^a-z0-9._-]/g, '');
      updateProfile({ [key]: val });
    });
  });

  // Range sliders
  appRoot.querySelectorAll('[data-range]').forEach((input) => {
    input.addEventListener('input', () => {
      const key = input.dataset.range;
      const val = Number(input.value);
      const labelEl = document.getElementById(`val-${key}`);
      if (labelEl) labelEl.textContent = key === 'bgBlur' ? `${val}px` : `${val}%`;
      if (key === 'audioVolume') synth.setVolume(val / 100);
      updateProfile({ [key]: val });
    });
  });

  // Chip setters
  appRoot.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateProfile({ [btn.dataset.set]: btn.dataset.val }, { rerenderPanel: true });
    });
  });

  // Boolean toggles
  appRoot.querySelectorAll('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggle;
      updateProfile({ [key]: !state.profile[key] }, { rerenderPanel: true });
    });
  });

  // Avatar & BG pickers
  appRoot.querySelectorAll('[data-pick-avatar]').forEach((btn) => {
    btn.addEventListener('click', () => updateProfile({ avatar: btn.dataset.pickAvatar }, { rerenderPanel: true }));
  });
  appRoot.querySelectorAll('[data-pick-bg]').forEach((btn) => {
    btn.addEventListener('click', () => updateProfile({ background: btn.dataset.pickBg }, { rerenderPanel: true }));
  });

  // File uploads (Avatar & BG)
  appRoot.querySelector('#upload-avatar')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ avatar: reader.result }, { rerenderPanel: true });
      toast('Custom avatar applied!');
    };
    reader.readAsDataURL(file);
  });
  appRoot.querySelector('#upload-bg')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ background: reader.result }, { rerenderPanel: true });
      toast('Custom background applied!');
    };
    reader.readAsDataURL(file);
  });

  // Badges toggle
  appRoot.querySelectorAll('[data-toggle-badge]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleBadge;
      const has = state.profile.badges.includes(id);
      const badges = has ? state.profile.badges.filter((b) => b !== id) : [...state.profile.badges, id];
      updateProfile({ badges }, { rerenderPanel: true });
    });
  });

  // Socials toggle & URL
  appRoot.querySelectorAll('[data-social-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const platform = btn.dataset.socialToggle;
      const socials = structuredClone(state.profile.socials);
      const found = socials.find((s) => s.platform === platform);
      if (found) found.enabled = !found.enabled;
      else socials.push({ platform, url: `https://${platform}.com/${state.profile.username}`, enabled: true });
      updateProfile({ socials }, { rerenderPanel: true });
    });
  });
  appRoot.querySelectorAll('[data-social-url]').forEach((input) => {
    input.addEventListener('input', () => {
      const platform = input.dataset.socialUrl;
      const socials = structuredClone(state.profile.socials);
      const found = socials.find((s) => s.platform === platform);
      if (found) found.url = input.value;
      else socials.push({ platform, url: input.value, enabled: true });
      updateProfile({ socials });
    });
  });

  // Links add / delete / reorder
  appRoot.querySelector('#new-link-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = appRoot.querySelector('#nl-title').value.trim();
    const subtitle = appRoot.querySelector('#nl-subtitle').value.trim();
    let url = appRoot.querySelector('#nl-url').value.trim();
    const ic = appRoot.querySelector('#nl-icon').value;
    if (!title || !url) return;
    if (!/^https?:\/\//i.test(url) && !url.startsWith('mailto:')) url = `https://${url}`;
    const links = [
      ...state.profile.links,
      { id: `l_${Date.now()}`, title, subtitle, url, icon: ic, clicks: 0, enabled: true },
    ];
    updateProfile({ links }, { rerenderPanel: true });
    toast('Link card added!');
  });

  appRoot.querySelectorAll('[data-del-link]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const links = state.profile.links.filter((l) => l.id !== btn.dataset.delLink);
      updateProfile({ links }, { rerenderPanel: true });
      toast('Link removed');
    });
  });

  appRoot.querySelectorAll('[data-move-link]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.moveLink);
      const dir = Number(btn.dataset.dir);
      const next = idx + dir;
      const links = [...state.profile.links];
      if (next < 0 || next >= links.length) return;
      [links[idx], links[next]] = [links[next], links[idx]];
      updateProfile({ links }, { rerenderPanel: true });
    });
  });

  // Music tracks
  appRoot.querySelectorAll('[data-pick-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.pickTrack;
      const same = state.profile.trackId === id && !state.profile.customAudioUrl;
      updateProfile({ trackId: id, customAudioUrl: '' }, { rerenderPanel: true });
      synth.setVolume((state.profile.audioVolume ?? 35) / 100);
      if (same && synth.isPlaying) {
        synth.stop();
      } else {
        synth.setTrack(id, '');
        synth.play();
      }
      renderDashboard();
    });
  });

  // Connections tab
  appRoot.querySelectorAll('[data-conn-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.connToggle;
      const connections = structuredClone(state.profile.connections);
      connections[key].connected = !connections[key].connected;
      updateProfile({ connections }, { rerenderPanel: true });
      toast(`${key.toUpperCase()} ${connections[key].connected ? 'connected (Demo)' : 'disconnected'}`);
    });
  });

  appRoot.querySelector('#toggle-discord-widget')?.addEventListener('click', () => {
    const connections = structuredClone(state.profile.connections);
    connections.discord.showWidget = !connections.discord.showWidget;
    updateProfile({ connections }, { rerenderPanel: true });
  });
  appRoot.querySelector('#dc-handle')?.addEventListener('input', (e) => {
    const connections = structuredClone(state.profile.connections);
    connections.discord.handle = e.target.value;
    updateProfile({ connections });
  });
  appRoot.querySelector('#dc-activity')?.addEventListener('input', (e) => {
    const connections = structuredClone(state.profile.connections);
    connections.discord.activity = e.target.value;
    updateProfile({ connections });
  });

  // Templates
  appRoot.querySelectorAll('[data-apply-template]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tpl = TEMPLATES.find((t) => t.id === btn.dataset.applyTemplate);
      if (!tpl) return;
      updateProfile(tpl.patch, { rerenderPanel: true });
      toast(`Applied "${tpl.name}" template!`);
    });
  });

  // Reset defaults
  appRoot.querySelector('#reset-demo-btn')?.addEventListener('click', () => {
    localStorage.removeItem('huh_profile_v1');
    state.profile = loadUserProfile();
    renderDashboard();
    toast('Reset to default profile');
  });
}

// ============================================================================
// VIEW 3: LIVE PUBLIC PROFILE (/@username)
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
  hydrateProfileView(appRoot, profile, {
    embedded: false,
    onLinkClick: (linkId) => {
      if (!isOwn) return;
      const links = state.profile.links.map((l) =>
        l.id === linkId ? { ...l, clicks: (l.clicks || 0) + 1 } : l
      );
      state.profile = { ...state.profile, links };
      saveUserProfile(state.profile);
    },
  });
  bindNavLinks(appRoot);
}

function bindNavLinks(scope) {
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
    renderDashboard();
  } else if (path.startsWith('/@')) {
    renderPublicProfile(path.slice(2));
  } else {
    renderLanding();
  }
}

render();
