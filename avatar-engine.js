// ============================================================================
// HUH Procedural Pixel Streetwear Character Engine
// 50 Hairstyles | 50 Face Styles | 24 Eyes | 60 Streetwear Tops (Boys & Girls)
// 30 Streetwear Pants | 30 Global Brand Sneakers | 24 Accessories
// Renders: Full-Body Sprite, Close-Up Portrait (Full Color / Amber CRT / 2P),
//          and Individual Zoomed Item Callout Previews (photo-4.jpg style!)
// ============================================================================

export const SKIN_TONES = [
  { id: 's1', name: 'Porcelain', base: '#fde2cf', shadow: '#dfb094', hi: '#fff1e6' },
  { id: 's2', name: 'Fair Peach', base: '#f5cfa8', shadow: '#d29e74', hi: '#ffe3c6' },
  { id: 's3', name: 'Warm Sand', base: '#e5b382', shadow: '#be8352', hi: '#f6cb9f' },
  { id: 's4', name: 'Olive Tan', base: '#d29b6b', shadow: '#a56e43', hi: '#e6b487' },
  { id: 's5', name: 'Golden Bronze', base: '#b87c4f', shadow: '#8a552e', hi: '#cf9366' },
  { id: 's6', name: 'Caramel', base: '#9b623b', shadow: '#704122', hi: '#b47950' },
  { id: 's7', name: 'Chestnut', base: '#764729', shadow: '#512d16', hi: '#915b38' },
  { id: 's8', name: 'Deep Espresso', base: '#522f1a', shadow: '#351c0d', hi: '#6d4126' },
];

export const HAIR_COLORS = [
  { id: 'hc1', name: 'Jet Black', base: '#1a1a22', hi: '#3a3a4a', shadow: '#0b0b10' },
  { id: 'hc2', name: 'Dark Brown', base: '#3d2518', hi: '#613e2a', shadow: '#22130b' },
  { id: 'hc3', name: 'Chestnut', base: '#6e3f24', hi: '#945a38', shadow: '#472512' },
  { id: 'hc4', name: 'Honey Blonde', base: '#e5b94c', hi: '#ffe082', shadow: '#b38422' },
  { id: 'hc5', name: 'Platinum', base: '#e8e8f0', hi: '#ffffff', shadow: '#b4b4c4' },
  { id: 'hc6', name: 'Crimson Red', base: '#c9263c', hi: '#ff5268', shadow: '#821222' },
  { id: 'hc7', name: 'Neon Pink', base: '#f04299', hi: '#ff85c2', shadow: '#a61c63' },
  { id: 'hc8', name: 'Electric Purple', base: '#7c3aed', hi: '#b185ff', shadow: '#4c1d95' },
  { id: 'hc9', name: 'Cyber Cyan', base: '#0ea5e9', hi: '#67e8f9', shadow: '#0369a1' },
  { id: 'hc10', name: 'Acid Lime', base: '#4ade80', hi: '#a7f3d0', shadow: '#166534' },
];

export const EYE_COLORS = [
  '#141418', '#4a2c18', '#2563eb', '#16a34a', '#9333ea', '#e11d48', '#d97706', '#06b6d4'
];

// 50 PIXEL HAIRSTYLES (Boys & Girls + Streetwear Headgear)
const HAIR_SHAPES = [
  'curly_fro', 'dreads_short', 'dreads_long', 'fluffy_fringe', 'buzz_cut',
  'taper_fade', 'wolf_cut', 'messy_anime', 'spiky_up', 'curtains_mid',
  'mullet_street', 'long_straight', 'long_wavy', 'twin_buns', 'high_ponytail',
  'bob_cut', 'hime_cut', 'braids_twin', 'cornrows', 'high_top',
  'undercut_slick', 'faux_hawk', 'side_sweep', 'shaggy_emo', 'beanie_camo',
  'beanie_black', 'beanie_dreads', 'fitted_cap', 'bucket_hat', 'bandana_locs',
  'space_buns_long', 'half_up', 'pixie_cut', 'curly_bobs', 'twist_out',
  'low_bun', 'pigtails', 'mohawk_punk', 'slick_back', 'layered_kpop',
  'headphones_fluffy', 'ski_mask', 'crown_waves', 'french_crop', 'bowl_y2k',
  'side_braid', 'fluffy_ears', 'long_dreads_tied', 'cap_backwards', 'halo_afro'
];

const HAIR_LABELS = [
  'Curly Afro', 'Short Dreads', 'Long Locs', 'Fluffy Fringe', 'Buzz Cut',
  'Taper Fade', 'Wolf Cut', 'Messy Anime', 'Spiky Anime', '90s Curtains',
  'Street Mullet', 'Long Straight (G)', 'Long Wavy (G)', 'Twin Buns (G)', 'High Ponytail (G)',
  'Sleek Bob (G)', 'Hime Cut (G)', 'Twin Braids (G)', 'Cornrows', 'High Top Fade',
  'Slick Undercut', 'Faux Hawk', 'Side Sweep', 'Y2K Shag', 'Camo Beanie',
  'Black Beanie', 'Beanie + Locs', 'NY Fitted Cap', 'Street Bucket Hat', 'Bandana + Locs',
  'Space Buns (G)', 'Half-Up Flow (G)', 'Pixie Cut (G)', 'Curly Bob (G)', 'Twist Out',
  'Low Bun', 'Y2K Pigtails (G)', 'Punk Mohawk', 'Slick Back', 'K-Pop Layered',
  'Fluffy + Phones', 'Ski Mask', '360 Waves', 'French Crop', 'Y2K Bowl',
  'Side Braid (G)', 'Cat-Ear Beanie', 'Tied Locs', 'Backwards Cap', 'Big Halo Fro'
];

export const HAIRSTYLES = HAIR_SHAPES.map((shape, i) => ({
  id: i,
  shape,
  name: HAIR_LABELS[i],
  gender: HAIR_LABELS[i].includes('(G)') ? 'girl' : 'unisex',
  stylePts: 2 + (i % 5),
}));

// 50 FACE STYLES (10 jaw/expression templates × 5 details = 50 distinct faces!)
const FACE_BASES = [
  'Sharp', 'Oval', 'Chiseled', 'Soft', 'Youth',
  'Round', 'V-Line', 'Classic', 'Stoic', 'Cute'
];
const FACE_EXTRAS = [
  { key: 'clean', label: 'Clean' },
  { key: 'morish', label: 'Stache + Goatee' },
  { key: 'beard', label: 'Full Beard' },
  { key: 'blush', label: 'Blush + Freckles' },
  { key: 'street', label: 'Band-Aid / Scar' },
];
const MOUTH_MODES = ['chill', 'smirk', 'smile', 'serious', 'grillz'];

export const FACE_STYLES = Array.from({ length: 50 }, (_, i) => {
  const b = Math.floor(i / 5);
  const e = i % 5;
  return {
    id: i,
    name: `${FACE_BASES[b]} · ${FACE_EXTRAS[e].label}`,
    jaw: b % 3, // 0=normal, 1=narrow, 2=wide
    extra: FACE_EXTRAS[e].key,
    mouth: MOUTH_MODES[(b + e) % MOUTH_MODES.length],
    brows: b % 4, // 0=normal, 1=thick, 2=arched, 3=focused
  };
});

// 24 EYE STYLES
const EYE_NAMES = [
  'Chill Standard', 'Sleepy Half-Lid', 'Sharp Anime', 'Wide Bright', 'Smug Focused',
  'Starry Sparkle', 'Wink Left', 'Closed Zen', 'Cat Eye (G)', 'Heavy Lashes (G)',
  'Bored Street', 'Cyber Glow', 'Pixel Dot', 'Tired Lo-Fi', 'Fierce',
  'Soft Cute', 'Side Glance', 'Upturned', 'Classic 8-Bit', 'Retro Arcade',
  'Demon Slit', 'X-Eyes Punk', 'Heart Eyes', 'Shadowed'
];
export const EYE_STYLES = EYE_NAMES.map((name, i) => ({ id: i, name }));

