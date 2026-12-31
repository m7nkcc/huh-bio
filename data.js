// HUH Data Store, Default Profiles, Presets & Catalogs

export const AVATAR_CATALOG = [
  { id: 'hoodie', label: 'Hoodie', src: './assets/avatar-hoodie.jpg' },
  { id: 'stamp', label: 'Sparkle GIF', src: './assets/avatar-stamp.gif' },
  { id: 'cat', label: 'Cool Cat', src: './assets/avatar-cat.jpg' },
  { id: 'ghost', label: 'Sleepy Ghost', src: './assets/avatar-ghost.jpg' },
];

export const BG_CATALOG = [
  { id: 'rooftop', label: 'Rooftop', src: './assets/bg-rooftop.jpg' },
  { id: 'room', label: 'CRT Rain', src: './assets/bg-room.jpg' },
  { id: 'train', label: 'Midnight Train', src: './assets/bg-train.jpg' },
  { id: 'pure', label: 'Pure Void', src: '' },
  { id: 'dots', label: 'Pixel Dots', src: 'pattern:dots' },
  { id: 'grid', label: 'Mono Grid', src: 'pattern:grid' },
];

export const BADGE_CATALOG = [
  { id: 'verified', label: 'Verified', icon: 'check' },
  { id: 'og', label: 'OG Member', icon: 'crown' },
  { id: 'dev', label: 'Developer', icon: 'code' },
  { id: 'artist', label: 'Pixel Artist', icon: 'sparkle' },
  { id: 'music', label: 'Audio Lover', icon: 'music' },
  { id: 'gamer', label: 'Gamer', icon: 'gamepad' },
  { id: 'staff', label: 'HUH Staff', icon: 'shield' },
  { id: 'supporter', label: 'Supporter', icon: 'heart' },
];

export const SOCIAL_PLATFORMS = [
  { id: 'discord', label: 'Discord', icon: 'discord', placeholder: 'discord.gg/huh' },
  { id: 'github', label: 'GitHub', icon: 'github', placeholder: 'https://github.com/username' },
  { id: 'twitter', label: 'X / Twitter', icon: 'twitter', placeholder: 'https://x.com/username' },
  { id: 'instagram', label: 'Instagram', icon: 'instagram', placeholder: 'https://instagram.com/username' },
  { id: 'youtube', label: 'YouTube', icon: 'youtube', placeholder: 'https://youtube.com/@username' },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok', placeholder: 'https://tiktok.com/@username' },
  { id: 'spotify', label: 'Spotify', icon: 'spotify', placeholder: 'https://open.spotify.com/user/...' },
  { id: 'twitch', label: 'Twitch', icon: 'twitch', placeholder: 'https://twitch.tv/username' },
  { id: 'steam', label: 'Steam', icon: 'steam', placeholder: 'https://steamcommunity.com/id/...' },
  { id: 'telegram', label: 'Telegram', icon: 'telegram', placeholder: 'https://t.me/username' },
  { id: 'mail', label: 'Email', icon: 'mail', placeholder: 'mailto:hello@huh.lol' },
];

export const FONTS = [
  { id: 'pixel', label: 'Silkscreen', css: "'Silkscreen', 'IBM Plex Sans Arabic', monospace" },
  { id: 'display', label: 'Pixelify Sans', css: "'Pixelify Sans', 'IBM Plex Sans Arabic', sans-serif" },
  { id: 'vt', label: 'VT323 CRT', css: "'VT323', 'IBM Plex Sans Arabic', monospace" },
  { id: 'mono', label: 'JetBrains Mono', css: "'JetBrains Mono', 'IBM Plex Sans Arabic', monospace" },
];

