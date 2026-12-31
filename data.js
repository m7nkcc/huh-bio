// HUH Vibrant Pixel Data Store, Default Profiles & Catalogs

export const AVATAR_CATALOG = [
  { id: 'anime', label: 'Twilight', src: './assets/avatar-anime.jpg' },
  { id: 'cybercat', label: 'Neon Cat', src: './assets/avatar-cybercat.jpg' },
  { id: 'stamp', label: 'Sparkle GIF', src: './assets/avatar-stamp.gif' },
  { id: 'hoodie', label: 'Lo-Fi Boy', src: './assets/avatar-hoodie.jpg' },
  { id: 'ghost', label: 'Sleepy Ghost', src: './assets/avatar-ghost.jpg' },
  { id: 'cat', label: 'Mono Cat', src: './assets/avatar-cat.jpg' },
];

export const BG_CATALOG = [
  { id: 'pure', label: 'Pure Black', src: '' },
  { id: 'sky', label: 'Pixel Sunset', src: './assets/hero-sky.jpg' },
  { id: 'neon', label: 'Neon City', src: './assets/bg-neon-city.jpg' },
  { id: 'sakura', label: 'Sakura Night', src: './assets/bg-sakura.jpg' },
  { id: 'rooftop', label: 'Moon Rooftop', src: './assets/bg-rooftop.jpg' },
  { id: 'train', label: 'Night Train', src: './assets/bg-train.jpg' },
];

export const ACCENT_COLORS = [
  { id: 'white', label: 'White Glow', value: '#ffffff' },
  { id: 'purple', label: 'Violet', value: '#a259ff' },
  { id: 'pink', label: 'Neon Pink', value: '#ff4d8d' },
  { id: 'cyan', label: 'Sky Cyan', value: '#38c7ff' },
  { id: 'gold', label: 'Pixel Gold', value: '#ffd24c' },
  { id: 'mint', label: 'Mint', value: '#3dffb2' },
];

export const BADGE_CATALOG = [
  { id: 'verified', label: 'Verified', icon: 'check' },
  { id: 'og', label: 'OG', icon: 'crown' },
  { id: 'dev', label: 'Dev', icon: 'code' },
  { id: 'music', label: 'Music', icon: 'music' },
  { id: 'gamer', label: 'Gamer', icon: 'gamepad' },
  { id: 'supporter', label: 'VIP', icon: 'heart' },
];

export const SOCIAL_PLATFORMS = [
  { id: 'spotify', label: 'Spotify', icon: 'spotify', placeholder: 'https://open.spotify.com' },
  { id: 'discord', label: 'Discord', icon: 'discord', placeholder: 'https://discord.gg/huh' },
  { id: 'instagram', label: 'Instagram', icon: 'instagram', placeholder: 'https://instagram.com' },
  { id: 'github', label: 'GitHub', icon: 'github', placeholder: 'https://github.com' },
  { id: 'twitter', label: 'X / Twitter', icon: 'twitter', placeholder: 'https://x.com' },
  { id: 'youtube', label: 'YouTube', icon: 'youtube', placeholder: 'https://youtube.com' },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok', placeholder: 'https://tiktok.com' },
  { id: 'steam', label: 'Steam', icon: 'steam', placeholder: 'https://steamcommunity.com' },
];

