// Exact guns.lol-style Live Public Profile Renderer + Click-to-Enter + Particle Canvas
import { icon } from './icons.js';
import { BADGE_CATALOG } from './data.js';
import { synth } from './synth.js';

let activeRaf = null;

export function cleanupProfileEffects() {
  if (activeRaf) {
    cancelAnimationFrame(activeRaf);
    activeRaf = null;
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildProfileMarkup(profile, options = {}) {
  const { embedded = false, entered = true } = options;
  const accent = profile.accent || '#ffffff';
  const cardAlpha = (profile.cardOpacity ?? 0) / 100;
  const cardBg = cardAlpha > 0 ? `rgba(12, 12, 18, ${cardAlpha})` : 'transparent';
  const cardBorder = cardAlpha > 0 ? '1px solid rgba(255,255,255,0.12)' : '1px solid transparent';
  const cardBlur = cardAlpha > 0 ? 'backdrop-filter: blur(14px);' : '';

  const dimAlpha = (profile.bgDim ?? 45) / 100;
  const activeBadges = (profile.badges || [])
    .map((id) => BADGE_CATALOG.find((b) => b.id === id))
    .filter(Boolean);
  const enabledSocials = (profile.socials || []).filter((s) => s.enabled && s.url);
  const enabledLinks = (profile.links || []).filter((l) => l.enabled);

  const showEnter = !embedded && profile.enterScreen && !entered;

  return `
    <div class="profile-page ${embedded ? 'embedded' : ''}" style="--profile-accent:${escapeHtml(accent)}">
      ${profile.background ? `
        <div class="profile-bg-layer" style="background-image:url('${escapeHtml(profile.background)}'); filter: blur(${profile.bgBlur || 0}px); transform: scale(${profile.bgBlur ? 1.05 : 1});"></div>
        <div class="profile-bg-overlay" style="background:rgba(5, 5, 10, ${dimAlpha})"></div>
      ` : ''}

      ${profile.effect && profile.effect !== 'none' ? `<canvas class="profile-canvas" data-effect="${escapeHtml(profile.effect)}"></canvas>` : ''}

      ${showEnter ? `
        <div class="enter-overlay" id="enter-overlay">
          <div class="enter-text">${escapeHtml(profile.enterText || 'click to enter...')}</div>
        </div>
      ` : ''}

      ${!embedded ? `
        <button class="profile-audio-pill" data-action="toggle-audio" title="Toggle Audio">
          ${synth.isPlaying ? icon('volume') : icon('mute')}
        </button>
        <div class="profile-top-right">
          <button class="profile-glass-btn" data-nav="/dashboard">${icon('sliders')} Edit</button>
          <button class="profile-glass-btn" data-nav="/">HUH</button>
        </div>
      ` : ''}

      <main class="guns-card" style="background:${cardBg}; border:${cardBorder}; ${cardBlur}">
        <img
          src="${escapeHtml(profile.avatar)}"
          alt="${escapeHtml(profile.displayName)}"
          class="guns-avatar ${profile.avatarShape === 'square' ? 'square' : ''}"
        />

        <h1 class="guns-username glow">${escapeHtml(profile.displayName || profile.username)}</h1>

        ${activeBadges.length ? `
          <div class="guns-badges">
            ${activeBadges.map((b) => `<span title="${escapeHtml(b.label)}" style="color:${escapeHtml(accent)}">${icon(b.icon)}</span>`).join('')}
          </div>
        ` : ''}

        ${profile.bio ? `<p class="guns-bio">${escapeHtml(profile.bio)}</p>` : ''}

        ${profile.connections?.discord?.connected && profile.connections?.discord?.showWidget ? `
          <div class="guns-discord-card">
            ${profile.connections.discord.banner ? `<div class="guns-discord-bg" style="background-image:url('${escapeHtml(profile.connections.discord.banner)}')"></div>` : ''}
            <div class="guns-discord-avatar-wrap">
              <img src="${escapeHtml(profile.avatar)}" alt="Discord" />
              <span class="guns-status-dot ${escapeHtml(profile.connections.discord.status || 'online')}"></span>
            </div>
            <div class="guns-discord-text">
              <div class="guns-discord-top">
                <strong>${escapeHtml(profile.connections.discord.handle)}</strong>
                ${profile.connections.discord.tag ? `<span class="guns-discord-tag">${escapeHtml(profile.connections.discord.tag)}</span>` : ''}
              </div>
              <div class="guns-discord-sub">${escapeHtml(profile.connections.discord.activity || 'online')}</div>
            </div>
          </div>
        ` : ''}

        ${enabledSocials.length ? `
          <div class="guns-socials">
            ${enabledSocials.map((s) => `
              <a class="guns-social-icon" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(s.platform)}">
                ${icon(s.platform)}
              </a>
            `).join('')}
          </div>
        ` : ''}

        ${enabledLinks.length ? `
          <div class="guns-links">
            ${enabledLinks.map((lnk) => `
              <a class="guns-link-pill" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">
                <span style="color:${escapeHtml(accent)}">${icon(lnk.icon || 'link')}</span>
                <div style="flex:1;min-width:0">
                  <strong>${escapeHtml(lnk.title)}</strong>
                  ${lnk.subtitle ? `<small>${escapeHtml(lnk.subtitle)}</small>` : ''}
                </div>
                <span style="opacity:0.45">${icon('external')}</span>
              </a>
            `).join('')}
          </div>
        ` : ''}

        ${profile.showViews ? `
          <div class="guns-views-row">
            ${icon('eye')}
            <span>${(profile.views || 0).toLocaleString()}</span>
          </div>
        ` : ''}
      </main>

      ${!embedded ? `
        <div class="guns-claim-pill" id="claim-promo-pill">
          <div class="guns-claim-pill-main" data-nav="/dashboard">
            <span class="nav-brand-dot" style="width:26px;height:26px;font-size:12px">H</span>
            <div style="text-align:left">
              <strong>huh.lol/you</strong>
              <small>Claim your free profile</small>
            </div>
          </div>
          <button class="guns-claim-close" id="close-promo-pill" aria-label="Close">×</button>
        </div>
      ` : ''}
    </div>
  `;
}

export function hydrateProfileView(container, profile, { embedded = false } = {}) {
  cleanupProfileEffects();

  // Particle Canvas (stars / snow / rain)
  const canvas = container.querySelector('.profile-canvas');
  if (canvas) {
    const effect = canvas.dataset.effect;
    const ctx = canvas.getContext('2d');
    const accent = profile.accent || '#ffffff';

    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;

    const count = embedded ? 28 : 55;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: effect === 'rain' ? 2 : Math.random() > 0.65 ? 3 : 2,
      speedY: effect === 'rain' ? 4.5 + Math.random() * 4 : effect === 'snow' ? 0.5 + Math.random() * 1.1 : 0,
      speedX: effect === 'snow' ? (Math.random() - 0.5) * 0.5 : 0,
      phase: Math.random() * Math.PI * 2,
    }));

    const loop = () => {
      if (!document.body.contains(canvas)) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = effect === 'stars' ? '#ffffff' : accent;

      for (const p of particles) {
        if (effect === 'stars') {
          p.phase += 0.035;
          ctx.globalAlpha = 0.15 + 0.7 * Math.abs(Math.sin(p.phase));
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
          ctx.globalAlpha = 0.35;
          ctx.fillRect(Math.floor(p.x), Math.floor(p.y), 2, 10);
        }
      }
      ctx.globalAlpha = 1;
      activeRaf = requestAnimationFrame(loop);
    };
    loop();
  }

  // Click to Enter Splash
  const overlay = container.querySelector('#enter-overlay');
  if (overlay) {
    overlay.addEventListener('click', () => {
      overlay.classList.add('hidden');
      setTimeout(() => overlay.remove(), 460);
      synth.setVolume((profile.audioVolume ?? 35) / 100);
      synth.setTrack(profile.trackId, profile.customAudioUrl);
      if (profile.autoplayAudio) synth.play();
    });
  }

  // Audio Mute/Play Pill
  const audioBtn = container.querySelector('[data-action="toggle-audio"]');
  if (audioBtn) {
    const sync = (playing) => {
      if (!document.body.contains(audioBtn)) return;
      audioBtn.innerHTML = playing ? icon('volume') : icon('mute');
    };
    audioBtn.addEventListener('click', () => {
      synth.setVolume((profile.audioVolume ?? 35) / 100);
      if (synth.currentTrack?.id !== profile.trackId || synth.customUrl !== (profile.customAudioUrl || '')) {
        synth.setTrack(profile.trackId, profile.customAudioUrl);
      }
      synth.toggle();
      sync(synth.isPlaying);
    });
    synth.onChange(sync);
  }

  // Dismiss bottom claim pill
  container.querySelector('#close-promo-pill')?.addEventListener('click', () => {
    container.querySelector('#claim-promo-pill')?.remove();
  });
}