// 60 STREETWEAR TOPS (Global Brands Inspired — Boys & Girls!)
const TOP_SPECS = [
  // 1-15: Graphic Hoodies & Sweatshirts
  ['Graphic Flame Crew', 'Unisex', '#121218', '#ffffff', '#ffbe26', 'crew', 'portrait'],
  ['Supreme Box Logo Red', 'Unisex', '#d62828', '#ffffff', '#ffffff', 'hoodie', 'box'],
  ['Supreme Box Logo Black', 'Unisex', '#14141a', '#e62e2e', '#ffffff', 'hoodie', 'box'],
  ['Nike Tech Fleece Grey', 'Boys', '#b6bbc4', '#18181f', '#18181f', 'zip', 'tech'],
  ['Nike Tech Fleece Black', 'Boys', '#181820', '#3a3a48', '#ffffff', 'zip', 'tech'],
  ['Nike Tech Fleece Blue', 'Boys', '#1e40af', '#111827', '#93c5fd', 'zip', 'tech'],
  ['Stüssy 8-Ball Hoodie', 'Unisex', '#1c1917', '#ffffff', '#f59e0b', 'hoodie', 'ball8'],
  ['Chrome Hearts Cross Zip', 'Unisex', '#101014', '#e5e7eb', '#9ca3af', 'zip', 'cross'],
  ['Off-White Diag Hoodie', 'Unisex', '#16161c', '#ffffff', '#facc15', 'hoodie', 'diag'],
  ['BAPE Shark Camo Green', 'Boys', '#3f6212', '#1a2e05', '#ef4444', 'zip', 'camo'],
  ['BAPE Shark Camo Pink', 'Girls', '#ec4899', '#9d174d', '#ffffff', 'zip', 'camo'],
  ['BAPE Shark Camo Blue', 'Unisex', '#0284c7', '#1e3a8a', '#ffffff', 'zip', 'camo'],
  ['Essentials FOG Cream', 'Unisex', '#e7e2d5', '#292524', '#a8a29e', 'hoodie', 'word'],
  ['Essentials FOG Charcoal', 'Unisex', '#32343a', '#d4d4d8', '#18181b', 'hoodie', 'word'],
  ['Corteiz Alcatraz Hoodie', 'Boys', '#111827', '#ffffff', '#facc15', 'hoodie', 'ring'],
  // 16-30: Puffers, Bombers & Street Jackets
  ['North Face Nuptse Black', 'Unisex', '#17171c', '#2b2b36', '#ffffff', 'puffer', 'nuptse'],
  ['North Face Nuptse Red', 'Unisex', '#b91c1c', '#18181b', '#ffffff', 'puffer', 'nuptse'],
  ['North Face Nuptse Violet', 'Girls', '#7c3aed', '#1e1b4b', '#ffffff', 'puffer', 'nuptse'],
  ['Trapstar Irongate Puffer', 'Boys', '#0f172a', '#38bdf8', '#ffffff', 'puffer', 'stripe'],
  ['Adidas 3-Stripe Track Blk', 'Unisex', '#141419', '#ffffff', '#ffffff', 'zip', 'adidas'],
  ['Adidas 3-Stripe Track Red', 'Unisex', '#dc2626', '#ffffff', '#ffffff', 'zip', 'adidas'],
  ['Adidas 3-Stripe Track Sky', 'Girls', '#0ea5e9', '#ffffff', '#ffffff', 'zip', 'adidas'],
  ['Carhartt Detroit Tan', 'Boys', '#b47b44', '#452b15', '#f5e6d3', 'jacket', 'collar'],
  ['Carhartt Detroit Black', 'Boys', '#1c1c21', '#3b2b20', '#eab308', 'jacket', 'collar'],
  ['Varsity Bomber Green', 'Unisex', '#15803d', '#f5f0e1', '#facc15', 'varsity', 'letter'],
  ['Varsity Bomber Crimson', 'Unisex', '#991b1b', '#18181b', '#ffffff', 'varsity', 'letter'],
  ['Varsity Bomber Purple', 'Girls', '#6d28d9', '#fdf2f8', '#f472b6', 'varsity', 'letter'],
  ['Leather Moto Racer Blk', 'Unisex', '#18181c', '#ef4444', '#ffffff', 'jacket', 'racer'],
  ['Leather Moto Racer Pink', 'Girls', '#db2777', '#ffffff', '#18181b', 'jacket', 'racer'],
  ['Denim Trucker Vintage', 'Unisex', '#3b6ea5', '#6096cc', '#fbbf24', 'jacket', 'denim'],
  // 31-45: Oversized Tees & Street Jerseys
  ['Balenciaga Oversized Blk', 'Unisex', '#111116', '#ffffff', '#52525b', 'tee', 'word'],
  ['Balenciaga Oversized Wht', 'Unisex', '#f3f4f6', '#111116', '#9ca3af', 'tee', 'word'],
  ['Palace Tri-Ferg Tee', 'Boys', '#181822', '#22d3ee', '#ffffff', 'tee', 'tri'],
  ['Rick Owens Drkshdw Long', 'Unisex', '#0d0d11', '#d4d4d8', '#3f3f46', 'long', 'strap'],
  ['Y2K Cyber Star Tee Blk', 'Unisex', '#14141d', '#c084fc', '#38bdf8', 'tee', 'star'],
  ['Y2K Cyber Star Tee Wht', 'Unisex', '#f8fafc', '#111827', '#ec4899', 'tee', 'star'],
  ['Flame Sleeve Longsleeve', 'Unisex', '#121218', '#fb923c', '#facc15', 'long', 'flame'],
  ['Football Jersey #07 Blk', 'Boys', '#111827', '#ffffff', '#facc15', 'jersey', 'num'],
  ['Football Jersey #99 Pink', 'Girls', '#f472b6', '#ffffff', '#1f2937', 'jersey', 'num'],
  ['Football Jersey #10 Blue', 'Boys', '#1d4ed8', '#ffffff', '#38bdf8', 'jersey', 'num'],
  ['Vintage Rock Band Tee', 'Unisex', '#26262b', '#f43f5e', '#fde047', 'tee', 'skull'],
  ['Checkered Skater Flannel', 'Boys', '#b91c1c', '#18181b', '#ffffff', 'jacket', 'plaid'],
  ['Blue Grunge Flannel', 'Unisex', '#1d4ed8', '#0f172a', '#e2e8f0', 'jacket', 'plaid'],
  ['WayHard Script Tee', 'Unisex', '#27272e', '#e4e4e7', '#6366f1', 'tee', 'script'],
  ['Morish Clean Black Tee', 'Boys', '#1a1a20', '#2d2d36', '#ffffff', 'tee', 'plain'],
  // 46-60: Girls Streetwear Crops, Baby Tees & Y2K Fits
  ['Diesel Oval-D Crop Blk', 'Girls', '#14141a', '#e5e7eb', '#a1a1aa', 'crop', 'oval'],
  ['Diesel Oval-D Crop Pink', 'Girls', '#f472b6', '#ffffff', '#fbcfe8', 'crop', 'oval'],
  ['Diesel Oval-D Crop Red', 'Girls', '#e11d48', '#ffffff', '#fda4af', 'crop', 'oval'],
  ['Y2K Angel Baby Tee Wht', 'Girls', '#ffffff', '#ec4899', '#38bdf8', 'crop', 'star'],
  ['Y2K Angel Baby Tee Sky', 'Girls', '#7dd3fc', '#ffffff', '#1e3a8a', 'crop', 'star'],
  ['Cropped Zip Hoodie Grey', 'Girls', '#d1d5db', '#374151', '#ffffff', 'cropzip', 'zip'],
  ['Cropped Zip Hoodie Pink', 'Girls', '#f9a8d4', '#be185d', '#ffffff', 'cropzip', 'zip'],
  ['Cropped Zip Hoodie Blk', 'Girls', '#18181f', '#a855f7', '#ffffff', 'cropzip', 'zip'],
  ['Cropped Puffer Lilac', 'Girls', '#a78bfa', '#4c1d95', '#ffffff', 'croppuffer', 'nuptse'],
  ['Cropped Puffer White', 'Girls', '#f4f4f8', '#94a3b8', '#111827', 'croppuffer', 'nuptse'],
  ['Striped Knit Y2K Sweater', 'Girls', '#18181f', '#f43f5e', '#f8fafc', 'long', 'stripes'],
  ['Knit Cardigan Cream', 'Girls', '#f5ebd6', '#78350f', '#fbbf24', 'jacket', 'cardigan'],
  ['Mesh Cyber Longsleeve', 'Girls', '#1e1b4b', '#38bdf8', '#c084fc', 'crop', 'diag'],
  ['Oversized Street Hoodie Mint', 'Girls', '#34d399', '#064e3b', '#ffffff', 'hoodie', 'word'],
  ['Corset Street Top Blk', 'Girls', '#15151d', '#ec4899', '#ffffff', 'crop', 'cross'],
];