export const TEMPLATES = [
  {
    id: 'midnight-rooftop',
    name: 'Midnight Rooftop',
    desc: 'Calm moonlit skyline, stamp avatar, twinkling stars, lo-fi synth.',
    patch: {
      theme: 'obsidian',
      background: './assets/bg-rooftop.jpg',
      bgBlur: 2,
      bgDim: 55,
      cardOpacity: 82,
      cardBorder: 'pixel',
      cardLayout: 'classic',
      avatarFrame: 'stamp',
      font: 'pixel',
      effect: 'stars',
      scanlines: true,
      nameEffect: 'glow',
      typewriter: true,
      trackId: 'midnight-rooftop',
    },
  },
  {
    id: 'crt-rain',
    name: 'Rainy CRT Desk',
    desc: 'Quiet rainy window, pixel rain canvas, retro double border.',
    patch: {
      theme: 'obsidian',
      background: './assets/bg-room.jpg',
      bgBlur: 1,
      bgDim: 48,
      cardOpacity: 78,
      cardBorder: 'double',
      cardLayout: 'split',
      avatarFrame: 'pixel',
      font: 'vt',
      effect: 'rain',
      scanlines: true,
      nameEffect: 'none',
      typewriter: true,
      trackId: 'rain-on-crt',
    },
  },
  {
    id: 'paper-mono',
    name: '1-Bit Paper (Light)',
    desc: 'Clean inverted off-white paper aesthetic with crisp black ink pixels.',
    patch: {
      theme: 'paper',
      background: 'pattern:dots',
      bgBlur: 0,
      bgDim: 0,
      cardOpacity: 95,
      cardBorder: 'pixel',
      cardLayout: 'classic',
      avatarFrame: 'brackets',
      font: 'display',
      effect: 'none',
      scanlines: false,
      nameEffect: 'none',
      typewriter: false,
      trackId: 'one-bit-dream',
    },
  },
  {
    id: 'midnight-train',
    name: 'Quiet Subway',
    desc: 'Passing city lights, compact card, pixel snow, glitch title.',
    patch: {
      theme: 'obsidian',
      background: './assets/bg-train.jpg',
      bgBlur: 3,
      bgDim: 58,
      cardOpacity: 80,
      cardBorder: 'dashed',
      cardLayout: 'compact',
      avatarFrame: 'stamp',
      font: 'mono',
      effect: 'snow',
      scanlines: false,
      nameEffect: 'glitch',
      typewriter: true,
      trackId: 'quiet-subway',
    },
  },
  {
    id: 'pure-void',
    name: 'Pure Minimal Void',
    desc: 'Ultra-calm pure black void, crisp minimal frame, zero distractions.',
    patch: {
      theme: 'highcontrast',
      background: '',
      bgBlur: 0,
      bgDim: 0,
      cardOpacity: 92,
      cardBorder: 'minimal',
      cardLayout: 'wide',
      avatarFrame: 'circle',
      font: 'pixel',
      effect: 'none',
      scanlines: false,
      nameEffect: 'none',
      typewriter: false,
      trackId: 'rain-on-crt',
    },
  },
];

export const DEFAULT_PROFILE = {
  username: 'kael',
  displayName: 'KAEL',
  bio: 'building quiet monochrome corners on the internet // pixel ui & late night beats',
  location: 'Cairo, EG',
  tag: 'Designer & Dev',
  avatar: './assets/avatar-hoodie.jpg',
  avatarFrame: 'stamp',
  badges: ['verified', 'og', 'dev', 'music'],
  views: 1428,
  theme: 'obsidian', // obsidian | paper | highcontrast
  background: './assets/bg-rooftop.jpg',
  bgBlur: 2,
  bgDim: 54,
  cardOpacity: 82,
  cardBorder: 'pixel', // pixel | double | dashed | minimal
  cardLayout: 'classic', // classic | split | compact | wide
  font: 'pixel',
  effect: 'stars', // none | stars | snow | rain
  scanlines: true,
  nameEffect: 'glow', // none | glow | glitch
  typewriter: true,
  cursor: 'pixel', // default | pixel | crosshair
  enterScreen: true,
  enterText: '[ click to enter ]',
  showViews: true,
  showAudioPlayer: true,
  autoplayAudio: true,
  trackId: 'midnight-rooftop',
  customAudioUrl: '',
  customTrackTitle: '',
  audioVolume: 35,
  connections: {
    discord: {
      connected: true,
      handle: 'kael.px',
      status: 'online',
      activity: 'Designing in monochrome // 02:14',
      showWidget: true,
    },
    google: {
      connected: true,
      email: 'kael@gmail.com',
    },
    email: {
      connected: true,
      address: 'hello@huh.lol',
    },
  },
  socials: [
    { platform: 'discord', url: 'https://discord.gg/huh', enabled: true },
    { platform: 'github', url: 'https://github.com/kael', enabled: true },
    { platform: 'twitter', url: 'https://x.com/kael', enabled: true },
    { platform: 'instagram', url: 'https://instagram.com/kael', enabled: true },
    { platform: 'spotify', url: 'https://open.spotify.com', enabled: true },
    { platform: 'youtube', url: 'https://youtube.com', enabled: false },
  ],
  links: [
    { id: 'l1', title: 'Portfolio & Pixel Works', subtitle: 'Selected monochrome interfaces & shaders', url: 'https://huh.lol/@kael', icon: 'sparkle', clicks: 412, enabled: true },
    { id: 'l2', title: 'Midnight Lo-Fi Playlist', subtitle: '24/7 calm 8-bit & ambient beats', url: 'https://open.spotify.com', icon: 'music', clicks: 289, enabled: true },
    { id: 'l3', title: 'Join Our Discord', subtitle: 'Chill pixel UI & indie dev community', url: 'https://discord.gg/huh', icon: 'discord', clicks: 194, enabled: true },
    { id: 'l4', title: 'GitHub Open Source', subtitle: 'Tools, icons, and tiny experiments', url: 'https://github.com', icon: 'github', clicks: 138, enabled: true },
  ],
};

