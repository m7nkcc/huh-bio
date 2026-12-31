// Live Public Profile Renderer + Particle Canvas + Typewriter + Synth Integration
import { icon } from './icons.js';
import { BADGE_CATALOG, FONTS } from './data.js';
import { BUILTIN_TRACKS, synth } from './synth.js';

let activeCanvasRaf = null;
let activeTypewriterTimer = null;

export function cleanupProfileEffects() {
  if (activeCanvasRaf) {
    cancelAnimationFrame(activeCanvasRaf);
    activeCanvasRaf = null;
  }
  if (activeTypewriterTimer) {
    clearTimeout(activeTypewriterTimer);
    activeTypewriterTimer = null;
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getFontCss(fontId) {
  return (FONTS.find((f) => f.id === fontId) || FONTS[0]).css;
}

export function buildProfileMarkup(profile, options = {}) {
  const { embedded = false, entered = true } = options;
  const themeClass =
    profile.theme === 'paper'
      ? 'p-theme-paper'
      : profile.theme === 'highcontrast'
        ? 'p-theme-highcontrast'
        : 'p-theme-obsidian';

  const cursorClass =
    profile.cursor === 'pixel'
      ? 'cursor-pixel'
      : profile.cursor === 'crosshair'
        ? 'cursor-crosshair'
        : '';

  const fontCss = getFontCss(profile.font);
  const isPattern = profile.background && profile.background.startsWith('pattern:');
  const patternClass = isPattern ? `bg-${profile.background.split(':')[1]}` : '';
  const hasImgBg = profile.background && !isPattern;

  const cardBgRgba =
    profile.theme === 'paper'
      ? `rgba(255, 255, 255, ${(profile.cardOpacity ?? 85) / 100})`
      : `rgba(12, 12, 12, ${(profile.cardOpacity ?? 82) / 100})`;

  const dimAlpha = (profile.bgDim ?? 50) / 100;
  const overlayBg =
    profile.theme === 'paper'
      ? `rgba(245, 245, 242, ${dimAlpha * 0.65})`
      : `rgba(5, 5, 5, ${dimAlpha})`;

  const track = BUILTIN_TRACKS.find((t) => t.id === profile.trackId) || BUILTIN_TRACKS[0];
  const trackTitle = profile.customTrackTitle?.trim() || track.title;
  const trackArtist = profile.customAudioUrl ? 'CUSTOM AUDIO' : track.artist;

  const activeBadges = (profile.badges || [])
    .map((id) => BADGE_CATALOG.find((b) => b.id === id))
    .filter(Boolean);

  const enabledSocials = (profile.socials || []).filter((s) => s.enabled && s.url);
  const enabledLinks = (profile.links || []).filter((l) => l.enabled);

  const showEnterOverlay = !embedded && profile.enterScreen && !entered;

  return `
    <div class="profile-page ${embedded ? 'embedded' : ''} ${themeClass} ${cursorClass} ${patternClass}" style="font-family: ${fontCss}">
      ${hasImgBg ? `
        <div class="profile-bg-layer" style="background-image:url('${escapeHtml(profile.background)}'); filter: blur(${profile.bgBlur || 0}px) grayscale(100%) contrast(1.06); transform: scale(${profile.bgBlur ? 1.05 : 1});"></div>
      ` : ''}
      <div class="profile-bg-overlay" style="background:${overlayBg}"></div>
      ${profile.effect && profile.effect !== 'none' ? `<canvas class="profile-canvas" data-effect="${escapeHtml(profile.effect)}"></canvas>` : ''}
      ${profile.scanlines ? `<div class="profile-scanlines"></div>` : ''}

      ${showEnterOverlay ? `
        <div class="enter-overlay" id="enter-overlay">
          <div class="avatar-frame frame-stamp" style="width:68px;height:68px">
            <img src="${escapeHtml(profile.avatar)}" alt="${escapeHtml(profile.displayName)}" class="pixelated" />
          </div>
          <div class="enter-text">${escapeHtml(profile.enterText || '[ click to enter ]')}</div>
          <div style="font-size:11px;color:#888;font-family:var(--font-mono)">huh.lol/@${escapeHtml(profile.username)}</div>
        </div>
      ` : ''}

      ${!embedded ? `
        <div class="profile-top-bar">
          <button class="px-btn px-btn-sm" data-nav="/dashboard">${icon('sliders')} Edit</button>
          <button class="px-btn px-btn-sm" data-nav="/">HUH</button>
        </div>
      ` : ''}

      <main class="profile-card layout-${escapeHtml(profile.cardLayout || 'classic')} border-${escapeHtml(profile.cardBorder || 'pixel')}" style="background:${cardBgRgba}">
        <div class="profile-header">
          <div class="avatar-frame frame-${escapeHtml(profile.avatarFrame || 'stamp')}" style="width:${embedded ? 76 : 92}px;height:${embedded ? 76 : 92}px">
            <img src="${escapeHtml(profile.avatar)}" alt="${escapeHtml(profile.displayName)}" class="pixelated" />
          </div>
          <div class="profile-identity">
            <h1 class="profile-name ${profile.nameEffect === 'glow' ? 'fx-glow' : profile.nameEffect === 'glitch' ? 'fx-glitch' : ''}">
              ${escapeHtml(profile.displayName || profile.username)}
            </h1>
            <div class="profile-handle-row">
              <span>@${escapeHtml(profile.username)}</span>
              ${profile.tag ? `<span>• ${escapeHtml(profile.tag)}</span>` : ''}
              ${profile.location ? `<span>• ${icon('pin', 'px-icon')} ${escapeHtml(profile.location)}</span>` : ''}
            </div>
            ${activeBadges.length ? `
              <div style="margin-top:8px">
                <div class="badge-row">
                  ${activeBadges.map((b) => `<span class="badge-pill" title="${escapeHtml(b.label)}">${icon(b.icon)}</span>`).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>

        ${profile.bio ? `
          <p class="profile-bio ${profile.typewriter ? 'typewriter-target typewriter-caret' : ''}" data-full-bio="${escapeHtml(profile.bio)}" style="margin: 0 auto 16px; text-align:${profile.cardLayout === 'split' ? 'left' : 'center'}">
            ${profile.typewriter ? '' : escapeHtml(profile.bio)}
          </p>
        ` : ''}

        ${profile.connections?.discord?.connected && profile.connections?.discord?.showWidget ? `
          <div class="discord-card">
            <div class="discord-avatar-wrap">
              <img src="${escapeHtml(profile.avatar)}" alt="Discord" class="pixelated" />
              <span class="status-dot" title="${escapeHtml(profile.connections.discord.status || 'online')}"></span>
            </div>
            <div class="discord-info">
              <strong>${icon('discord')} ${escapeHtml(profile.connections.discord.handle)}</strong>
              <small>${escapeHtml(profile.connections.discord.activity || 'Online on Discord')}</small>
            </div>
            <span class="px-tag" style="font-size:9px">LIVE</span>
          </div>
        ` : ''}

        ${enabledSocials.length ? `
          <div class="social-row">
            ${enabledSocials.map((s) => `
              <a class="social-btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(s.platform)}">
                ${icon(s.platform)}
              </a>
            `).join('')}
          </div>
        ` : ''}

        ${enabledLinks.length ? `
          <div class="profile-links-list">
            ${enabledLinks.map((lnk) => `
              <a class="profile-link-btn" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" data-link-id="${escapeHtml(lnk.id)}">
                <div class="link-icon-box">${icon(lnk.icon || 'link')}</div>
                <div class="link-text">
                  <strong>${escapeHtml(lnk.title)}</strong>
                  ${lnk.subtitle ? `<small>${escapeHtml(lnk.subtitle)}</small>` : ''}
                </div>
                <span class="link-badge-count">${lnk.clicks ?? 0}</span>
              </a>
            `).join('')}
          </div>
        ` : ''}

        ${profile.showAudioPlayer ? `
          <div class="profile-audio-bar">
            <button class="audio-play-btn" data-action="toggle-audio" title="Play / Pause Music">
              ${synth.isPlaying ? icon('pause') : icon('play')}
            </button>
            <div class="audio-meta">
              <strong>${escapeHtml(trackTitle)}</strong>
              <small>${escapeHtml(trackArtist)}</small>
            </div>
            <div class="eq-bars ${synth.isPlaying ? 'playing' : ''}" data-eq>
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
        ` : ''}

        <div class="profile-footer-meta">
          <span>${profile.showViews ? `${icon('eye')} ${(profile.views || 0).toLocaleString()} views` : ''}</span>
          <span>huh.lol/@${escapeHtml(profile.username)}</span>
        </div>
      </main>
    </div>
  `;
}

export function hydrateProfileView(container, profile, { embedded = false, onLinkClick = null } = {}) {
  cleanupProfileEffects();

  // 1. Particle Canvas (stars, snow, rain)
  const canvas = container.querySelector('.profile-canvas');
  if (canvas) {
    const effect = canvas.dataset.effect;
    const ctx = canvas.getContext('2d');
    const isLight = profile.theme === 'paper';
    const color = isLight ? '#111111' : '#ffffff';

    const resize = () => {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    resize();

    const count = embedded ? 34 : 68;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: effect === 'rain' ? 2 : Math.random() > 0.65 ? 3 : 2,
      speedY: effect === 'rain' ? 4 + Math.random() * 4 : effect === 'snow' ? 0.5 + Math.random() * 1.1 : 0,
      speedX: effect === 'snow' ? (Math.random() - 0.5) * 0.5 : 0,
      phase: Math.random() * Math.PI * 2,
    }));

    const loop = () => {
      if (!document.body.contains(canvas)) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;

      for (const p of particles) {
        if (effect === 'stars') {
          p.phase += 0.04;
          ctx.globalAlpha = 0.2 + 0.7 * Math.abs(Math.sin(p.phase));
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
        } else if (effect === 'snow') {
          p.y += p.speedY;
          p.x += p.speedX;
          if (p.y > canvas.height) { p.y = -4; p.x = Math.random() * canvas.width; }
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          ctx.globalAlpha = 0.75;
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
        } else if (effect === 'rain') {
          p.y += p.speedY;
          if (p.y > canvas.height) { p.y = -12; p.x = Math.random() * canvas.width; }
          ctx.globalAlpha = 0.4;
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y), 2, 10);
        }
      }
      ctx.globalAlpha = 1;
      activeCanvasRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  // 2. Typewriter Bio Animation
  const bioEl = container.querySelector('.typewriter-target');
  if (bioEl) {
    const full = bioEl.dataset.fullBio || '';
    let idx = 0;
    const step = () => {
      if (!document.body.contains(bioEl)) return;
      idx++;
      bioEl.textContent = full.slice(0, idx);
      if (idx < full.length) {
        activeTypewriterTimer = setTimeout(step, 26);
      }
    };
    step();
  }

  // 3. Click to Enter Splash
  const overlay = container.querySelector('#enter-overlay');
  if (overlay) {
    overlay.addEventListener('click', () => {
      overlay.classList.add('hidden');
      setTimeout(() => overlay.remove(), 360);
      synth.setVolume((profile.audioVolume ?? 35) / 100);
      synth.setTrack(profile.trackId, profile.customAudioUrl);
      if (profile.autoplayAudio) {
        synth.play();
      }
    });
  }

  // 4. Audio Toggle Button
  const audioBtn = container.querySelector('[data-action="toggle-audio"]');
  const eqBars = container.querySelector('[data-eq]');
  if (audioBtn) {
    const syncAudioUi = (playing) => {
      if (!document.body.contains(audioBtn)) return;
      audioBtn.innerHTML = playing ? icon('pause') : icon('play');
      if (eqBars) eqBars.classList.toggle('playing', playing);
    };
    audioBtn.addEventListener('click', () => {
      synth.setVolume((profile.audioVolume ?? 35) / 100);
      if (synth.currentTrack?.id !== profile.trackId || synth.customUrl !== (profile.customAudioUrl || '')) {
        synth.setTrack(profile.trackId, profile.customAudioUrl);
      }
      synth.toggle();
      syncAudioUi(synth.isPlaying);
    });
    synth.onChange(syncAudioUi);
  }

  // 5. Link Click Counter
  if (onLinkClick) {
    container.querySelectorAll('.profile-link-btn').forEach((el) => {
      el.addEventListener('click', () => {
        onLinkClick(el.dataset.linkId);
      });
    });
  }
}