export const TOPS = TOP_SPECS.map((t, i) => ({
  id: i,
  name: t[0],
  gender: t[1],
  primary: t[2],
  secondary: t[3],
  accent: t[4],
  cut: t[5],
  graphic: t[6],
  stylePts: 3 + (i % 6),
}));

// 30 STREETWEAR PANTS & SKIRTS
const PANT_SPECS = [
  ['Flame Baggy Jeans Ice', '#8ec5e8', '#111116', 'baggy', 'flames'],
  ['Flame Baggy Jeans Blk', '#1b1b24', '#ef4444', 'baggy', 'flames'],
  ['Flame Baggy Jeans Pink', '#272734', '#f472b6', 'baggy', 'flames'],
  ['JNCO Wide Indigo Denim', '#2f528f', '#6488c4', 'baggy', 'stitch'],
  ['JNCO Wide Washed Grey', '#52525b', '#a1a1aa', 'baggy', 'stitch'],
  ['True Religion Stitch Blk', '#181820', '#ffffff', 'baggy', 'stitch'],
  ['True Religion Stitch Blue', '#3b6ea5', '#fde047', 'baggy', 'stitch'],
  ['Chrome Hearts Cross Denim', '#14141b', '#d4d4d8', 'wide', 'cross'],
  ['Cargo Parachute Black', '#1c1c24', '#3f3f46', 'cargo', 'pockets'],
  ['Cargo Parachute Olive', '#4d5d38', '#2a331d', 'cargo', 'pockets'],
  ['Cargo Parachute Cream', '#e5dcc5', '#a89f87', 'cargo', 'pockets'],
  ['Cargo Parachute Camo', '#3f5233', '#1c2416', 'cargo', 'camo'],
  ['Nike Tech Joggers Grey', '#a1a6b0', '#18181f', 'jogger', 'seam'],
  ['Nike Tech Joggers Black', '#181820', '#3f3f46', 'jogger', 'seam'],
  ['Adidas 3-Stripe Track Blk', '#141419', '#ffffff', 'wide', 'stripe'],
  ['Adidas 3-Stripe Track Red', '#b91c1c', '#ffffff', 'wide', 'stripe'],
  ['Ripped Distressed Blue', '#4b7eb3', '#e2e8f0', 'wide', 'ripped'],
  ['Ripped Distressed Black', '#1e1e26', '#71717a', 'wide', 'ripped'],
  ['Stacked Flare Denim', '#273c66', '#93c5fd', 'baggy', 'fade'],
  ['Leather Street Pants', '#121216', '#3f3f46', 'wide', 'shine'],
  ['WayHard Script Baggy', '#32323c', '#e4e4e7', 'baggy', 'script'],
  ['Carpenter Denim Brown', '#6b4c35', '#a17c5e', 'wide', 'pockets'],
  ['Heavy Grey Sweats', '#8e929b', '#52525b', 'baggy', 'plain'],
  ['Plaid Skater Skirt Red (G)', '#b91c1c', '#18181b', 'skirt', 'plaid'],
  ['Plaid Skater Skirt Grey (G)', '#64748b', '#0f172a', 'skirt', 'plaid'],
  ['Plaid Skater Skirt Pink (G)', '#ec4899', '#ffffff', 'skirt', 'plaid'],
  ['Pleated Y2K Mini Blk (G)', '#181820', '#a855f7', 'skirt', 'pleat'],
  ['Pleated Y2K Mini Wht (G)', '#f1f5f9', '#38bdf8', 'skirt', 'pleat'],
  ['Denim Mini Skirt (G)', '#3b6ea5', '#fbbf24', 'skirt', 'stitch'],
  ['Baggy Jorts Denim', '#4a77a8', '#1e3a5f', 'shorts', 'stitch'],
];

export const PANTS = PANT_SPECS.map((p, i) => ({
  id: i,
  name: p[0],
  primary: p[1],
  accent: p[2],
  cut: p[3],
  pattern: p[4],
}));

// 30 GLOBAL BRAND SNEAKERS & SHOES
const SHOE_SPECS = [
  ['Adidas Superstar Blk/Wht', '#18181f', '#ffffff', '#ffffff', 'low'],
  ['Adidas Superstar Wht/Blk', '#f8fafc', '#18181f', '#ffffff', 'low'],
  ['Nike Air Force 1 Triple Wht', '#f8fafc', '#e2e8f0', '#ffffff', 'low'],
  ['Nike Air Force 1 Triple Blk', '#18181f', '#2e2e38', '#111116', 'low'],
  ['Jordan 1 Chicago', '#dc2626', '#ffffff', '#111116', 'high'],
  ['Jordan 1 Travis Mocha', '#6b4c35', '#f8fafc', '#18181f', 'high'],
  ['Jordan 1 Panda', '#18181f', '#ffffff', '#ffffff', 'high'],
  ['Jordan 1 University Blue', '#38bdf8', '#ffffff', '#18181f', 'high'],
  ['Jordan 4 Black Cat', '#141419', '#272730', '#111116', 'chunky'],
  ['Jordan 4 Military Blue', '#f8fafc', '#2563eb', '#cbd5e1', 'chunky'],
  ['Jordan 4 Red Thunder', '#18181f', '#ef4444', '#18181f', 'chunky'],
  ['Nike Dunk Low Panda', '#18181f', '#ffffff', '#ffffff', 'low'],
  ['Nike Dunk Low Grey Fog', '#d4d4d8', '#ffffff', '#f4f4f5', 'low'],
  ['Nike Dunk Low Pink', '#f472b6', '#ffffff', '#fce7f3', 'low'],
  ['Adidas Samba OG White', '#f8fafc', '#18181f', '#b47b44', 'low'],
  ['Adidas Samba OG Black', '#18181f', '#ffffff', '#b47b44', 'low'],
  ['New Balance 550 Green', '#f8fafc', '#15803d', '#e2e8f0', 'chunky'],
  ['New Balance 2002R Grey', '#9ca3af', '#e5e7eb', '#52525b', 'chunky'],
  ['Rick Owens Ramones', '#121216', '#f8fafc', '#f8fafc', 'high'],
  ['Balenciaga Track Black', '#181820', '#52525b', '#a855f7', 'chunky'],
  ['Balenciaga 3XL Silver', '#cbd5e1', '#1e293b', '#38bdf8', 'chunky'],
  ['Vans Old Skool Classic', '#18181f', '#ffffff', '#ffffff', 'low'],
  ['Converse Chuck 70 Blk', '#18181f', '#f8fafc', '#ffffff', 'high'],
  ['Timberland 6" Wheat', '#c78b3b', '#45280e', '#8c5a1b', 'boot'],
  ['Yeezy 350 Zebra', '#f8fafc', '#18181f', '#ef4444', 'low'],
  ['Yeezy Foam Runner Bone', '#e7e2d5', '#c7c1b2', '#d6d0c0', 'chunky'],
  ['Salomon XT-6 Trail', '#1e293b', '#38bdf8', '#facc15', 'chunky'],
  ['Puma Suede Classic Red', '#dc2626', '#ffffff', '#ffffff', 'low'],
  ['Asics Gel-Kayano Chrome', '#e2e8f0', '#64748b', '#38bdf8', 'chunky'],
  ['Y2K Platform Boots (G)', '#14141a', '#ec4899', '#111116', 'boot'],
];

export const SHOES = SHOE_SPECS.map((s, i) => ({
  id: i,
  name: s[0],
  primary: s[1],
  secondary: s[2],
  sole: s[3],
  shape: s[4],
}));

