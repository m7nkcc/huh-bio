// HUH v3 Data Store — Character Configs, CRT Screen Presets, Uploaded CD Audio & Showcase Profiles
import { DEFAULT_AVATAR_CONFIG } from './avatar-engine.js';

export const CRT_COLORS = [
  { id: 'amber', name: 'Nokia Amber', hex: '#ffaa14', bg: 'radial-gradient(circle at 50% 45%, #ffcc33 0%, #ff9900 72%, #d96b00 100%)', ink: '#161108' },
  { id: 'green', name: 'GameBoy Lime', hex: '#88d640', bg: 'radial-gradient(circle at 50% 45%, #b5f065 0%, #74bd33 75%, #467a19 100%)', ink: '#0f1c08' },
  { id: 'cyan', name: 'Cyber Cyan', hex: '#28d7ff', bg: 'radial-gradient(circle at 50% 45%, #6ee7ff 0%, #10b6e8 75%, #076c94 100%)', ink: '#05151f' },
  { id: 'pink', name: 'Y2K Pink', hex: '#ff5ea8', bg: 'radial-gradient(circle at 50% 45%, #ff94c7 0%, #f0388b 75%, #9e1455 100%)', ink: '#1f0613' },
  { id: 'violet', name: 'Night Violet', hex: '#a86bff', bg: 'radial-gradient(circle at 50% 45%, #c79cff 0%, #8238f0 75%, #471499 100%)', ink: '#120624' },
  { id: 'silver', name: 'Classic Mono', hex: '#e2e8f0', bg: 'radial-gradient(circle at 50% 45%, #f1f5f9 0%, #cbd5e1 75%, #94a3b8 100%)', ink: '#0f172a' },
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
  username: 'morish',
  displayName: 'Morish',
  bio: 'streetwear pixel world // late night beats & 2026 drops',
  views: 1420,
  crtTheme: 'amber', // amber | green | cyan | pink | violet | silver
  crtAvatarMode: 'amber', // amber (photo-1 monochrome CRT) | color (full color pixel)
  enterScreen: true,
  enterText: 'click to enter...',
  autoplayAudio: true,
  trackId: 'midnight-rooftop',
  customAudioUrl: '',
  customTrackTitle: '',
  audioVolume: 40,
  avatarConfig: {
    ...DEFAULT_AVATAR_CONFIG,
    skin: 2,
    hair: 0, // Curly Afro (like Morish photo-1!)
    hairColor: 0,
    face: 1, // Stache + Goatee (like Morish photo-1!)
    eyes: 1,
    top: 0, // Graphic Flame Crew (like photo-4!)
    pants: 0, // Flame Baggy Jeans Ice
    shoes: 0, // Adidas Superstar Blk/Wht
    chain: 1, // Gold Rosary
    watch: 1, // Gold Watch
  },
  connections: {
    discord: {
      connected: true,
      handle: 'Oi_f',
      tag: '🦋 Vibe',
      status: 'online',
      activity: 'listening to HUH CD // 02:14',
      showWidget: true,
    },
    google: { connected: true, email: 'morish@gmail.com' },
    email: { connected: false, address: '' },
  },
  socials: [
    { platform: 'spotify', url: 'https://open.spotify.com', enabled: true },
    { platform: 'discord', url: 'https://discord.gg/huh', enabled: true },
    { platform: 'instagram', url: 'https://instagram.com', enabled: true },
    { platform: 'tiktok', url: 'https://tiktok.com', enabled: true },
  ],
  links: [
    { id: 'l1', title: 'WayHard Archive', url: 'https://m7nkcc.github.io/huh-bio/', icon: 'sparkle', enabled: true },
    { id: 'l2', title: 'Midnight Playlist', url: 'https://open.spotify.com', icon: 'music', enabled: true },
    { id: 'l3', title: 'Discord Server', url: 'https://discord.gg/huh', icon: 'discord', enabled: true },
  ],
};

export const SHOWCASE_PROFILES = {
  morish: DEFAULT_PROFILE,
  bohemian: {
    ...DEFAULT_PROFILE,
    username: 'bohemian',
    displayName: 'BOHEMIAN',
    bio: 'streetwear curator · flame denim & 90s retro',
    views: 4814,
    crtTheme: 'silver',
    crtAvatarMode: 'color',
    trackId: 'one-bit-dream',
    avatarConfig: {
      ...DEFAULT_AVATAR_CONFIG,
      skin: 4,
      hair: 1, // Short Dreads (photo-4!)
      hairColor: 0,
      face: 0,
      eyes: 2,
      top: 0, // Graphic Crew (photo-4!)
      pants: 0, // Flame Baggy Jeans (photo-4!)
      shoes: 0, // Superstar (photo-4!)
      chain: 1,
      watch: 1,
    },
    connections: {
      ...DEFAULT_PROFILE.connections,
      discord: { connected: true, handle: 'bohemian.jta', tag: '🔥 FIT', status: 'online', activity: 'Styling Streetwear', showWidget: true },
    },
  },
  mira: {
    ...DEFAULT_PROFILE,
    username: 'mira',
    displayName: 'MIRA',
    bio: 'y2k pixel girl // pink chrome & night beats',
    views: 8920,
    crtTheme: 'pink',
    crtAvatarMode: 'color',
    trackId: 'rain-on-crt',
    avatarConfig: {
      ...DEFAULT_AVATAR_CONFIG,
      skin: 1,
      hair: 13, // Twin Buns (G)
      hairColor: 6, // Neon Pink
      face: 3, // Blush + Freckles
      eyes: 8, // Cat Eye (G)
      top: 46, // Diesel Oval-D Crop Pink
      pants: 25, // Plaid Skater Skirt Pink (G)
      shoes: 29, // Y2K Platform Boots (G)
      chain: 4, // Pearl Necklace
      eyewear: 4, // Pink Cyber Shades
      watch: 4,
    },
    connections: {
      ...DEFAULT_PROFILE.connections,
      discord: { connected: true, handle: 'mira.y2k', tag: '✨ Y2K', status: 'online', activity: 'Playing 1-Bit Dream', showWidget: true },
    },
  },
};

const STORAGE_KEY = 'huh_profile_v3';
const AUTH_KEY = 'huh_auth_v3';

export function loadUserProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROFILE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_PROFILE),
      ...parsed,
      avatarConfig: { ...DEFAULT_AVATAR_CONFIG, ...(parsed.avatarConfig || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_PROFILE);
  }
}

export function saveUserProfile(profile) {
  try {
    // Avoid exceeding localStorage quota if a huge audio dataURL is stored; keep session audio in memory
    const copy = structuredClone(profile);
    if (copy.customAudioUrl && copy.customAudioUrl.startsWith('data:audio') && copy.customAudioUrl.length > 2_000_000) {
      copy.customAudioUrl = '';
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
  } catch {}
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
