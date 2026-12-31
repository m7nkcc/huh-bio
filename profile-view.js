// ============================================================================
// HUH v4 — LOCKED NO-SCROLL CURVED CRT TV + REAL-TIME 3D CHARACTER + WAYHARD MENU
// ============================================================================
import { icon } from './icons.js';
import { CRT_COLORS } from './data.js';
import {
  HAIRSTYLES,
  TOPS,
  PANTS,
  SHOES,
  CHAINS,
  WATCHES,
  computeStreetStats,
  renderCharacterPortrait,
} from './avatar-engine.js';
import { Character3DStage } from './character3d.js';
import { BUILTIN_TRACKS, synth } from './synth.js';

let clockTimer = null;
let activeProfile3D = null;

export function cleanupProfileView() {
  document.body.classList.remove('no-scroll-lock');
  if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
  if (activeProfile3D) { activeProfile3D.dispose(); activeProfile3D = null; }
}

function escapeHtml(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getClockStr() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

const SIGNAL_SVG = `<svg width="24" height="14" viewBox="0 0 24 14" fill="currentColor" shape-rendering="crispEdges"><path d="M1 1h7v2H6v10H4V3H1zM2 3h1v2H2zM6 3h1v2H6zM10 10h2v3h-2zM14 7h2v6h-2zM18 4h2v9h-2zM22 1h2v12h-2z"/></svg>`;
const MAIL_SVG = `<svg width="18" height="13" viewBox="0 0 18 13" fill="currentColor" shape-rendering="crispEdges"><path d="M0 0h18v13H0zm2 2v9h14V2zm1 1h2v2H3zm10 0h2v2h-2zM5 5h2v2H5zm6 0h2v2h-2zM7 7h4v2H7z"/></svg>`;
const BATTERY_SVG = `<svg width="24" height="13" viewBox="0 0 24 13" fill="currentColor" shape-rendering="crispEdges"><path d="M0 3h2v7H0zM2 0h22v13H2zm2 2v9h18V2zm2 2h3v5H6zm5 0h3v5h-3zm5 0h3v5h-3z"/></svg>`;

export function mountCrtProfileView(container, profile, { onUploadAudio, onNavigate }) {
  cleanupProfileView();
  document.body.classList.add('no-scroll-lock');

  const theme = CRT_COLORS.find((c) => c.id === profile.crtTheme) || CRT_COLORS[0];
  let entered = !profile.enterScreen;
  let activeMenu = 'START'; // START | LINKS | OUTFIT | DISCORD | PLAYLIST | ABOUT
  let tvSlide = 0; // 0 = Live 3D Character (interactive!), 1 = 3D Head Close-up, 2 = Retro CRT Portrait

  const getTrackTitle = () => {
    if (profile.customTrackTitle) return profile.customTrackTitle;
    const t = BUILTIN_TRACKS.find((x) => x.id === profile.trackId) || BUILTIN_TRACKS[0];
    return t.title;
  };

  function renderInnerCrtScreen() {
    const cfg = profile.avatarConfig;
    const stats = computeStreetStats(cfg);

    if (activeMenu === 'START') {
      if (tvSlide === 0 || tvSlide === 1) {
        return `<div id="crt-3d-host" class="crt-3d-host"></div>`;
      }
      return `<canvas id="crt-portrait-canvas" class="crt-avatar-canvas pixel-canvas"></canvas>`;
    }

    if (activeMenu === 'LINKS') {
      const socials = (profile.socials || []).filter((s) => s.enabled && s.url);
      const links = (profile.links || []).filter((l) => l.enabled);
      return `
        <div class="crt-inner-panel">
          <h3>// LINKS & SOCIALS</h3>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${socials.map((s) => `<a class="crt-mini-link" style="padding:6px 10px" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${icon(s.platform)} <span>${escapeHtml(s.platform)}</span></a>`).join('')}
          </div>
          ${links.slice(0, 4).map((l) => `<a class="crt-mini-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer"><span>${icon(l.icon || 'link')} ${escapeHtml(l.title)}</span><span>↗</span></a>`).join('')}
        </div>
      `;
    }

    if (activeMenu === 'OUTFIT') {
      const top = TOPS[cfg.top] || TOPS[0];
      const pant = PANTS[cfg.pants] || PANTS[0];
      const shoe = SHOES[cfg.shoes] || SHOES[0];
      const hair = HAIRSTYLES[cfg.hair] || HAIRSTYLES[0];
      const chain = CHAINS[cfg.chain] || CHAINS[0];
      const watch = WATCHES[cfg.watch] || WATCHES[0];
      return `
        <div class="crt-inner-panel">
          <h3>// 3D STREETWEAR FIT</h3>
          <div style="font-size:10.5px;display:flex;flex-direction:column;gap:5px;font-family:var(--font-pixel)">
            <div>HAIR: <span style="color:#fff">${escapeHtml(hair.name)}</span></div>
            <div>TOP: <span style="color:${theme.hex}">${escapeHtml(top.name)}</span></div>
            <div>PANTS: <span style="color:#fff">${escapeHtml(pant.name)}</span></div>
            <div>SHOES: <span style="color:${theme.hex}">${escapeHtml(shoe.name)}</span></div>
            <div>CHAIN: <span style="color:#fff">${escapeHtml(chain.name)}</span></div>
            <div>WATCH: <span style="color:#fff">${escapeHtml(watch.name)}</span></div>
          </div>
        </div>
      `;
    }

    if (activeMenu === 'DISCORD') {
      const dc = profile.connections?.discord || {};
      return `
        <div class="crt-inner-panel">
          <h3>// DISCORD PRESENCE</h3>
          <div style="padding:8px 0">
            <div style="font-family:var(--font-pixel);font-size:14px">${escapeHtml(dc.handle || profile.username)}</div>
            <div style="font-size:11px;color:${theme.hex};margin:4px 0">${escapeHtml(dc.tag || 'ONLINE')}</div>
            <div style="font-size:11.5px;opacity:0.8">${escapeHtml(dc.activity || 'vibing on HUH')}</div>
          </div>
          <a class="crt-mini-link" href="https://discord.gg/huh" target="_blank" rel="noopener noreferrer"><span>${icon('discord')} OPEN DISCORD</span><span>↗</span></a>
        </div>
      `;
    }

    if (activeMenu === 'PLAYLIST') {
      return `
        <div class="crt-inner-panel">
          <h3>// CD TRACKLIST</h3>
          ${BUILTIN_TRACKS.map((t) => `
            <button class="crt-mini-link" data-crt-track="${t.id}" style="${profile.trackId === t.id && !profile.customAudioUrl ? `border-color:${theme.hex};color:${theme.hex}` : ''}">
              <span>${icon('music')} ${escapeHtml(t.title)}</span>
              <span>${profile.trackId === t.id && synth.isPlaying ? '▶' : 'PLAY'}</span>
            </button>
          `).join('')}
        </div>
      `;
    }

    return `
      <div class="crt-inner-panel">
        <h3>// ABOUT @${escapeHtml(profile.username)}</h3>
        <p style="font-size:12.5px;line-height:1.5;color:rgba(255,255,255,0.9)">${escapeHtml(profile.bio)}</p>
        <div style="display:flex;justify-content:space-between;font-family:var(--font-pixel);font-size:10px;opacity:0.75;margin-top:6px">
          <span>${icon('eye')} ${(profile.views || 0).toLocaleString()} VIEWS</span>
          <span>STYLE ${stats.style}/20</span>
        </div>
      </div>
    `;
  }

  function paint() {
    if (activeProfile3D) { activeProfile3D.dispose(); activeProfile3D = null; }
    const menus = ['START', 'LINKS', 'OUTFIT', 'DISCORD', 'PLAYLIST', 'ABOUT'];

    container.innerHTML = `
      <div class="crt-profile-viewport" style="--crt-hex:${theme.hex}; --crt-glow:${theme.hex}55; --crt-ink:${theme.ink}">
        ${!entered ? `
          <div class="enter-overlay" id="enter-overlay">
            <div class="enter-text">${escapeHtml(profile.enterText || 'click to enter...')}</div>
            <div style="font-family:var(--font-pixel);font-size:10px;color:#666">HUH.LOL/@${escapeHtml(profile.username)}</div>
          </div>
        ` : ''}

        <div class="crt-tv-stage">
          <div class="crt-curved-bezel" style="background:${theme.bg}">
            <div class="crt-status-bar">
              <span class="crt-status-left">${SIGNAL_SVG} ${MAIL_SVG}</span>
              <span class="crt-status-right"><span id="crt-live-clock">${getClockStr()}</span> ${BATTERY_SVG}</span>
            </div>

            <div class="crt-screen-body">
              ${activeMenu === 'START' ? `<button class="crt-nav-arrow left" id="crt-prev">&lt;</button>` : ''}
              ${renderInnerCrtScreen()}
              ${activeMenu === 'START' ? `<button class="crt-nav-arrow right" id="crt-next">&gt;</button>` : ''}
            </div>

            <div class="crt-bottom-bar">
              <button id="crt-menu-cycle">Menu</button>
              <span>${escapeHtml(profile.displayName || profile.username)}</span>
              <button id="crt-back-btn">Back</button>
            </div>
          </div>
        </div>

        <div class="wayhard-panel">
          <nav class="wayhard-menu">
            ${menus.map((m) => `
              <button class="wayhard-menu-btn ${activeMenu === m ? 'active' : ''}" data-wh-menu="${m}">
                <span class="wayhard-pointer">▶</span>
                <span>${m}</span>
              </button>
            `).join('')}
          </nav>

          <div class="cd-player-dock">
            <button class="cd-disc-btn ${synth.isPlaying ? 'spinning' : ''}" id="cd-toggle-btn" title="Play / Pause CD">
              <img src="./assets/y2k-cd.jpg" alt="Audio CD" class="cd-disc-img" />
              <div class="cd-center-badge"><div class="cd-center-ring">${synth.isPlaying ? '❚❚' : '▶'}</div></div>
            </button>
            <div class="cd-track-info">
              <div class="cd-track-label">NOW ON CD ${synth.isPlaying ? '● PLAYING' : '○ PAUSED'}</div>
              <div class="cd-track-name">${escapeHtml(getTrackTitle())}</div>
              <label class="cd-upload-mini">
                ↑ UPLOAD SONG
                <input type="file" accept="audio/*" id="cd-audio-upload" style="display:none" />
              </label>
            </div>
          </div>

          <div class="wayhard-stamp">
            <div class="wayhard-stamp-h">H</div>
            <div class="wayhard-stamp-info">
              <div class="wayhard-stamp-top">
                <span>HUH.LOL/@${escapeHtml(profile.username)}</span>
                <button class="nav-pill-btn" style="padding:3px 9px;font-size:9px" id="crt-edit-btn">STUDIO</button>
              </div>
              <div class="wayhard-stamp-sub">
                <span>3D Experience · Profile OS</span>
                <button style="color:#fff;font-family:var(--font-pixel);font-size:9px" id="crt-home-btn">HOME</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Mount live 3D Character inside the Curved CRT TV screen!
    const host3d = container.querySelector('#crt-3d-host');
    if (host3d) {
      activeProfile3D = new Character3DStage(host3d, profile.avatarConfig, {
        interactive: true,
        autoSpinSpeed: 0.008,
        camY: tvSlide === 1 ? 1.66 : 1.05,
        camZ: tvSlide === 1 ? 1.85 : 3.55,
        lookY: tvSlide === 1 ? 1.64 : 0.98,
      });
    }
    const pCanvas = container.querySelector('#crt-portrait-canvas');
    if (pCanvas) {
      renderCharacterPortrait(pCanvas, profile.avatarConfig, { mode: 'amber', crtColor: theme.hex });
    }

    container.querySelector('#enter-overlay')?.addEventListener('click', () => {
      entered = true;
      const ov = container.querySelector('#enter-overlay');
      ov?.classList.add('hidden');
      setTimeout(() => ov?.remove(), 420);
      synth.setVolume((profile.audioVolume ?? 40) / 100);
      synth.setTrack(profile.trackId, profile.customAudioUrl);
      if (profile.autoplayAudio) {
        synth.play();
        container.querySelector('#cd-toggle-btn')?.classList.add('spinning');
        const ring = container.querySelector('.cd-center-ring');
        if (ring) ring.textContent = '❚❚';
      }
    });

    container.querySelector('#crt-prev')?.addEventListener('click', () => { tvSlide = (tvSlide + 2) % 3; paint(); });
    container.querySelector('#crt-next')?.addEventListener('click', () => { tvSlide = (tvSlide + 1) % 3; paint(); });
    container.querySelector('#crt-menu-cycle')?.addEventListener('click', () => {
      activeMenu = menus[(menus.indexOf(activeMenu) + 1) % menus.length];
      paint();
    });
    container.querySelector('#crt-back-btn')?.addEventListener('click', () => {
      if (activeMenu !== 'START') { activeMenu = 'START'; paint(); }
      else onNavigate('/dashboard');
    });

    container.querySelectorAll('[data-wh-menu]').forEach((b) => {
      b.addEventListener('click', () => { activeMenu = b.dataset.whMenu; paint(); });
    });
    container.querySelectorAll('[data-crt-track]').forEach((b) => {
      b.addEventListener('click', () => {
        profile.trackId = b.dataset.crtTrack;
        profile.customAudioUrl = '';
        profile.customTrackTitle = '';
        synth.setTrack(profile.trackId, '');
        synth.play();
        paint();
      });
    });

    container.querySelector('#cd-toggle-btn')?.addEventListener('click', () => {
      synth.setVolume((profile.audioVolume ?? 40) / 100);
      if (synth.currentTrack?.id !== profile.trackId || synth.customUrl !== (profile.customAudioUrl || '')) {
        synth.setTrack(profile.trackId, profile.customAudioUrl);
      }
      synth.toggle();
      paint();
    });

    container.querySelector('#cd-audio-upload')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const objUrl = URL.createObjectURL(file);
      const cleanName = file.name.replace(/\.[^.]+$/, '');
      if (onUploadAudio) onUploadAudio(objUrl, cleanName);
      profile.customAudioUrl = objUrl;
      profile.customTrackTitle = cleanName;
      synth.setVolume((profile.audioVolume ?? 40) / 100);
      synth.setTrack(profile.trackId, objUrl);
      synth.play();
      paint();
    });

    container.querySelector('#crt-edit-btn')?.addEventListener('click', () => onNavigate('/dashboard'));
    container.querySelector('#crt-home-btn')?.addEventListener('click', () => onNavigate('/'));
  }

  paint();
  clockTimer = setInterval(() => {
    const el = container.querySelector('#crt-live-clock');
    if (el) el.textContent = getClockStr();
  }, 15000);
}