// ACCESSORIES (Chains, Shades, Wristwatches, Inventory Props)
export const CHAINS = [
  { id: 0, name: 'None', color: '' },
  { id: 1, name: 'Gold Rosary Cross', color: '#facc15', style: 'rosary' },
  { id: 2, name: 'Cuban Link Gold', color: '#fbbf24', style: 'cuban' },
  { id: 3, name: 'Chrome Silver Chain', color: '#e2e8f0', style: 'cuban' },
  { id: 4, name: 'Y2K Pearl Necklace', color: '#f8fafc', style: 'pearl' },
  { id: 5, name: 'Spike Choker', color: '#18181f', style: 'choker' },
];

export const EYEWEAR = [
  { id: 0, name: 'None' },
  { id: 1, name: 'Y2K Rimless Shades', color: '#14141c', frame: '#cbd5e1' },
  { id: 2, name: 'Chrome Shield Visor', color: '#38bdf8', frame: '#e2e8f0' },
  { id: 3, name: 'Retro Round Blk', color: '#111116', frame: '#facc15' },
  { id: 4, name: 'Pink Cyber Shades', color: '#ec4899', frame: '#fbcfe8' },
  { id: 5, name: 'Pixel Deal-With-It', color: '#09090d', frame: '#ffffff' },
];

export const WATCHES = [
  { id: 0, name: 'None' },
  { id: 1, name: 'Gold Presidential', color: '#facc15', dial: '#f8fafc' },
  { id: 2, name: 'Silver Iced AP', color: '#e2e8f0', dial: '#38bdf8' },
  { id: 3, name: 'Retro Casio Black', color: '#18181f', dial: '#4ade80' },
  { id: 4, name: 'Chrome Bracelet', color: '#cbd5e1', dial: '#ec4899' },
];

export const DEFAULT_AVATAR_CONFIG = {
  skin: 2,
  hair: 1, // Short Dreads (like photo-4!)
  hairColor: 0,
  face: 1, // Stache + Goatee / Street
  eyes: 1,
  eyeColor: 0,
  top: 0, // Graphic Flame Crew (like photo-4!)
  pants: 0, // Flame Baggy Jeans Ice (like photo-4!)
  shoes: 0, // Adidas Superstar Blk/Wht (like photo-4!)
  chain: 1, // Gold Rosary Cross (like photo-4!)
  eyewear: 0,
  watch: 1, // Gold Presidential (like photo-4!)
  crtColor: '#ffaa14', // Amber Nokia CRT glow (like photo-1!)
};

// Utility: crisp pixel rect
function px(ctx, x, y, w, h, color) {
  if (!color) return;
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
}