export const SHOWCASE_PROFILES = {
  kael: DEFAULT_PROFILE,
  mira: {
    ...DEFAULT_PROFILE,
    username: 'mira',
    displayName: 'mira.gif',
    bio: 'pixel illustrator & stamp collector — commissions open',
    location: 'Tokyo / Remote',
    tag: 'Pixel Artist',
    avatar: './assets/avatar-stamp.gif',
    avatarFrame: 'stamp',
    badges: ['verified', 'artist', 'supporter'],
    views: 8930,
    background: './assets/bg-room.jpg',
    bgBlur: 1,
    bgDim: 46,
    cardBorder: 'double',
    cardLayout: 'split',
    font: 'display',
    effect: 'rain',
    nameEffect: 'none',
    trackId: 'rain-on-crt',
    connections: {
      ...DEFAULT_PROFILE.connections,
      discord: { connected: true, handle: 'mira#1024', status: 'online', activity: 'Drawing in Aseprite', showWidget: true },
    },
    links: [
      { id: 'm1', title: 'Pixel Stamp Pack Vol. 4', subtitle: 'Free 1-bit icons & borders', url: 'https://huh.lol/@mira', icon: 'star', clicks: 1204, enabled: true },
      { id: 'm2', title: 'Commission Sheet', subtitle: 'Avatars, banners & custom UI', url: 'https://huh.lol/@mira', icon: 'mail', clicks: 642, enabled: true },
      { id: 'm3', title: 'Instagram Archive', subtitle: 'Daily monochrome sketches', url: 'https://instagram.com', icon: 'instagram', clicks: 511, enabled: true },
    ],
  },
  zero: {
    ...DEFAULT_PROFILE,
    username: 'zero',
    displayName: 'ZERO_00',
    bio: 'late night train rides // sound design & minimal code',
    location: 'Nowhere',
    tag: 'Producer',
    avatar: './assets/avatar-cat.jpg',
    avatarFrame: 'brackets',
    badges: ['og', 'music', 'gamer'],
    views: 4210,
    theme: 'obsidian',
    background: './assets/bg-train.jpg',
    bgBlur: 2,
    bgDim: 52,
    cardBorder: 'dashed',
    cardLayout: 'compact',
    font: 'mono',
    effect: 'snow',
    nameEffect: 'glitch',
    trackId: 'quiet-subway',
    connections: {
      ...DEFAULT_PROFILE.connections,
      discord: { connected: true, handle: 'zero_00', status: 'online', activity: 'Listening to 1-Bit Dream', showWidget: true },
    },
    links: [
      { id: 'z1', title: 'Beat Tape 03 (Stream)', subtitle: 'Calm chiptune & dusty drums', url: 'https://open.spotify.com', icon: 'music', clicks: 840, enabled: true },
      { id: 'z2', title: 'Steam Profile', subtitle: 'Hollow Knight / Celeste / Indie', url: 'https://store.steampowered.com', icon: 'steam', clicks: 312, enabled: true },
    ],
  },
};

const STORAGE_KEY = 'huh_profile_v1';
const AUTH_KEY = 'huh_auth_v1';

export function loadUserProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROFILE);
    return { ...structuredClone(DEFAULT_PROFILE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_PROFILE);
  }
}

export function saveUserProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore quota errors
  }
}

export function loadAuthState() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return { loggedIn: false, provider: null };
    return JSON.parse(raw);
  } catch {
    return { loggedIn: false, provider: null };
  }
}

export function saveAuthState(auth) {
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  } catch {
    // ignore
  }
}