export const DEFAULT_PROFILE = {
  username: 'm7nk',
  displayName: 'm7nk',
  bio: 'XxX',
  avatar: './assets/avatar-anime.jpg',
  avatarShape: 'circle', // circle | square
  badges: [],
  views: 61,
  accent: '#ffffff',
  background: '', // pure dark guns.lol default, or any pixel scene
  bgBlur: 2,
  bgDim: 48,
  cardOpacity: 0, // 0 = clean floating guns.lol look!
  effect: 'stars', // none | stars | snow | rain
  enterScreen: true,
  enterText: 'click to enter...',
  showViews: true,
  autoplayAudio: true,
  trackId: 'midnight-rooftop',
  customAudioUrl: '',
  audioVolume: 35,
  connections: {
    discord: {
      connected: true,
      handle: 'Oi_f',
      tag: '🦋 Vibe',
      status: 'offline', // online | idle | dnd | offline
      activity: 'last seen 9 minutes ago',
      banner: './assets/bg-neon-city.jpg',
      showWidget: true,
    },
    google: { connected: true, email: 'm7nk@gmail.com' },
    email: { connected: false, address: '' },
  },
  socials: [
    { platform: 'spotify', url: 'https://open.spotify.com', enabled: true },
    { platform: 'discord', url: 'https://discord.gg/huh', enabled: true },
    { platform: 'instagram', url: 'https://instagram.com', enabled: true },
    { platform: 'github', url: 'https://github.com/m7nkcc', enabled: false },
    { platform: 'twitter', url: 'https://x.com', enabled: false },
    { platform: 'youtube', url: 'https://youtube.com', enabled: false },
  ],
  links: [],
};

export const SHOWCASE_PROFILES = {
  m7nk: DEFAULT_PROFILE,
  mira: {
    ...DEFAULT_PROFILE,
    username: 'mira',
    displayName: 'mira',
    bio: 'pixel dreams & sakura nights',
    avatar: './assets/avatar-stamp.gif',
    badges: ['verified', 'supporter'],
    views: 2194,
    accent: '#ff4d8d',
    background: './assets/bg-sakura.jpg',
    bgBlur: 1,
    bgDim: 42,
    cardOpacity: 24,
    effect: 'snow',
    trackId: 'rain-on-crt',
    connections: {
      ...DEFAULT_PROFILE.connections,
      discord: {
        connected: true,
        handle: 'mira.px',
        tag: '✨ Art',
        status: 'online',
        activity: 'Drawing in Aseprite',
        banner: './assets/bg-sakura.jpg',
        showWidget: true,
      },
    },
    socials: [
      { platform: 'instagram', url: 'https://instagram.com', enabled: true },
      { platform: 'discord', url: 'https://discord.gg/huh', enabled: true },
      { platform: 'spotify', url: 'https://open.spotify.com', enabled: true },
      { platform: 'twitter', url: 'https://x.com', enabled: true },
    ],
    links: [
      { id: 'm1', title: 'My Portfolio', subtitle: 'Pixel art & UI work', url: 'https://m7nkcc.github.io/huh-bio/', icon: 'sparkle', enabled: true },
    ],
  },
  zero: {
    ...DEFAULT_PROFILE,
    username: 'zero',
    displayName: 'zero',
    bio: 'huh on top // late night beats',
    avatar: './assets/avatar-cybercat.jpg',
    badges: ['og', 'music', 'gamer'],
    views: 4814,
    accent: '#38c7ff',
    background: './assets/bg-neon-city.jpg',
    bgBlur: 1,
    bgDim: 45,
    cardOpacity: 28,
    effect: 'rain',
    trackId: 'one-bit-dream',
    connections: {
      ...DEFAULT_PROFILE.connections,
      discord: {
        connected: true,
        handle: 'zero_00',
        tag: '⚡ Dev',
        status: 'dnd',
        activity: 'Listening to 1-Bit Dream',
        banner: './assets/hero-sky.jpg',
        showWidget: true,
      },
    },
    socials: [
      { platform: 'discord', url: 'https://discord.gg/huh', enabled: true },
      { platform: 'github', url: 'https://github.com', enabled: true },
      { platform: 'spotify', url: 'https://open.spotify.com', enabled: true },
      { platform: 'steam', url: 'https://store.steampowered.com', enabled: true },
    ],
    links: [
      { id: 'z1', title: 'Discord Server', subtitle: 'Join the community', url: 'https://discord.gg/huh', icon: 'discord', enabled: true },
    ],
  },
};

const STORAGE_KEY = 'huh_profile_v2';
const AUTH_KEY = 'huh_auth_v2';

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
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(profile)); } catch {}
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
  try { localStorage.setItem(AUTH_KEY, JSON.stringify(auth)); } catch {}
}