// ============================================================================
// CORE HEAD + HAIR + FACE + EYES RENDERER (draws centered around cx, headY)
// ============================================================================
function drawHeadAndHair(ctx, cfg, cx, topY) {
  const skin = SKIN_TONES[cfg.skin] || SKIN_TONES[2];
  const hc = HAIR_COLORS[cfg.hairColor] || HAIR_COLORS[0];
  const hair = HAIRSTYLES[cfg.hair] || HAIRSTYLES[0];
  const face = FACE_STYLES[cfg.face] || FACE_STYLES[0];
  const eyeColor = EYE_COLORS[cfg.eyeColor] || EYE_COLORS[0];

  // Back hair layer (for long styles, dreads, mullet, pigtails, wavy, etc.)
  const longShapes = ['long_straight', 'long_wavy', 'hime_cut', 'braids_twin', 'pigtails', 'space_buns_long', 'half_up', 'wolf_cut', 'mullet_street', 'dreads_long', 'beanie_dreads', 'bandana_locs', 'long_dreads_tied'];
  if (longShapes.includes(hair.shape)) {
    const len = ['long_straight', 'long_wavy', 'space_buns_long', 'dreads_long', 'long_dreads_tied'].includes(hair.shape) ? 24 : 18;
    px(ctx, cx - 10, topY + 6, 20, len, hc.shadow);
    px(ctx, cx - 9, topY + 7, 18, len - 2, hc.base);
    if (hair.shape === 'dreads_long' || hair.shape === 'beanie_dreads' || hair.shape === 'bandana_locs') {
      for (let dx = -9; dx <= 7; dx += 3) {
        px(ctx, cx + dx, topY + 12, 2, len - 4, hc.shadow);
        px(ctx, cx + dx, topY + 14, 1, 2, hc.hi);
      }
    }
    if (hair.shape === 'pigtails' || hair.shape === 'braids_twin') {
      px(ctx, cx - 13, topY + 10, 4, 18, hc.base);
      px(ctx, cx + 9, topY + 10, 4, 18, hc.base);
      px(ctx, cx - 12, topY + 25, 2, 2, '#ff4d8d');
      px(ctx, cx + 10, topY + 25, 2, 2, '#ff4d8d');
    }
  }

  // Neck
  px(ctx, cx - 3, topY + 19, 6, 6, skin.shadow);
  px(ctx, cx - 2, topY + 19, 4, 5, skin.base);

  // Ears
  px(ctx, cx - 8, topY + 10, 2, 4, skin.shadow);
  px(ctx, cx + 6, topY + 10, 2, 4, skin.shadow);

  // Head silhouette (jaw variation)
  const jawW = face.jaw === 1 ? 10 : face.jaw === 2 ? 14 : 12;
  px(ctx, cx - 7, topY + 5, 14, 11, '#120e12'); // outline
  px(ctx, cx - 6, topY + 5, 12, 12, skin.base);
  px(ctx, cx - jawW / 2, topY + 15, jawW, 4, skin.base);
  px(ctx, cx - (jawW / 2 - 1), topY + 18, jawW - 2, 2, skin.shadow);
  // Subtle pixel face shading
  px(ctx, cx - 6, topY + 6, 1, 10, skin.shadow);
  px(ctx, cx + 5, topY + 6, 1, 10, skin.shadow);
  px(ctx, cx - 4, topY + 8, 2, 2, skin.hi);

  // Ski mask special cover
  if (hair.shape === 'ski_mask') {
    px(ctx, cx - 7, topY + 4, 14, 16, '#14141b');
    px(ctx, cx - 5, topY + 10, 10, 3, skin.base);
    px(ctx, cx - 3, topY + 16, 6, 2, '#2b2b36');
  }

  // Eyebrows
  const browY = topY + 9;
  const browH = face.brows === 1 ? 2 : 1;
  px(ctx, cx - 5, browY, 4, browH, hc.shadow);
  px(ctx, cx + 1, browY, 4, browH, hc.shadow);

  // Eyes (24 style variants)
  const ey = topY + 11;
  const eId = cfg.eyes || 0;
  if (eId === 7) {
    // Closed zen
    px(ctx, cx - 5, ey + 1, 3, 1, '#141418');
    px(ctx, cx + 2, ey + 1, 3, 1, '#141418');
  } else if (eId === 21) {
    // X-Eyes
    px(ctx, cx - 5, ey, 1, 1, '#141418'); px(ctx, cx - 3, ey, 1, 1, '#141418');
    px(ctx, cx - 4, ey + 1, 1, 1, '#141418');
    px(ctx, cx - 5, ey + 2, 1, 1, '#141418'); px(ctx, cx - 3, ey + 2, 1, 1, '#141418');
    px(ctx, cx + 2, ey, 1, 1, '#141418'); px(ctx, cx + 4, ey, 1, 1, '#141418');
    px(ctx, cx + 3, ey + 1, 1, 1, '#141418');
    px(ctx, cx + 2, ey + 2, 1, 1, '#141418'); px(ctx, cx + 4, ey + 2, 1, 1, '#141418');
  } else {
    const eyeH = (eId === 3 || eId === 5 || eId === 15) ? 3 : (eId === 1 || eId === 10 || eId === 13) ? 1 : 2;
    // Left eye
    px(ctx, cx - 5, ey, 3, eyeH, '#ffffff');
    px(ctx, cx - 4, ey, 2, eyeH, eId === 11 ? '#38bdf8' : eId === 22 ? '#f43f5e' : eyeColor);
    if (eId === 5 || eId === 3) px(ctx, cx - 4, ey, 1, 1, '#ffffff');
    // Right eye (wink if eId === 6)
    if (eId === 6) {
      px(ctx, cx + 2, ey + 1, 3, 1, '#141418');
    } else {
      px(ctx, cx + 2, ey, 3, eyeH, '#ffffff');
      px(ctx, cx + 2, ey, 2, eyeH, eId === 11 ? '#38bdf8' : eId === 22 ? '#f43f5e' : eyeColor);
      if (eId === 5 || eId === 3) px(ctx, cx + 3, ey, 1, 1, '#ffffff');
    }
    // Lashes / eyeliner for girls styles
    if (eId === 8 || eId === 9) {
      px(ctx, cx - 6, ey, 1, 1, '#111');
      px(ctx, cx + 5, ey, 1, 1, '#111');
    }
  }

  // Nose
  px(ctx, cx, topY + 13, 1, 2, skin.shadow);

  // Face extras (Morish stache+goatee, beard, blush, band-aid)
  if (hair.shape !== 'ski_mask') {
    if (face.extra === 'morish') {
      px(ctx, cx - 3, topY + 15, 6, 1, hc.shadow); // mustache
      px(ctx, cx - 2, topY + 18, 4, 2, hc.shadow); // goatee
    } else if (face.extra === 'beard') {
      px(ctx, cx - 5, topY + 15, 10, 4, hc.shadow);
      px(ctx, cx - 3, topY + 16, 6, 1, skin.base);
    } else if (face.extra === 'blush') {
      px(ctx, cx - 5, topY + 13, 2, 1, '#ff7aa2');
      px(ctx, cx + 3, topY + 13, 2, 1, '#ff7aa2');
    } else if (face.extra === 'street') {
      px(ctx, cx - 2, topY + 13, 5, 1, '#f3e5d0'); // nose band-aid
      px(ctx, cx, topY + 13, 1, 1, '#d6c0a2');
    }

    // Mouth
    const my = topY + 16;
    if (face.mouth === 'smile') {
      px(ctx, cx - 2, my, 4, 1, '#6b2d2d');
      px(ctx, cx - 1, my + 1, 2, 1, '#ffffff');
    } else if (face.mouth === 'grillz') {
      px(ctx, cx - 2, my, 4, 2, '#facc15');
      px(ctx, cx - 1, my, 1, 1, '#ffffff');
      px(ctx, cx + 1, my, 1, 1, '#ffffff');
    } else if (face.mouth === 'smirk') {
      px(ctx, cx - 1, my, 3, 1, '#5c2c2c');
      px(ctx, cx + 2, my - 1, 1, 1, '#5c2c2c');
    } else {
      px(ctx, cx - 2, my, 4, 1, '#6b3b36');
    }
  }

  // Front Hair Layer (distinct geometry per style!)
  if (hair.shape === 'buzz_cut' || hair.shape === 'crown_waves') {
    px(ctx, cx - 6, topY + 4, 12, 3, hc.base);
    if (hair.shape === 'crown_waves') {
      px(ctx, cx - 5, topY + 5, 10, 1, hc.hi);
    }
  } else if (hair.shape === 'curly_fro' || hair.shape === 'halo_afro' || hair.shape === 'twist_out') {
    const pad = hair.shape === 'halo_afro' ? 11 : 9;
    px(ctx, cx - pad, topY + 1, pad * 2, 8, hc.base);
    px(ctx, cx - (pad - 2), topY - 1, (pad - 2) * 2, 4, hc.base);
    px(ctx, cx - pad, topY + 6, 3, 5, hc.shadow);
    px(ctx, cx + pad - 3, topY + 6, 3, 5, hc.shadow);
    // Curly dither highlights
    for (let x = -pad + 2; x < pad - 2; x += 3) {
      px(ctx, cx + x, topY + 2 + (Math.abs(x) % 2), 2, 1, hc.hi);
    }
  } else if (hair.shape === 'dreads_short' || hair.shape === 'dreads_long' || hair.shape === 'bandana_locs' || hair.shape === 'long_dreads_tied') {
    px(ctx, cx - 8, topY + 2, 16, 6, hc.base);
    // Hanging dread locks over forehead & sides (like photo-4!)
    const lockXs = [-8, -6, -4, -1, 2, 4, 6];
    lockXs.forEach((lx, idx) => {
      const h = (idx === 0 || idx === 6) ? 10 : 6 + (idx % 3);
      px(ctx, cx + lx, topY + 4, 2, h, idx % 2 ? hc.base : hc.shadow);
      px(ctx, cx + lx, topY + 5, 1, 2, hc.hi);
    });
    if (hair.shape === 'bandana_locs') {
      px(ctx, cx - 7, topY + 5, 14, 2, '#dc2626');
      px(ctx, cx - 4, topY + 5, 2, 1, '#ffffff');
      px(ctx, cx + 2, topY + 5, 2, 1, '#ffffff');
    }
  } else if (hair.shape === 'beanie_camo' || hair.shape === 'beanie_black' || hair.shape === 'beanie_dreads' || hair.shape === 'cat_ear' || hair.shape === 'fluffy_ears') {
    const bCol = hair.shape === 'beanie_camo' ? '#57534e' : '#181820';
    px(ctx, cx - 7, topY + 1, 14, 7, bCol);
    px(ctx, cx - 8, topY + 5, 16, 3, hair.shape === 'beanie_camo' ? '#3f3f46' : '#272732');
    if (hair.shape === 'beanie_camo') {
      px(ctx, cx - 5, topY + 2, 4, 2, '#a8a29e');
      px(ctx, cx + 1, topY + 3, 4, 2, '#292524');
    }
    if (hair.shape === 'fluffy_ears') {
      px(ctx, cx - 7, topY - 1, 3, 3, bCol);
      px(ctx, cx + 4, topY - 1, 3, 3, bCol);
      px(ctx, cx - 6, topY, 1, 1, '#f472b6');
      px(ctx, cx + 5, topY, 1, 1, '#f472b6');
    }
  } else if (hair.shape === 'fitted_cap' || hair.shape === 'cap_backwards') {
    px(ctx, cx - 7, topY + 1, 14, 6, '#1e3a8a');
    px(ctx, cx - 2, topY + 3, 4, 2, '#ffffff'); // NY mark
    if (hair.shape === 'fitted_cap') {
      px(ctx, cx - 8, topY + 6, 17, 2, '#172554');
    } else {
      px(ctx, cx - 10, topY + 6, 18, 2, '#172554');
    }
  } else if (hair.shape === 'bucket_hat') {
    px(ctx, cx - 7, topY + 1, 14, 5, '#e7e2d5');
    px(ctx, cx - 10, topY + 5, 20, 2, '#d6cfc0');
    px(ctx, cx - 7, topY + 4, 14, 1, '#18181f');
  } else if (hair.shape === 'twin_buns' || hair.shape === 'space_buns_long') {
    px(ctx, cx - 7, topY + 3, 14, 5, hc.base);
    px(ctx, cx - 11, topY, 5, 5, hc.base);
    px(ctx, cx + 6, topY, 5, 5, hc.base);
    px(ctx, cx - 10, topY + 1, 2, 2, hc.hi);
    px(ctx, cx + 7, topY + 1, 2, 2, hc.hi);
  } else if (hair.shape === 'spiky_up' || hair.shape === 'mohawk_punk' || hair.shape === 'faux_hawk') {
    px(ctx, cx - 7, topY + 3, 14, 5, hc.base);
    px(ctx, cx - 6, topY, 3, 4, hc.base);
    px(ctx, cx - 1, topY - 2, 3, 6, hc.hi);
    px(ctx, cx + 4, topY, 3, 4, hc.base);
  } else if (hair.shape === 'high_ponytail') {
    px(ctx, cx - 7, topY + 3, 14, 5, hc.base);
    px(ctx, cx - 3, topY - 2, 6, 5, hc.shadow);
    px(ctx, cx + 2, topY - 1, 7, 8, hc.base);
    px(ctx, cx - 2, topY + 2, 4, 1, '#ff4d8d');
  } else if (hair.shape !== 'ski_mask') {
    // Fluffy fringe / curtains / anime / bob / kpop / taper / mullet
    px(ctx, cx - 8, topY + 2, 16, 6, hc.base);
    px(ctx, cx - 6, topY + 1, 12, 2, hc.base);
    px(ctx, cx - 5, topY + 3, 3, 1, hc.hi);
    px(ctx, cx + 2, topY + 3, 3, 1, hc.hi);
    // Bangs / fringe texture
    if (hair.shape === 'curtains_mid') {
      px(ctx, cx - 7, topY + 6, 5, 4, hc.base);
      px(ctx, cx + 2, topY + 6, 5, 4, hc.base);
    } else if (hair.shape === 'bob_cut' || hair.shape === 'hime_cut' || hair.shape === 'curly_bobs') {
      px(ctx, cx - 9, topY + 5, 3, 13, hc.base);
      px(ctx, cx + 6, topY + 5, 3, 13, hc.base);
      px(ctx, cx - 6, topY + 6, 12, 2, hc.shadow);
    } else {
      // Messy fringe teeth (like photo-1 Morish!)
      px(ctx, cx - 8, topY + 6, 2, 5, hc.base);
      px(ctx, cx + 6, topY + 6, 2, 5, hc.base);
      for (let bx = -6; bx <= 5; bx += 2) {
        px(ctx, cx + bx, topY + 7, 1, 1 + ((bx + cfg.hair) % 2), hc.shadow);
      }
    }
    if (hair.shape === 'headphones_fluffy') {
      px(ctx, cx - 9, topY + 8, 3, 6, '#e2e8f0');
      px(ctx, cx + 6, topY + 8, 3, 6, '#e2e8f0');
      px(ctx, cx - 8, topY + 1, 16, 2, '#94a3b8');
    }
  }

  // Eyewear overlay
  const ew = EYEWEAR[cfg.eyewear || 0];
  if (ew && ew.id > 0) {
    px(ctx, cx - 6, ey - 1, 5, 4, ew.frame);
    px(ctx, cx + 1, ey - 1, 5, 4, ew.frame);
    px(ctx, cx - 5, ey, 3, 2, ew.color);
    px(ctx, cx + 2, ey, 3, 2, ew.color);
    px(ctx, cx - 1, ey, 2, 1, ew.frame);
    px(ctx, cx - 4, ey, 1, 1, '#ffffff');
    px(ctx, cx + 3, ey, 1, 1, '#ffffff');
  }
}

