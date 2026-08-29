import { 
  SkinToneOption, 
  NailSilhouette, 
  NailLengthOption, 
  HauteFinishPreset 
} from '../types';

export const SKIN_TONES: SkinToneOption[] = [
  {
    id: 'fair',
    name: 'Fair',
    label: 'Porcelain Cool',
    hex: '#FBE8DE',
    secondaryHex: '#E8C5B4',
    undertone: 'Rosy Porcelain'
  },
  {
    id: 'warm',
    name: 'Warm',
    label: 'Warm Honey',
    hex: '#EFC9AE',
    secondaryHex: '#DCA282',
    undertone: 'Peachy Warm'
  },
  {
    id: 'golden',
    name: 'Golden',
    label: 'Golden Olive',
    hex: '#D8A57B',
    secondaryHex: '#BA8255',
    undertone: 'Olive Bronze'
  },
  {
    id: 'rich',
    name: 'Rich',
    label: 'Rich Caramel',
    hex: '#A66A46',
    secondaryHex: '#804E30',
    undertone: 'Warm Cinnamon'
  },
  {
    id: 'deep',
    name: 'Deep',
    label: 'Deep Espresso',
    hex: '#5C3826',
    secondaryHex: '#3E2215',
    undertone: 'Rich Cocoa'
  }
];

export interface SilhouetteItem {
  id: NailSilhouette;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
}

export const SILHOUETTE_OPTIONS: SilhouetteItem[] = [
  {
    id: 'Almond',
    name: 'Almond',
    subtitle: 'Tapered Oval Edge',
    badge: 'Most Flattering',
    description: 'Elongates fingers naturally with tapered sides narrowing softly to a rounded tip.'
  },
  {
    id: 'Coffin',
    name: 'Coffin / Ballerina',
    subtitle: 'Tapered Straight Top',
    badge: 'Trending Signature',
    description: 'Sleek geometric lines with tapered edges and a crisp flat horizontal tip.'
  },
  {
    id: 'Stiletto',
    name: 'Stiletto',
    subtitle: 'Dramatic Sharp Point',
    badge: 'High Drama',
    description: 'Fierce, elongated razor point designed for ultimate statement glam.'
  },
  {
    id: 'Square',
    name: 'Square',
    subtitle: 'Classic Sharp 90°',
    badge: 'Clean Minimalist',
    description: 'Parallel straight side walls with crisp 90-degree squared off tip.'
  },
  {
    id: 'Oval',
    name: 'Oval',
    subtitle: 'Soft Timeless Curve',
    badge: 'Everyday Chic',
    description: 'Curved tip tracing the natural cuticle line for an effortless, soft look.'
  },
  {
    id: 'Squoval',
    name: 'Squoval',
    subtitle: 'Square with Soft Corners',
    badge: 'Modern Balance',
    description: 'Combines the strength of a square with soft rounded gentle corners.'
  }
];

export interface LengthItem {
  id: NailLengthOption;
  name: string;
  lengthMm: string;
  vibe: string;
  bestFor: string;
}

export const LENGTH_OPTIONS: LengthItem[] = [
  {
    id: 'Short',
    name: 'Short',
    lengthMm: '14 - 16mm',
    vibe: 'Everyday Clean Chic',
    bestFor: 'Keyboard typing, low maintenance, everyday elegance'
  },
  {
    id: 'Medium',
    name: 'Medium',
    lengthMm: '20 - 22mm',
    vibe: 'Timeless Atelier Length',
    bestFor: 'Perfect balance of elongating glam & daily usability'
  },
  {
    id: 'Long',
    name: 'Long',
    lengthMm: '26 - 28mm',
    vibe: 'Editorial Statement',
    bestFor: 'Special occasions, photoshoot lookbooks & high-glam'
  },
  {
    id: 'Extra Long',
    name: 'Extra Long',
    lengthMm: '32 - 35mm',
    vibe: 'Showstopper Haute',
    bestFor: 'Runway drama, music video styling & festival sets'
  }
];

