export interface NailMood {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  keywords: string[];
  palette: { name: string; hex: string }[];
  image: string;
  secondaryImage?: string;
  finish: string;
  vibeQuote: string;
  recommendedShapes: string[];
  outfitPairings: string[];
  stylingTips: string;
}

export interface PressOnLook {
  id: string;
  title: string;
  moodId: string;
  moodName: string;
  shape: 'Almond' | 'Oval' | 'Square' | 'Coffin' | 'Stiletto' | 'Squoval';
  length: 'Short' | 'Medium' | 'Long';
  finish: string;
  tags: string[];
  image: string;
  description: string;
  aestheticNotes: string;
  reusableTimes: string;
  wearDuration: string;
}

export interface ShadeCategory {
  id: string;
  name: string;
  tagline: string;
  hex: string;
  secondaryHex: string;
  description: string;
  vibe: string;
  undertoneMatch: string;
  image: string;
  accentColors: string[];
}

export interface NailCareStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  duration: string;
  summary: string;
  tips: string[];
  doList: string[];
  dontList: string[];
  image: string;
  iconName: string;
}

export interface NailStory {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  coverImage: string;
  secondaryImage: string;
  author: string;
  quote: string;
  content: {
    heading?: string;
    paragraph: string;
  }[];
  paletteHighlight?: { name: string; hex: string }[];
}

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  image: string;
  likes: number;
  caption: string;
  moodTag: string;
  nailStyle: string;
}

export interface NailShapeInfo {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  flatteringFor: string;
  vibe: string;
  svgPath: string;
}

export type SkinToneKey = 'fair' | 'warm' | 'golden' | 'rich' | 'deep';

export interface SkinToneOption {
  id: SkinToneKey;
  name: string;
  label: string;
  hex: string;
  secondaryHex: string;
  undertone: string;
}

export type NailSilhouette = 'Almond' | 'Coffin' | 'Stiletto' | 'Square' | 'Oval' | 'Squoval';

export type NailLengthOption = 'Short' | 'Medium' | 'Long' | 'Extra Long';

export type NailFinishType = 
  | 'glazed' 
  | 'cat-eye' 
  | 'balletcore' 
  | 'chrome-stars' 
  | 'micro-french' 
  | 'latte-swirl' 
  | 'bordeaux-jelly' 
  | 'matcha-milk' 
  | 'speckled-robin'
  | 'solid-gloss'
  | 'matte-velvet';

export interface HauteFinishPreset {
  id: NailFinishType;
  title: string;
  subtitle: string;
  baseColor: string;
  accentColor: string;
  tag: string;
  price: number;
  popular?: boolean;
}

export interface TryOnHaulItem {
  id: string;
  title: string;
  shape: NailSilhouette;
  length: NailLengthOption;
  skinTone: SkinToneKey;
  finishId: NailFinishType;
  finishTitle: string;
  baseColor: string;
  accentColor: string;
  magneticAngle?: number;
  price: number;
  dateAdded: string;
  notes?: string;
  ringStyle?: 'gold-band' | 'croissant' | 'none';
}