// ============================================================================
// TOP GARMENT RENDERER (used on full body AND in zoomed callout preview box)
// ============================================================================
function drawTopGarment(ctx, top, cx, y, scale = 1) {
  ctx.save();
  if (scale !== 1) ctx.scale(scale, scale);

  const isCrop = top.cut === 'crop' || top.cut === 'cropzip' || top.cut === 'croppuffer';
  const torsoH = isCrop ? 18 : 26;
  const torsoW = top.cut === 'puffer' || top.cut === 'croppuffer' ? 24 : 20;
  const leftX = cx - torsoW / 2;

  // Outline & base torso
  px(ctx, leftX - 1, y - 1, torsoW + 2, torsoH + 2, '#0b0b10');
  px(ctx, leftX, y, torsoW, torsoH, top.primary);

  // Sleeves
  const isShort = top.cut === 'tee' || top.cut === 'jersey' || top.cut === 'crop';
  const sleeveH = isShort ? 12 : 24;
  const sleeveW = top.cut === 'puffer' || top.cut === 'croppuffer' ? 7 : 6;
  const sleeveColor = top.cut === 'varsity' ? top.secondary : top.primary;

  px(ctx, leftX - sleeveW - 1, y, sleeveW + 1, sleeveH + 1, '#0b0b10');
  px(ctx, leftX - sleeveW, y + 1, sleeveW, sleeveH - 1, sleeveColor);
  px(ctx, leftX + torsoW, y, sleeveW + 1, sleeveH + 1, '#0b0b10');
  px(ctx, leftX + torsoW, y + 1, sleeveW, sleeveH - 1, sleeveColor);

  // Hood collar if hoodie
  if (top.cut === 'hoodie') {
    px(ctx, cx - 6, y - 2, 12, 4, top.primary);
    px(ctx, cx - 2, y + 2, 1, 5, top.secondary);
    px(ctx, cx + 1, y + 2, 1, 5, top.secondary);
  }
  // Zipper center line
  if (top.cut === 'zip' || top.cut === 'cropzip' || top.cut === 'jacket') {
    px(ctx, cx, y + 1, 1, torsoH - 1, top.secondary);
  }
  // Puffer horizontal quilting ribs
  if (top.cut === 'puffer' || top.cut === 'croppuffer') {
    px(ctx, leftX, y, torsoW, 6, top.secondary); // upper yoke
    for (let qy = y + 6; qy < y + torsoH; qy += 5) {
      px(ctx, leftX, qy, torsoW, 1, '#0b0b10');
    }
  }

  // Brand / Streetwear Graphics
  if (top.graphic === 'portrait') {
    // Photo-4 iconic monochrome graphic print!
    px(ctx, cx - 5, y + 5, 10, 14, '#e5e7eb');
    px(ctx, cx - 3, y + 7, 6, 10, '#111116');
    px(ctx, cx - 1, y + 10, 3, 3, '#facc15');
  } else if (top.graphic === 'box') {
    px(ctx, cx - 5, y + 6, 10, 4, top.secondary);
    px(ctx, cx - 3, y + 7, 6, 2, top.accent);
  } else if (top.graphic === 'tech') {
    px(ctx, leftX + 2, y + 6, torsoW - 4, 1, top.secondary);
    px(ctx, leftX + 3, y + 7, 4, 1, top.secondary);
    px(ctx, leftX + torsoW - 7, y + 7, 4, 1, top.secondary);
    px(ctx, cx - 4, y + 12, 1, 6, top.secondary);
    px(ctx, cx + 3, y + 12, 1, 6, top.secondary);
  } else if (top.graphic === 'ball8') {
    px(ctx, cx - 4, y + 7, 8, 8, '#0b0b10');
    px(ctx, cx - 2, y + 9, 4, 4, top.secondary);
    px(ctx, cx - 1, y + 10, 2, 2, '#0b0b10');
  } else if (top.graphic === 'cross') {
    px(ctx, cx - 1, y + 6, 2, 10, top.secondary);
    px(ctx, cx - 4, y + 9, 8, 2, top.secondary);
  } else if (top.graphic === 'diag') {
    for (let d = 0; d < 4; d++) {
      px(ctx, cx - 5 + d * 2, y + 6 + d * 3, 4, 2, top.secondary);
    }
  } else if (top.graphic === 'camo') {
    px(ctx, leftX + 2, y + 4, 5, 4, top.secondary);
    px(ctx, cx + 2, y + 9, 6, 4, top.secondary);
    px(ctx, leftX + 3, y + 14, 5, 4, top.accent);
  } else if (top.graphic === 'adidas') {
    // 3 stripes down sleeves
    px(ctx, leftX - sleeveW + 1, y + 2, 1, sleeveH - 3, top.secondary);
    px(ctx, leftX - sleeveW + 3, y + 2, 1, sleeveH - 3, top.secondary);
    px(ctx, leftX + torsoW + 1, y + 2, 1, sleeveH - 3, top.secondary);
    px(ctx, leftX + torsoW + 3, y + 2, 1, sleeveH - 3, top.secondary);
  } else if (top.graphic === 'star') {
    px(ctx, cx - 1, y + 5, 2, 8, top.secondary);
    px(ctx, cx - 4, y + 8, 8, 2, top.secondary);
    px(ctx, cx - 3, y + 6, 6, 6, top.accent);
  } else if (top.graphic === 'flame') {
    for (let fx = 0; fx < 4; fx++) {
      px(ctx, leftX - sleeveW + 1, y + 14 + fx * 2, 4, 2, fx % 2 ? top.secondary : top.accent);
      px(ctx, leftX + torsoW + 1, y + 14 + fx * 2, 4, 2, fx % 2 ? top.secondary : top.accent);
    }
  } else if (top.graphic === 'oval') {
    px(ctx, cx - 4, y + 6, 8, 4, top.secondary);
    px(ctx, cx - 2, y + 7, 4, 2, top.primary);
  } else if (top.graphic === 'num') {
    px(ctx, cx - 4, y + 6, 3, 7, top.secondary);
    px(ctx, cx + 1, y + 6, 3, 7, top.secondary);
    px(ctx, cx - 3, y + 7, 1, 5, top.primary);
  } else if (top.graphic === 'stripes') {
    for (let sy = y + 3; sy < y + torsoH - 2; sy += 4) {
      px(ctx, leftX, sy, torsoW, 2, top.secondary);
    }
  } else if (top.graphic === 'plaid') {
    for (let sy = y + 4; sy < y + torsoH; sy += 5) px(ctx, leftX, sy, torsoW, 1, top.secondary);
    for (let sx = leftX + 4; sx < leftX + torsoW; sx += 5) px(ctx, sx, y, 1, torsoH, top.secondary);
  } else if (top.graphic === 'letter') {
    px(ctx, leftX + 3, y + 5, 4, 5, top.accent);
  } else if (top.graphic === 'word' || top.graphic === 'script') {
    px(ctx, cx - 6, y + 8, 12, 2, top.secondary);
    px(ctx, cx - 4, y + 11, 8, 1, top.accent);
  } else if (top.graphic === 'tri') {
    px(ctx, cx - 1, y + 6, 2, 2, top.secondary);
    px(ctx, cx - 3, y + 8, 6, 2, top.secondary);
    px(ctx, cx - 5, y + 10, 10, 2, top.secondary);
  } else if (top.graphic === 'skull') {
    px(ctx, cx - 3, y + 6, 6, 6, top.secondary);
    px(ctx, cx - 2, y + 8, 1, 1, '#000');
    px(ctx, cx + 1, y + 8, 1, 1, '#000');
  }

  ctx.restore();
}