export const HAUTE_FINISHES: HauteFinishPreset[] = [
  {
    id: 'glazed',
    title: 'Glazed Donut Pearl',
    subtitle: 'Hailey Iridescent Sheer Chrome',
    baseColor: '#FFF2F2',
    accentColor: '#F5D0D6',
    tag: 'Bestseller',
    price: 48,
    popular: true
  },
  {
    id: 'cat-eye',
    title: '9D Velvet Cat-Eye',
    subtitle: 'Magnetic Stargazer Lily Silk',
    baseColor: '#7A1C3B',
    accentColor: '#E87588',
    tag: 'New & Viral',
    price: 52,
    popular: true
  },
  {
    id: 'balletcore',
    title: 'Balletcore 3D Bows',
    subtitle: 'Sheer Milky Pink & French Ribbon',
    baseColor: '#FEE8EB',
    accentColor: '#FFFFFF',
    tag: 'Coquette',
    price: 56
  },
  {
    id: 'chrome-stars',
    title: 'Silver Chrome Starbursts',
    subtitle: 'Liquid Y2K Mirror Platinum',
    baseColor: '#D8DEE4',
    accentColor: '#FFFFFF',
    tag: 'Editorial',
    price: 54
  },
  {
    id: 'micro-french',
    title: 'Vintage Micro French',
    subtitle: 'Clean Porcelain Nude & Crisp Tips',
    baseColor: '#F4DFD8',
    accentColor: '#FFFFFF',
    tag: 'Timeless',
    price: 46
  },
  {
    id: 'latte-swirl',
    title: 'Caramel Latte Swirls',
    subtitle: 'Amber Tortoise Agate & Gold Leaf',
    baseColor: '#4A2A1A',
    accentColor: '#F4A261',
    tag: 'Luxe Marble',
    price: 50
  },
  {
    id: 'bordeaux-jelly',
    title: 'Burgundy Wine Jelly',
    subtitle: 'High-Gloss Deep Bordeaux Glass',
    baseColor: '#58111A',
    accentColor: '#9B1D2C',
    tag: 'Autumn Classic',
    price: 45
  },
  {
    id: 'matcha-milk',
    title: 'Matcha Green Cloud',
    subtitle: 'Pistachio Gradient & Milk Swirl',
    baseColor: '#D6E2D0',
    accentColor: '#8AA082',
    tag: 'Clean Girl',
    price: 48
  },
  {
    id: 'speckled-robin',
    title: 'Robin Egg Speckle',
    subtitle: 'Matte Speckles on Lavender Lilac',
    baseColor: '#D7D2E8',
    accentColor: '#302636',
    tag: 'Artisan',
    price: 47
  },
  {
    id: 'solid-gloss',
    title: 'Couture Solid Lacquer',
    subtitle: 'High-Pigment Pure Salon Gel Finish',
    baseColor: '#C86D62',
    accentColor: '#E8A399',
    tag: 'Essential',
    price: 42
  }
];

export interface CustomHue {
  name: string;
  hex: string;
  accent: string;
  tone: string;
}

export const LUXURY_PALETTE: CustomHue[] = [
  { name: 'Stargazer Pink', hex: '#E87588', accent: '#F8B5C0', tone: 'Floral' },
  { name: 'Rose Quartz', hex: '#F7C6CC', accent: '#FFFFFF', tone: 'Pastel' },
  { name: 'French Blanc', hex: '#FAF7F2', accent: '#E8E2D8', tone: 'Neutral' },
  { name: 'Bordeaux Noir', hex: '#4A0E17', accent: '#8C1D2F', tone: 'Deep' },
  { name: 'Espresso Bean', hex: '#321D17', accent: '#6B4237', tone: 'Rich' },
  { name: 'Butter Gold', hex: '#F9E4B7', accent: '#FFF5D6', tone: 'Warm' },
  { name: 'Cobalt Velvet', hex: '#1C3168', accent: '#3B60BD', tone: 'Vibrant' },
  { name: 'Pistachio Milk', hex: '#C2D6BE', accent: '#E8F2E6', tone: 'Fresh' },
  { name: 'Lavender Mist', hex: '#CDBEDC', accent: '#EDE6F5', tone: 'Soft' },
  { name: 'Obsidian Jet', hex: '#161414', accent: '#403C3B', tone: 'Moody' },
  { name: 'Terracotta Sun', hex: '#C8644A', accent: '#EAA28D', tone: 'Earthy' },
  { name: 'Glazed Marshmallow', hex: '#FFF0F2', accent: '#FFE2E8', tone: 'Sheer' }
];

export const INITIAL_TRY_ON_HAUL: import('../types').TryOnHaulItem[] = [
  {
    id: 'haul-1',
    title: '9D Velvet Cat-Eye (Coffin • Long)',
    shape: 'Coffin',
    length: 'Long',
    skinTone: 'warm',
    finishId: 'cat-eye',
    finishTitle: '9D Velvet Cat-Eye',
    baseColor: '#7A1C3B',
    accentColor: '#E87588',
    magneticAngle: 45,
    price: 52,
    dateAdded: 'Just now',
    notes: 'Magnetic silk shimmer at 45° angle'
  },
  {
    id: 'haul-2',
    title: 'Glazed Donut Pearl (Almond • Medium)',
    shape: 'Almond',
    length: 'Medium',
    skinTone: 'fair',
    finishId: 'glazed',
    finishTitle: 'Glazed Donut Pearl',
    baseColor: '#FFF2F2',
    accentColor: '#F5D0D6',
    price: 48,
    dateAdded: 'Yesterday',
    notes: 'Hailey Bieber signature clean girl glazed chrome'
  },
  {
    id: 'haul-3',
    title: 'Silver Chrome Starbursts (Stiletto • Extra Long)',
    shape: 'Stiletto',
    length: 'Extra Long',
    skinTone: 'golden',
    finishId: 'chrome-stars',
    finishTitle: 'Silver Chrome Starbursts',
    baseColor: '#D8DEE4',
    accentColor: '#FFFFFF',
    price: 54,
    dateAdded: '2 days ago',
    notes: 'Y2K liquid metal starbursts'
  }
];