// ============================================================================
// PANTS RENDERER (full body + zoomed callout preview)
// ============================================================================
function drawPantsGarment(ctx, pant, skin, cx, y) {
  if (pant.cut === 'skirt') {
    // Mini pleated/plaid skirt + legs
    px(ctx, cx - 9, y, 18, 14, '#0b0b10');
    px(ctx, cx - 8, y + 1, 16, 12, pant.primary);
    for (let sx = cx - 6; sx <= cx + 6; sx += 3) {
      px(ctx, sx, y + 1, 1, 12, pant.accent);
    }
    if (pant.pattern === 'plaid') {
      px(ctx, cx - 8, y + 5, 16, 1, pant.accent);
      px(ctx, cx - 8, y + 9, 16, 1, pant.accent);
    }
    // Legs
    px(ctx, cx - 7, y + 13, 5, 22, skin.base);
    px(ctx, cx + 2, y + 13, 5, 22, skin.base);
    return;
  }

  const isBaggy = pant.cut === 'baggy' || pant.cut === 'cargo';
  const legW = isBaggy ? 9 : pant.cut === 'jogger' ? 6 : 8;
  const pantH = pant.cut === 'shorts' ? 18 : 35;

  // Waistband
  px(ctx, cx - 9, y, 18, 6, '#0b0b10');
  px(ctx, cx - 8, y + 1, 16, 5, pant.primary);

  // Left & Right Legs
  const leftLegX = cx - legW - 1;
  const rightLegX = cx + 1;

  px(ctx, leftLegX - 1, y + 5, legW + 2, pantH - 4, '#0b0b10');
  px(ctx, leftLegX, y + 5, legW, pantH - 5, pant.primary);

  px(ctx, rightLegX - 1, y + 5, legW + 2, pantH - 4, '#0b0b10');
  px(ctx, rightLegX, y + 5, legW, pantH - 5, pant.primary);

  if (pant.cut === 'shorts') {
    px(ctx, cx - 7, y + pantH, 5, 17, skin.base);
    px(ctx, cx + 2, y + pantH, 5, 17, skin.base);
  }

  // Patterns (Photo-4 iconic FLAMES!)
  if (pant.pattern === 'flames') {
    // Bold flame tribal tongues climbing up from hems!
    px(ctx, leftLegX, y + 26, legW, 9, pant.accent);
    px(ctx, leftLegX + 1, y + 18, 3, 9, pant.accent);
    px(ctx, leftLegX + 5, y + 14, 2, 12, pant.accent);
    px(ctx, leftLegX + 2, y + 11, 2, 7, pant.accent);

    px(ctx, rightLegX, y + 26, legW, 9, pant.accent);
    px(ctx, rightLegX + 2, y + 14, 2, 12, pant.accent);
    px(ctx, rightLegX + 5, y + 18, 3, 9, pant.accent);
    px(ctx, rightLegX + 4, y + 11, 2, 7, pant.accent);
  } else if (pant.pattern === 'pockets') {
    px(ctx, leftLegX - 1, y + 14, 3, 6, pant.accent);
    px(ctx, rightLegX + legW - 2, y + 14, 3, 6, pant.accent);
  } else if (pant.pattern === 'stripe') {
    px(ctx, leftLegX, y + 5, 2, pantH - 6, pant.accent);
    px(ctx, rightLegX + legW - 2, y + 5, 2, pantH - 6, pant.accent);
  } else if (pant.pattern === 'cross') {
    px(ctx, leftLegX + 3, y + 12, 2, 6, pant.accent);
    px(ctx, leftLegX + 1, y + 14, 6, 2, pant.accent);
    px(ctx, rightLegX + 3, y + 18, 2, 6, pant.accent);
    px(ctx, rightLegX + 1, y + 20, 6, 2, pant.accent);
  } else if (pant.pattern === 'ripped') {
    px(ctx, leftLegX + 2, y + 14, 5, 3, skin.base);
    px(ctx, rightLegX + 2, y + 17, 5, 3, skin.base);
  } else if (pant.pattern === 'stitch') {
    px(ctx, leftLegX + 1, y + 6, 1, pantH - 8, pant.accent);
    px(ctx, rightLegX + legW - 2, y + 6, 1, pantH - 8, pant.accent);
  } else if (pant.pattern === 'camo') {
    px(ctx, leftLegX + 2, y + 10, 4, 5, pant.accent);
    px(ctx, rightLegX + 3, y + 16, 4, 6, pant.accent);
    px(ctx, leftLegX + 3, y + 24, 4, 5, pant.accent);
  }
}

// ============================================================================
// SHOES RENDERER
// ============================================================================
function drawShoes(ctx, shoe, cx, y) {
  const h = shoe.shape === 'boot' ? 8 : shoe.shape === 'high' ? 7 : 5;
  // Left shoe
  px(ctx, cx - 10, y - (h - 5), 8, h + 1, '#0b0b10');
  px(ctx, cx - 9, y - (h - 5) + 1, 6, h - 2, shoe.primary);
  px(ctx, cx - 9, y + 3, 7, 2, shoe.sole);
  px(ctx, cx - 8, y + 1, 3, 2, shoe.secondary);
  // Right shoe
  px(ctx, cx + 2, y - (h - 5), 8, h + 1, '#0b0b10');
  px(ctx, cx + 3, y - (h - 5) + 1, 6, h - 2, shoe.primary);
  px(ctx, cx + 2, y + 3, 7, 2, shoe.sole);
  px(ctx, cx + 5, y + 1, 3, 2, shoe.secondary);
}

// ============================================================================
// PUBLIC RENDER 1: FULL-BODY PIXEL STREETWEAR CHARACTER (64x112 crisp grid)
// ============================================================================
export function renderCharacterFull(canvas, cfg) {
  const W = 64, H = 112;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, W, H);

  const cx = 32;
  const skin = SKIN_TONES[cfg.skin] || SKIN_TONES[2];
  const top = TOPS[cfg.top] || TOPS[0];
  const pant = PANTS[cfg.pants] || PANTS[0];
  const shoe = SHOES[cfg.shoes] || SHOES[0];
  const chain = CHAINS[cfg.chain || 0];
  const watch = WATCHES[cfg.watch || 0];

  // Ground shadow
  px(ctx, cx - 14, 102, 28, 4, 'rgba(0,0,0,0.35)');

  // Midriff skin if crop top
  if (top.cut === 'crop' || top.cut === 'cropzip' || top.cut === 'croppuffer') {
    px(ctx, cx - 7, 48, 14, 10, skin.base);
  }

  // Arms / Hands below sleeves
  px(ctx, cx - 16, 46, 4, 15, skin.base);
  px(ctx, cx + 12, 46, 4, 15, skin.base);

  // Shoes -> Pants -> Top -> Head (proper layering!)
  drawShoes(ctx, shoe, cx, 96);
  drawPantsGarment(ctx, pant, skin, cx, 60);
  drawTopGarment(ctx, top, cx, 34);
  drawHeadAndHair(ctx, cfg, cx, 10);

  // Chain over top
  if (chain && chain.id > 0) {
    if (chain.style === 'choker') {
      px(ctx, cx - 3, 32, 6, 2, chain.color);
    } else {
      px(ctx, cx - 4, 34, 1, 5, chain.color);
      px(ctx, cx + 3, 34, 1, 5, chain.color);
      px(ctx, cx - 3, 38, 6, 1, chain.color);
      if (chain.style === 'rosary') {
        px(ctx, cx, 39, 1, 5, chain.color);
        px(ctx, cx - 1, 41, 3, 1, chain.color);
      }
    }
  }

  // Watch on wrist
  if (watch && watch.id > 0) {
    px(ctx, cx + 12, 54, 4, 3, watch.color);
    px(ctx, cx + 13, 55, 2, 1, watch.dial);
  }
}

// ============================================================================
// PUBLIC RENDER 2: CLOSE-UP PIXEL PORTRAIT (for CRT TV & Polaroid Card!)
// mode: 'color' | 'amber' (exact photo-1 Nokia CRT!) | 'arcade' (photo-2!)
// ============================================================================
export function renderCharacterPortrait(canvas, cfg, { mode = 'color', crtColor = '#ffaa14' } = {}) {
  const W = 48, H = 48;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, W, H);

  const cx = 24;
  const top = TOPS[cfg.top] || TOPS[0];
  const chain = CHAINS[cfg.chain || 0];

  // Shoulders / top collar peeking at bottom
  px(ctx, cx - 18, 36, 36, 14, '#0b0b10');
  px(ctx, cx - 16, 37, 32, 13, top.primary);
  if (chain && chain.id > 0) {
    px(ctx, cx - 4, 37, 1, 6, chain.color);
    px(ctx, cx + 3, 37, 1, 6, chain.color);
    px(ctx, cx - 3, 42, 6, 1, chain.color);
  }

  // Draw head centered
  drawHeadAndHair(ctx, cfg, cx, 11);

  // Optional Amber / Mono CRT Quantization Filter (exact photo-1.jpg Morish look!)
  if (mode === 'amber') {
    const img = ctx.getImageData(0, 0, W, H);
    const d = img.data;
    // Parse crtColor hex
    const hex = crtColor.replace('#', '');
    const tr = parseInt(hex.slice(0, 2), 16) || 255;
    const tg = parseInt(hex.slice(2, 4), 16) || 170;
    const tb = parseInt(hex.slice(4, 6), 16) || 20;

    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 20) continue;
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      // 4-shade crisp Nokia/CRT palette
      let level = 0.08;
      if (lum > 0.72) level = 1.0;
      else if (lum > 0.44) level = 0.76;
      else if (lum > 0.22) level = 0.42;
      d[i] = Math.min(255, Math.round(tr * level));
      d[i + 1] = Math.min(255, Math.round(tg * level));
      d[i + 2] = Math.min(255, Math.round(tb * level));
    }
    ctx.putImageData(img, 0, 0);
  }
}

// ============================================================================
// PUBLIC RENDER 3: ZOOMED STANDALONE ITEM PREVIEW (photo-4.jpg callout boxes!)
// ============================================================================
export function renderItemPreview(canvas, type, cfg) {
  const W = 40, H = 40;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, W, H);

  if (type === 'top') {
    const top = TOPS[cfg.top] || TOPS[0];
    drawTopGarment(ctx, top, 20, 7);
  } else if (type === 'pants') {
    const pant = PANTS[cfg.pants] || PANTS[0];
    const skin = SKIN_TONES[cfg.skin] || SKIN_TONES[2];
    drawPantsGarment(ctx, pant, skin, 20, 3);
  } else if (type === 'shoes') {
    const shoe = SHOES[cfg.shoes] || SHOES[0];
    // Draw zoomed pair of sneakers (photo-4 style!)
    px(ctx, 5, 16, 16, 12, '#0b0b10');
    px(ctx, 6, 17, 14, 8, shoe.primary);
    px(ctx, 14, 21, 6, 4, shoe.secondary);
    px(ctx, 6, 25, 15, 3, shoe.sole);

    px(ctx, 19, 18, 16, 12, '#0b0b10');
    px(ctx, 20, 19, 14, 8, shoe.primary);
    px(ctx, 28, 23, 6, 4, shoe.secondary);
    px(ctx, 20, 27, 15, 3, shoe.sole);
  } else if (type === 'chain') {
    const c = CHAINS[cfg.chain || 1] || CHAINS[1];
    const col = c.color || '#facc15';
    px(ctx, 12, 6, 2, 14, col);
    px(ctx, 26, 6, 2, 14, col);
    px(ctx, 14, 19, 12, 2, col);
    px(ctx, 19, 21, 2, 12, col);
    px(ctx, 15, 25, 10, 2, col);
  } else if (type === 'watch') {
    const w = WATCHES[cfg.watch || 1] || WATCHES[1];
    const col = w.color || '#facc15';
    const dial = w.dial || '#ffffff';
    px(ctx, 4, 16, 32, 8, '#0b0b10');
    px(ctx, 5, 17, 30, 6, col);
    px(ctx, 14, 13, 12, 14, '#0b0b10');
    px(ctx, 15, 14, 10, 12, col);
    px(ctx, 17, 16, 6, 8, dial);
    px(ctx, 19, 18, 2, 3, '#111');
  } else if (type === 'airpods') {
    px(ctx, 11, 14, 18, 18, '#0b0b10');
    px(ctx, 12, 15, 16, 16, '#f8fafc');
    px(ctx, 12, 19, 16, 1, '#cbd5e1');
    px(ctx, 14, 8, 4, 8, '#ffffff');
    px(ctx, 22, 8, 4, 8, '#ffffff');
  } else if (type === 'shades') {
    const ew = EYEWEAR[cfg.eyewear || 1] || EYEWEAR[1];
    px(ctx, 5, 16, 12, 8, ew.frame || '#111');
    px(ctx, 23, 16, 12, 8, ew.frame || '#111');
    px(ctx, 7, 18, 8, 4, ew.color || '#111');
    px(ctx, 25, 18, 8, 4, ew.color || '#111');
    px(ctx, 17, 18, 6, 2, ew.frame || '#111');
  } else if (type === 'bandana') {
    px(ctx, 12, 8, 16, 12, '#14141a');
    px(ctx, 14, 20, 12, 6, '#14141a');
    px(ctx, 17, 26, 6, 4, '#14141a');
    px(ctx, 16, 12, 3, 2, '#e2e8f0');
    px(ctx, 22, 15, 2, 2, '#e2e8f0');
  } else if (type === 'grillz') {
    px(ctx, 8, 14, 24, 5, '#facc15');
    px(ctx, 10, 22, 20, 5, '#facc15');
    px(ctx, 12, 15, 2, 3, '#38bdf8');
    px(ctx, 20, 15, 2, 3, '#ef4444');
    px(ctx, 26, 15, 2, 3, '#4ade80');
  }
}

export function computeStreetStats(cfg) {
  const hairPts = (HAIRSTYLES[cfg.hair]?.stylePts || 3);
  const topPts = (TOPS[cfg.top]?.stylePts || 4);
  const style = Math.min(20, 11 + hairPts + (cfg.top % 5));
  const charisma = Math.min(20, 12 + (cfg.face % 5) + (cfg.eyewear ? 2 : 0) + (cfg.chain ? 2 : 0));
  const cred = Math.min(20, 13 + topPts + (cfg.watch ? 1 : 0));
  return { style, charisma, cred };
}
