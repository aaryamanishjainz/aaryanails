import {
  NailMood,
  PressOnLook,
  ShadeCategory,
  NailCareStep,
  NailStory,
  CommunityPost,
  NailShapeInfo
} from '../types';

import mochaPolkaFloral from '../assets/images/mocha_aura_polka_flower_1787732542221.jpg';
import miBrownSwirls from '../assets/images/mocha_aura_polka_flower_1787732542221.jpg';
import moriBerryRibbon from '../assets/images/bordeaux_tortoise_stars_1787732522078.jpg';
import moriNavyGold from '../assets/images/bordeaux_tortoise_stars_1787732522078.jpg';
import moriDenimColorblock from '../assets/images/denim_aura_porcelain_1787732491174.jpg';
import miBlueSpeckled from '../assets/images/denim_aura_porcelain_1787732491174.jpg';
import miCandyConfetti from '../assets/images/y2k_zebra_croc_stars_1787732476266.jpg';
import moriOrangePop from '../assets/images/y2k_zebra_croc_stars_1787732476266.jpg';
import miYellowFrench from '../assets/images/celestial_butter_gold_1787732506459.jpg';
import moriAuraChrome from '../assets/images/celestial_butter_gold_1787732506459.jpg';

// User's New Uploaded Shades:
import pearlizedBlushChrome from '../assets/images/pearlized_blush_chrome_1787733142728.jpg';
import lightBlueMirrorChrome from '../assets/images/light_blue_mirror_chrome_1787733159801.jpg';
import matchaGreenIcedLatte from '../assets/images/matcha_green_iced_latte_1787733174869.jpg';
import midnightBlueCelestialAura from '../assets/images/midnight_blue_celestial_aura_1787733191327.jpg';

import miBotanicalThumb from '../assets/images/mi_botanical_thumb_1787648715953.jpg';
import miCorduroyWaves from '../assets/images/mi_corduroy_waves_1787648500278.jpg';
import miSketchTattoos from '../assets/images/mi_sketch_tattoos_1787648450358.jpg';
import miCrispFrench from '../assets/images/mi_crisp_french_1787648605187.jpg';
import miGoldFoilJars from '../assets/images/mi_gold_foil_jars_1787648371488.jpg';
import moriTerrazzoChips from '../assets/images/mori_terrazzo_chips_1787648386462.jpg';
import moriGreenWavy from '../assets/images/mori_green_wavy_1787648399962.jpg';
import moriSucculentShelf from '../assets/images/mori_succulent_shelf_1787648533924.jpg';
import moriRoseBouquet from '../assets/images/mori_rose_bouquet_1787648632817.jpg';
import moriWhiteRibbon from '../assets/images/mori_white_ribbon_1787648650988.jpg';
import moriWatercolorPastel from '../assets/images/mori_watercolor_pastel_1787648766418.jpg';
import moriEasyGel from '../assets/images/mori_easy_gel_1787648552631.jpg';
import moriChromeTube from '../assets/images/mori_chrome_tube_1787648799747.jpg';
import moriGlitterOmbre from '../assets/images/mori_glitter_ombre_1787648695844.jpg';
import miSwatchSpoons from '../assets/images/mi_swatch_spoons_1787648325802.jpg';
import miPinkMarble from '../assets/images/mi_pink_marble_1787648466205.jpg';
import miBeigeSpeckled from '../assets/images/mi_beige_speckled_1787648591152.jpg';
import miGalaxyStone from '../assets/images/mi_galaxy_stone_1787648520430.jpg';
import miMagazineFrench from '../assets/images/mi_magazine_french_1787648749012.jpg';
import miMatteCamel from '../assets/images/mi_matte_camel_1787648620633.jpg';

export const NAIL_MOODS: NailMood[] = [
  {
    id: 'the-romantic',
    number: '01',
    title: 'THE ROMANTIC',
    subtitle: 'Mocha aura ombre, 3D porcelain floral petals & delicate gold beads.',
    tag: 'Feminine & Artisanal',
    description: 'Inspired by warm cafe afternoons, delicate hand-sculpted flowers with molten gold sphere centers, and retro chocolate polka dot tips.',
    keywords: ['Mocha Aura', '3D Flower', 'Polka Dots', 'Gold Beads', 'Almond Shape', 'Warm Neutrals'],
    palette: [
      { name: 'Mocha Aura', hex: '#6F4E37' },
      { name: 'Oat Milk Cream', hex: '#F5EBE1' },
      { name: 'Molten Gold', hex: '#D4AF37' },
      { name: 'Dark Chocolate', hex: '#3B2314' }
    ],
    image: mochaPolkaFloral,
    secondaryImage: miBrownSwirls,
    finish: 'Aura Ombre & 3D Sculpted Petals',
    vibeQuote: '“Like a handwritten love letter you carry on your fingertips.”',
    recommendedShapes: ['Almond', 'Soft Oval', 'Medium Coffin'],
    outfitPairings: ['Light wash denim', 'Chunky molten gold rings', 'Cream knit cardigans', 'Vintage leather'],
    stylingTips: 'Pair with statement gold star and dome rings over light blue denim for the ultimate photo moment.'
  },
  {
    id: 'the-minimalist',
    number: '02',
    title: 'THE MINIMALIST',
    subtitle: 'Pearlized glazed chrome, effortless sheer glow and understated quiet luxury.',
    tag: 'Clean Girl & Chic',
    description: 'The art of quiet luxury. Sheer pearlized blush chrome glazed bases, micro French smile lines, and impeccable high-sheen definition. Never loud, always memorable.',
    keywords: ['Pearlized Blush', 'Glazed Chrome', 'Nude Glaze', 'Soft Rose', 'Milky White', 'Quiet Luxury'],
    palette: [
      { name: 'Pearlized Blush', hex: '#E8CFC9' },
      { name: 'Warm Alabaster', hex: '#FAF6F0' },
      { name: 'Sheer Cashmere', hex: '#DFD3C3' },
      { name: 'Silk Sheen', hex: '#FFFFFF' }
    ],
    image: pearlizedBlushChrome,
    secondaryImage: miCrispFrench,
    finish: 'Pearlized Glazed Chrome & Milky Sheer',
    vibeQuote: '“Simplicity is not the absence of clutter, but the mastery of proportion.”',
    recommendedShapes: ['Almond', 'Short Square', 'Active Oval'],
    outfitPairings: ['Draped white satin silk', 'Emerald-cut diamond rings', 'Eternity pave bands', 'Linen blazers'],
    stylingTips: 'Pair with sparkling diamond eternity bands over crisp silk for a timeless bridal and editorial glow.'
  },
  {
    id: 'the-statement',
    number: '03',
    title: 'THE STATEMENT',
    subtitle: 'Deep wine burgundy, tortoiseshell leopard & crystal starbursts.',
    tag: 'Bold & Sultry',
    description: 'High voltage contrasts, tortoiseshell amber leopard spots, jelly berry French tips with rhinestone accents, and deep bordeaux gloss.',
    keywords: ['Burgundy Wine', 'Tortoiseshell', 'Berry French', 'Rhinestone Stars', 'High Contrast'],
    palette: [
      { name: 'Deep Bordeaux', hex: '#4A0E17' },
      { name: 'Berry Jelly', hex: '#8F2630' },
      { name: 'Amber Tortoise', hex: '#8B4513' },
      { name: 'Crystal Spark', hex: '#FAF9F6' }
    ],
    image: moriBerryRibbon,
    secondaryImage: moriNavyGold,
    finish: 'High-Gloss Jelly & Crystal Studding',
    vibeQuote: '“Why whisper when your hands can conduct the symphony?”',
    recommendedShapes: ['Almond', 'Long Coffin', 'Sculpted Stiletto'],
    outfitPairings: ['Textured white linen', 'Chunky hammered gold rings', 'Little black dresses', 'Structured blazers'],
    stylingTips: 'Stack vintage medallion and textured gold bands across multiple fingers for dramatic warmth.'
  },
  {
    id: 'the-cool-girl',
    number: '04',
    title: 'THE COOL GIRL',
    subtitle: 'Y2K zebra French, magenta croc print & gothic white starburst.',
    tag: 'Eclectic & Edgy',
    description: 'Intentionally bold and eclectic. Zebra print smile lines, magenta snake/croc textures with silver chrome spheres, and gothic stars.',
    keywords: ['Zebra French', 'Polka Dot French', 'Magenta Croc', 'Gothic Star', 'Chrome Pearls'],
    palette: [
      { name: 'Zebra Noir', hex: '#111111' },
      { name: 'Magenta Pop', hex: '#B8255F' },
      { name: 'Silver Pearl', hex: '#E5E7EB' },
      { name: 'Sheer Glaze', hex: '#FDFBF7' }
    ],
    image: moriOrangePop,
    secondaryImage: lightBlueMirrorChrome,
    finish: '3D Chrome Studs & Glossy Animalia',
    vibeQuote: '“Never playing by the rules, but always setting the standard.”',
    recommendedShapes: ['Medium Almond', 'Tapered Square', 'Stiletto'],
    outfitPairings: ['Distressed baggy denim', 'Silver chrome jewelry', 'Chunky platforms', 'Graphic baby tees'],
    stylingTips: 'Mix silver and gold rings effortlessly to match the eclectic Y2K energy of the nail art.'
  },
  {
    id: 'the-classic',
    number: '05',
    title: 'THE CLASSIC',
    subtitle: 'Denim blue aura, midnight navy tips & porcelain floral art.',
    tag: 'Iconic & Refreshing',
    description: 'Airbrushed denim blue aura ombre, crisp midnight navy French curves, and delicate white porcelain petals with gold bead centers.',
    keywords: ['Denim Aura', 'Navy French', 'Porcelain Flora', 'Gold Accents', 'Almond Shape'],
    palette: [
      { name: 'Midnight Navy', hex: '#1B2A47' },
      { name: 'Denim Aura', hex: '#4A6B82' },
      { name: 'Porcelain White', hex: '#FAF9F6' },
      { name: 'Vintage Gold', hex: '#D4AF37' }
    ],
    image: moriDenimColorblock,
    secondaryImage: midnightBlueCelestialAura,
    finish: 'Airbrush Aura & High-Gloss Topcoat',
    vibeQuote: '“Trends pass, but a deep royal blue floral manicure is eternal.”',
    recommendedShapes: ['Medium Almond', 'Short Oval', 'Classic Square'],
    outfitPairings: ['Chunky gold rope rings', 'Nameplate ring bands', 'Vintage wash jeans', 'Silk button-downs'],
    stylingTips: 'An almond silhouette elongates fingers, framed by contrasting navy French lines.'
  },
  {
    id: 'the-playful-one',
    number: '06',
    title: 'THE PLAYFUL ONE',
    subtitle: 'Butter yellow, 24K gold chrome celestial suns & seashell textures.',
    tag: 'Celestial & Radiant',
    description: 'Pastel butter yellow French arches, 3D embossed seashell ridges, and 24K liquid gold chrome celestial sun and starburst filigree.',
    keywords: ['Butter Yellow', 'Celestial Sun', 'Gold Chrome Filigree', 'Seashell 3D', 'Radiant'],
    palette: [
      { name: 'Butter Glaze', hex: '#FDF0CD' },
      { name: 'Liquid 24K Gold', hex: '#D4AF37' },
      { name: 'Rosewater Base', hex: '#F5DDD8' },
      { name: 'Pure Pearl', hex: '#FFFFFF' }
    ],
    image: miYellowFrench,
    secondaryImage: matchaGreenIcedLatte,
    finish: '3D Liquid Chrome & Seashell Embossing',
    vibeQuote: '“Your fingers are miniature canvases — paint them with pure sunlit joy.”',
    recommendedShapes: ['Almond', 'Soft Stiletto', 'Squoval'],
    outfitPairings: ['Pave crystal eternity bands', 'Solitaire rings', 'Warm linen trench coats', 'Gold huggies'],
    stylingTips: 'Let the raised 3D gold chrome filigree catch the natural sunlight for mesmerizing dimensional glow.'
  }
];

export const PRESS_ON_LOOKS: PressOnLook[] = [
  {
    id: 'look-1',
    title: 'Mocha Aura & 3D Floral Polka Dots',
    moodId: 'the-romantic',
    moodName: 'The Romantic',
    shape: 'Almond',
    length: 'Medium',
    finish: 'Aura Ombre & 3D Petals',
    tags: ['Customer Favorite', 'Mocha Aura', '3D Floral', 'Gold Beads'],
    image: mochaPolkaFloral,
    description: 'Translucent mocha brown aura ombre with micro gold studs, chocolate polka dots on cream tips, and hand-sculpted 3D porcelain flower with gold ball core.',
    aestheticNotes: 'Photographed outdoors on light wash denim with chunky molten gold rings.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-blush-chrome',
    title: 'Pearlized Glazed Blush Chrome',
    moodId: 'the-minimalist',
    moodName: 'The Minimalist',
    shape: 'Almond',
    length: 'Medium',
    finish: 'Glazed Iridescent Chrome',
    tags: ['Pearlized Glaze', 'Blush Chrome', 'Bridal Luxury'],
    image: pearlizedBlushChrome,
    description: 'Ethereal glazed chrome blush pink with liquid mirror pearlescent sheen that catches the light like molten draped silk.',
    aestheticNotes: 'Styled with an emerald-cut three-stone diamond ring and eternity pave bands over white satin silk.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-matcha-latte',
    title: 'Iced Matcha Pearl Chrome Glaze',
    moodId: 'the-playful-one',
    moodName: 'The Playful One',
    shape: 'Oval',
    length: 'Medium',
    finish: 'Pearlescent Pastel Chrome',
    tags: ['Matcha Green', 'Sunlit Glaze', 'Golden Hour'],
    image: matchaGreenIcedLatte,
    description: 'Sunlit pastel iced matcha green with a luminous pearlescent chrome reflection and golden hour brilliance.',
    aestheticNotes: 'Photographed outdoors with an iced matcha latte under clear blue skies with chunky gold rings.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-light-blue-chrome',
    title: 'Icy Baby Blue Mirror Chrome',
    moodId: 'the-cool-girl',
    moodName: 'The Cool Girl',
    shape: 'Almond',
    length: 'Long',
    finish: 'Liquid Mirror Chrome',
    tags: ['Light Blue', 'Mirror Chrome', 'High Shine'],
    image: lightBlueMirrorChrome,
    description: 'High-shine icy baby blue mirror chrome with reflective liquid silver glazed sheen and clean architectural almond curves.',
    aestheticNotes: 'Paired with sparkling diamond rings and fine line wrist tattoos against crisp white backdrop.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-midnight-celestial',
    title: 'Midnight Navy Aura & 3D Croc Celestial',
    moodId: 'the-classic',
    moodName: 'The Classic',
    shape: 'Almond',
    length: 'Long',
    finish: 'Aura Ombre & 3D Croc Texture',
    tags: ['Midnight Blue', 'Celestial Stars', '3D Croc', 'Gold Studs'],
    image: midnightBlueCelestialAura,
    description: 'Deep midnight navy aura gradient with sculpted 3D croc texture, royal blue French tips, golden celestial star filigree, and micro gold sphere studs.',
    aestheticNotes: 'Styled with a gold Virgo pendant necklace and sparkling eternity bands on ribbed dark blue fabric.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-2',
    title: 'Burgundy Jelly French & Tortoiseshell Leopard',
    moodId: 'the-statement',
    moodName: 'The Statement',
    shape: 'Almond',
    length: 'Medium',
    finish: 'Jelly Glass & Crystal Starburst',
    tags: ['Autumn Luxury', 'Tortoiseshell', 'Burgundy Wine'],
    image: moriBerryRibbon,
    description: 'Deep plum and bordeaux wine gloss with berry jelly french tips, corner crystal rhinestones, amber tortoiseshell accents, and starburst crystals.',
    aestheticNotes: 'Styled with hammered gold textured rings and signet coins against plaster backdrop.',
    reusableTimes: 'Up to 5+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-3',
    title: 'Denim Aura & Navy French Porcelain Blossom',
    moodId: 'the-classic',
    moodName: 'The Classic',
    shape: 'Almond',
    length: 'Long',
    finish: 'Airbrush Aura & Hand-Painted Flora',
    tags: ['Denim Trend', 'Navy French', 'Floral Art'],
    image: moriDenimColorblock,
    description: 'Airbrushed denim blue aura centers, deep midnight navy French tips, and delicate white porcelain petals with navy centers and gold bead accents.',
    aestheticNotes: 'Captured through camera viewfinder with double band chunky gold rings.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-4',
    title: 'Y2K Eclectic Zebra, Croc & Black Starburst',
    moodId: 'the-cool-girl',
    moodName: 'The Cool Girl',
    shape: 'Almond',
    length: 'Medium',
    finish: '3D Chrome Studs & Eclectic Art',
    tags: ['Y2K Style', 'Zebra French', 'Gothic Star'],
    image: moriOrangePop,
    description: 'High-contrast zebra print French tips, polka dot arches, magenta crocodile skin texture with 3D silver chrome pearls, and glossy black with bold white star.',
    aestheticNotes: 'Maximalist tactile texture mix that looks incredible in direct flash photography.',
    reusableTimes: 'Up to 5+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-5',
    title: 'Celestial Butter Yellow & 24K Sunburst Filigree',
    moodId: 'the-playful-one',
    moodName: 'The Playful One',
    shape: 'Almond',
    length: 'Medium',
    finish: '3D Chrome Filigree & Shell Emboss',
    tags: ['Butter Yellow', 'Celestial Sun', '24K Gold'],
    image: miYellowFrench,
    description: 'Soft butter yellow french arcs, 3D seashell ridged pinky, and raised 24K liquid gold chrome celestial sunburst and star frames over sheer milky pink.',
    aestheticNotes: 'Elegantly framed with dainty pavé diamond eternity bands and solitaire rings.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  },
  {
    id: 'look-6',
    title: 'Cashmere Nude & Neoclassical Botanical Sketch',
    moodId: 'the-minimalist',
    moodName: 'The Minimalist',
    shape: 'Squoval',
    length: 'Short',
    finish: 'Ultra-Crisp Micro French',
    tags: ['Quiet Luxury', 'Micro French', 'Fine Line'],
    image: miCrispFrench,
    description: 'Sheer oat-milk foundation with razor-sharp micro white French smile lines and delicate botanical line art on open editorial book.',
    aestheticNotes: 'The definitive quiet luxury aesthetic for daily elegance and professional polish.',
    reusableTimes: 'Up to 6+ wears',
    wearDuration: '7–14 days per application'
  }
];

export const SHADE_CATEGORIES: ShadeCategory[] = [
  {
    id: 'blush-hour',
    name: 'BLUSH',
    tagline: 'Pearlized glazed chrome, ethereal pink sheen and draped silk reflection.',
    hex: '#E8CFC9',
    secondaryHex: '#F2D8DC',
    description: 'Ethereal glazed chrome blush with a liquid mirror iridescent finish and pearlescent shine that catches the light like molten silk.',
    vibe: 'Luminous, angelic, bridal quiet luxury, high-fashion silk finish.',
    undertoneMatch: 'Cool & Neutral rosy undertones',
    image: pearlizedBlushChrome,
    accentColors: ['#FAF2F4', '#F4DCE1', '#E8CFC9', '#C89088']
  },
  {
    id: 'matcha-mood',
    name: 'MATCHA MOOD',
    tagline: 'Iced matcha glaze, pearlescent pastel green and sunlit golden sheen.',
    hex: '#B8C5B0',
    secondaryHex: '#CADCB8',
    description: 'Sunlit pastel iced matcha green with a luminous pearlescent chrome reflection and golden hour brilliance.',
    vibe: 'Refreshing, sunlit café aesthetic, golden hour chic, earthy luxury.',
    undertoneMatch: 'Olive, Warm & Neutral undertones',
    image: matchaGreenIcedLatte,
    accentColors: ['#F1F6EC', '#CADCB8', '#9FBC8A', '#6C8160']
  },
  {
    id: 'light-blue',
    name: 'LIGHT BLUE',
    tagline: 'Icy baby blue mirror chrome, liquid silver reflection and glazed almond silhouette.',
    hex: '#B9D8EB',
    secondaryHex: '#8BB9D4',
    description: 'High-shine metallic baby blue mirror chrome with reflective liquid silver glazed sheen and clean architectural almond curves.',
    vibe: 'Icy, futuristic, reflective, cool-toned luxury.',
    undertoneMatch: 'Cool & Fair to Deep undertones',
    image: lightBlueMirrorChrome,
    accentColors: ['#EFF6FA', '#B9D8EB', '#7CAFD0', '#4A7F9F']
  },
  {
    id: 'midnight-blue',
    name: 'MIDNIGHT BLUE',
    tagline: 'Midnight royal navy aura, 24K gold starburst filigree and 3D white croc textures.',
    hex: '#182848',
    secondaryHex: '#2B4A7F',
    description: 'Deep midnight navy aura gradient with sculpted 3D croc texture, royal blue French tips, golden celestial star filigree, and micro gold sphere studs.',
    vibe: 'Celestial, dramatic, architectural, evening luxury.',
    undertoneMatch: 'All skin tones — striking high-contrast framing',
    image: midnightBlueCelestialAura,
    accentColors: ['#182848', '#2B4A7F', '#8DAEBE', '#D4AF37']
  },
  {
    id: 'barely-there',
    name: 'BARELY THERE',
    tagline: 'Soft nudes, sheer creams and quiet luxury natural tones.',
    hex: '#F2E8DF',
    secondaryHex: '#DFD2C4',
    description: 'Understated elegance in its purest form. Formulated to enhance your natural nail bed with a healthy, luminous glow.',
    vibe: 'Clean, effortless, universally flattering, boardroom to weekend brunch.',
    undertoneMatch: 'Warm, Olive & Neutral undertones',
    image: miCrispFrench,
    accentColors: ['#FAF6F0', '#EFE7DA', '#DFD3C3', '#C5B5A4']
  },
  {
    id: 'cherry-energy',
    name: 'CHERRY ENERGY',
    tagline: 'Deep bordeaux, tortoiseshell amber and berry jelly glass.',
    hex: '#B9474F',
    secondaryHex: '#722F37',
    description: 'Rich dark cherry and bordeaux wine paired with amber leopard tortoiseshell and crystal starburst accents.',
    vibe: 'Confident, sultry, iconic, magnetic.',
    undertoneMatch: 'All undertones — a universal power move',
    image: moriBerryRibbon,
    accentColors: ['#D64550', '#B9474F', '#8F2630', '#5E1920']
  },
  {
    id: 'butter-soft',
    name: 'BUTTER SOFT',
    tagline: 'Warm butter yellow, celestial 24K suns and seashell texture.',
    hex: '#F3D982',
    secondaryHex: '#DFBF55',
    description: 'Pastel butter yellow French tips with liquid 24K gold chrome celestial sunbursts and 3D seashell ridges.',
    vibe: 'Sunny, celestial, modern, playful luxury.',
    undertoneMatch: 'Warm, Golden & Deep undertones',
    image: miYellowFrench,
    accentColors: ['#FFF8E1', '#F7E7A9', '#F3D982', '#E2BD44']
  },
  {
    id: 'make-it-shine',
    name: 'MAKE IT SHINE',
    tagline: '24K gold foil flakes, liquid chrome filigree and champagne glitter.',
    hex: '#D9D7D2',
    secondaryHex: '#B5B1A8',
    description: 'Genuine gold foil flakes, raised liquid chrome suns, and shimmering champagne glitter ombré.',
    vibe: 'Futuristic, radiant, glam, celebration-ready.',
    undertoneMatch: 'Gold for warm tones, Silver for cool tones',
    image: miGoldFoilJars,
    accentColors: ['#F5F4F0', '#D9D7D2', '#BFBCB3', '#D4AF37']
  }
];

export const NAIL_CARE_STEPS: NailCareStep[] = [
  {
    id: 'prep',
    stepNumber: '01',
    title: 'PREP',
    subtitle: 'The secret foundation for 2+ weeks of flawless wear.',
    duration: '3–5 Minutes',
    summary: 'A clean, dry nail plate creates the strongest bond between adhesive and your natural nail.',
    tips: [
      'Gently push back cuticles using the wooden cuticle stick to maximize your nail plate area.',
      'Lightly buff the surface of your natural nail with the fine-grit buffer to remove natural oils (gentle circular motions).',
      'Wipe each nail thoroughly with the alcohol prep pad and allow to air-dry completely for 15 seconds.'
    ],
    doList: [
      'Size each nail before starting application',
      'Focus on dehydrating the sidewalls and cuticle rim',
      'Use light, feathery buffing strokes'
    ],
    dontList: [
      'Do not apply cuticle oil or hand lotion before application',
      'Do not over-file the natural nail bed'
    ],
    image: miCrispFrench,
    iconName: 'Sparkles'
  },
  {
    id: 'apply',
    stepNumber: '02',
    title: 'APPLY',
    subtitle: 'Seamless salon precision in under 10 minutes.',
    duration: '5–8 Minutes',
    summary: 'Master the 45-degree slide angle to prevent air bubbles and create a flush, natural cuticle seal.',
    tips: [
      'Choose adhesive tabs (for 3–7 day flexible wear) or brush-on salon glue (for 14+ day maximum hold).',
      'Align the press-on base at a 45-degree angle starting right at the cuticle line.',
      'Press down firmly and hold continuous pressure for 30 seconds, smoothing out towards the free edge.'
    ],
    doList: [
      'Start with your non-dominant hand first',
      'Save your thumbs for last (they are your best tool)',
      'Apply even, firm pressure across the entire nail'
    ],
    dontList: [
      'Do not let glue flood onto your skin or cuticles',
      'Do not wash hands with hot water for the first 2 hours'
    ],
    image: mochaPolkaFloral,
    iconName: 'HeartHandshake'
  },
  {
    id: 'care',
    stepNumber: '03',
    title: 'CARE',
    subtitle: 'Keep your manicure looking salon-fresh day after day.',
    duration: 'Daily Habit (30 Secs)',
    summary: 'Simple daily rituals protect your press-on finish and nourish your natural nail matrix.',
    tips: [
      'Massage a drop of pure jojoba or vitamin E cuticle oil around your nail beds every morning and night.',
      'Wear protective gloves when doing heavy household chores or handling harsh cleaning solvents.',
      'Use your finger pads rather than nail tips when opening cans or typing heavily.'
    ],
    doList: [
      'Apply cuticle oil regularly',
      'Keep a mini nail file in your handbag for quick edge smoothing',
      'Pat hands dry gently after washing'
    ],
    dontList: [
      'Do not use your nails as tools to pry or scrape',
      'Avoid prolonged soaking in scalding hot baths or saunas'
    ],
    image: moriRoseBouquet,
    iconName: 'Droplet'
  },
  {
    id: 'remove',
    stepNumber: '04',
    title: 'REMOVE',
    subtitle: 'Gentle, zero-damage release that protects your natural nails.',
    duration: '10–15 Minutes',
    summary: 'Never rip or force press-ons off. A warm soothing oil bath melts the adhesive bond effortlessly.',
    tips: [
      'Fill a small bowl with warm water, gentle soap, and a few pumps of olive or coconut oil.',
      'Soak your fingertips for 10–12 minutes until you feel the bond softening.',
      'Gently slide the wooden cuticle stick along the edges to ease the press-on off smoothly.'
    ],
    doList: [
      'Let the warm oil dissolve the bond naturally',
      'Store your removed press-on nails in their keepsake case for future reuse',
      'Gently buff away any remaining glue residue with the sponge buffer'
    ],
    dontList: [
      'Never pry or rip nails off dry — this can tear keratin layers',
      'Avoid pure acetone if you plan to reuse your press-ons'
    ],
    image: moriWhiteRibbon,
    iconName: 'ShieldCheck'
  },
  {
    id: 'reset',
    stepNumber: '05',
    title: 'RESET',
    subtitle: 'Nourish your natural nails and prep for your next look.',
    duration: 'Self-Care Ritual',
    summary: 'The transitional breathing space for healthy, thriving, resilient natural nail beds.',
    tips: [
      'Apply a strengthening keratin serum or nourishing ridge filler to bare natural nails.',
      'Massage your hands with a rich shea butter cream from wrists to fingertips.',
      'Take 24 hours of bare breathability if desired, or immediately switch into your next mood set!'
    ],
    doList: [
      'Celebrate how healthy your natural nails remain',
      'Organize your press-on collection for your upcoming outfit or event',
      'Stay hydrated to boost natural keratin production'
    ],
    dontList: [
      'Do not rush into peeling off damaged natural nail layers',
      'Do not skip moisturizer after removing old sets'
    ],
    image: miMatteCamel,
    iconName: 'Sparkles'
  }
];

export const NAIL_STORIES: NailStory[] = [
  {
    id: 'the-psychology-of-red-nails',
    title: 'THE MOCHA & POLKA DOT RENAISSANCE',
    category: 'Artisanal Trend',
    readTime: '4 min read',
    date: 'Atelier Spotlight',
    excerpt: 'Why warm chocolate mocha tones, 3D porcelain flowers, and playful polka dots are defining this season.',
    coverImage: mochaPolkaFloral,
    secondaryImage: miBrownSwirls,
    author: 'Nailsbylove_ Atelier',
    quote: '“The smallest 3D porcelain petal and gold stud transforms your manicure into wearable fine jewelry.”',
    content: [
      {
        heading: 'The Art of Warm Earthy Ombre',
        paragraph: 'Warm mocha brown aura gradients create a soft, glowing halo effect across the nail bed. Combined with delicate hand-painted polka dots and sculpted 3D porcelain floral petals with solid gold bead cores, this look balances sweetness with luxurious tactile depth.'
      },
      {
        heading: 'Styling with Gold Rings & Denim',
        paragraph: 'The contrast of warm brown lacquer with chunky molten gold rings and casual light-wash denim creates an effortless street-style aesthetic that translates from daytime coffee runs to candlelit dinners.'
      }
    ],
    paletteHighlight: [
      { name: 'Mocha Aura', hex: '#6F4E37' },
      { name: 'Oat Milk Cream', hex: '#F5EBE1' },
      { name: 'Molten Gold', hex: '#D4AF37' }
    ]
  },
  {
    id: 'the-perfect-nude-does-exist',
    title: 'BURGUNDY & TORTOISESHELL LUXURY',
    category: 'Masterclass',
    readTime: '3 min read',
    date: 'Autumn Edit',
    excerpt: 'Deep plum wines, jelly french tips, and amber tortoiseshell patterns for high-impact sophistication.',
    coverImage: moriBerryRibbon,
    secondaryImage: moriNavyGold,
    author: 'Nailsbylove_ Editorial',
    quote: '“Tortoiseshell is nature’s most sophisticated neutral, especially when framed in deep bordeaux.”',
    content: [
      {
        heading: 'Layering Jelly Textures & Amber Spots',
        paragraph: 'By layering translucent amber jelly with rich espresso spots and topping it with a high-shine glaze, tortoiseshell nails gain an almost three-dimensional optical depth reminiscent of luxury vintage eyewear and accessories.'
      },
      {
        heading: 'The Rhinestone Starburst Accent',
        paragraph: 'Adding microscopic corner crystal rhinestones and starburst motifs brings a gentle twinkle under evening ambient lighting.'
      }
    ],
    paletteHighlight: [
      { name: 'Deep Bordeaux', hex: '#4A0E17' },
      { name: 'Amber Tortoise', hex: '#8B4513' },
      { name: 'Crystal Spark', hex: '#FAF9F6' }
    ]
  },
  {
    id: 'chrome-after-dark',
    title: 'DENIM AURA & PORCELAIN FLORA',
    category: 'Trend Report',
    readTime: '4 min read',
    date: 'Color Feature',
    excerpt: 'Airbrushed denim blue, deep midnight French tips, and delicate hand-crafted floral accents.',
    coverImage: moriDenimColorblock,
    secondaryImage: miBlueSpeckled,
    author: 'Nailsbylove_ Editorial',
    quote: '“Denim blue is the ultimate modern neutral — crisp, refreshing, and endlessly versatile.”',
    content: [
      {
        heading: 'The Rise of Denim Aura Nails',
        paragraph: 'Moving beyond standard baby blue, denim aura uses an airbrushed radial gradient that mimics worn vintage jeans, contrasted against razor-sharp midnight navy smile lines and dainty white floral petals.'
      },
      {
        heading: 'Gold Bead Centers & Chunky Bands',
        paragraph: 'Each painted petal is crowned with a tiny golden bead, creating harmonious symmetry with statement gold rope and nameplate rings.'
      }
    ],
    paletteHighlight: [
      { name: 'Midnight Navy', hex: '#1B2A47' },
      { name: 'Denim Aura', hex: '#4A6B82' },
      { name: 'Vintage Gold', hex: '#D4AF37' }
    ]
  },
  {
    id: 'little-details-big-mood',
    title: 'CELESTIAL BUTTER YELLOW & 24K FILIGREE',
    category: 'Philosophy',
    readTime: '3 min read',
    date: 'Mindful Style',
    excerpt: '3D liquid gold sunbursts, star frames, and seashell ridges over pastel butter yellow.',
    coverImage: miYellowFrench,
    secondaryImage: moriAuraChrome,
    author: 'Nailsbylove_ Editorial',
    quote: '“A golden celestial sun on your fingertip is a private spark of warmth with every glance.”',
    content: [
      {
        heading: 'The Magic of Raised 3D Chrome Filigree',
        paragraph: 'Using non-wipe 3D sculpting gels dusted with 24K gold chrome powder creates tactile dimensional suns and astrological frames that elevate press-ons into true museum-quality artifacts.'
      },
      {
        heading: 'Seashell Ridge Detailing',
        paragraph: 'The sculpted seashell ridge on the pinky nail adds organic texture, harmonizing beautifully with smooth butter yellow french lines.'
      }
    ],
    paletteHighlight: [
      { name: 'Butter Glaze', hex: '#FDF0CD' },
      { name: 'Liquid 24K Gold', hex: '#D4AF37' },
      { name: 'Rosewater Base', hex: '#F5DDD8' }
    ]
  }
];

export const INSTAGRAM_PROFILE_DATA = {
  handle: 'nailsbylove_e',
  name: 'Artist',
  bioHeadline: 'NailsByLoveE where every set eats 💗',
  tagline: 'NAILS • LOVE • YOU',
  postsCount: 6,
  followersCount: 14800,
  followingCount: 482,
  mutualFollowers: ['_mi_nail_studio', 'mori____lapki', '24 others'],
  posts: [
    {
      id: 'ig-post-1',
      title: 'Mocha Aura & 3D Floral Polka Dots',
      image: mochaPolkaFloral,
      likes: 842,
      caption: 'Every set eats 💗 Mocha aura ombre with cream polka dot tips, 3D porcelain flower petals and gold bead cores ✨ #NailsByLoveE #MochaAura #3DFlower',
      date: '2 DAYS AGO',
      tags: ['Mocha Aura', 'Polka Dots', '3D Flower', 'Gold Rings']
    },
    {
      id: 'ig-post-2',
      title: 'Burgundy Wine & Tortoiseshell Leopard',
      image: moriBerryRibbon,
      likes: 620,
      caption: 'Deep bordeaux gloss, berry jelly french with rhinestone corner studs & tortoiseshell amber leopard spots 🐆🍷 #NailsByLoveE #BurgundyNails #Tortoise',
      date: '4 DAYS AGO',
      tags: ['Burgundy Wine', 'Tortoiseshell', 'Berry French']
    },
    {
      id: 'ig-post-3',
      title: 'Denim Aura & Midnight Navy Porcelain Flora',
      image: moriDenimColorblock,
      likes: 715,
      caption: 'Airbrushed denim blue aura with navy french curves and porcelain floral petals 💙 In love with this camera viewfinder frame! #DenimNails #NailInspo',
      date: '1 WEEK AGO',
      tags: ['Denim Aura', 'Navy French', 'Floral Art']
    },
    {
      id: 'ig-post-4',
      title: 'Y2K Eclectic Zebra & Black Starburst Pearl',
      image: moriOrangePop,
      likes: 910,
      caption: 'Zebra French, polka dot arches, magenta croc texture with silver pearls & bold white star on black ✨ #Y2KManicure #EclecticNails',
      date: '1 WEEK AGO',
      tags: ['Zebra French', 'Y2K Nails', 'Gothic Star']
    },
    {
      id: 'ig-post-5',
      title: 'Celestial Butter Yellow & 24K Sunburst Filigree',
      image: miYellowFrench,
      likes: 850,
      caption: 'Butter yellow French tips with 24K liquid gold chrome celestial sunbursts and 3D seashell ridges ☀️✨ #ButterYellow #CelestialNails',
      date: '2 WEEKS AGO',
      tags: ['Butter Yellow', 'Celestial Sun', '24K Gold']
    },
    {
      id: 'ig-post-6',
      title: 'Neoclassical Fine-Line Sketch & Crisp French',
      image: miCrispFrench,
      likes: 678,
      caption: 'Razor-sharp micro white French on open editorial magazine with sheer oat-milk base 📖🕊️ #QuietLuxury #EditorialNails',
      date: '2 WEEKS AGO',
      tags: ['Quiet Luxury', 'Micro French', 'Atelier']
    }
  ]
};

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'Elena Vance',
    handle: '@elenastyle',
    avatar: miBotanicalThumb,
    image: mochaPolkaFloral,
    likes: 1420,
    caption: 'My Sunday morning with @nailsbylove_e Mocha Aura & 3D Floral set. Paired with my favorite molten gold rings and denim! 🕊️✨ #NailsByLoveE #TheRomantic',
    moodTag: 'The Romantic',
    nailStyle: 'Mocha Aura & 3D Floral'
  },
  {
    id: 'post-2',
    author: 'Chloe Dupont',
    handle: '@chloedupont_',
    avatar: miCrispFrench,
    image: miCrispFrench,
    likes: 2180,
    caption: 'Clean lines and oat milk micro-french for Paris fashion week. Took literally 8 minutes to apply! #QuietLuxury #NailsLoveYou',
    moodTag: 'The Minimalist',
    nailStyle: 'Vanilla Glaze Minimalist'
  },
  {
    id: 'post-3',
    author: 'Sienna Ray',
    handle: '@siennaray',
    avatar: moriBerryRibbon,
    image: moriBerryRibbon,
    likes: 3840,
    caption: 'Deep burgundy wine and tortoiseshell accents. Feeling unstoppable tonight ❤️‍🔥 #NailsByLoveE #CherryEnergy',
    moodTag: 'The Statement',
    nailStyle: 'Burgundy Jelly & Tortoiseshell'
  },
  {
    id: 'post-4',
    author: 'Aria Takahashi',
    handle: '@ariatk',
    avatar: moriOrangePop,
    image: moriOrangePop,
    likes: 1950,
    caption: 'The zebra stripes, magenta croc texture and gothic star combo is insane! 🪩✨ #Y2KNails',
    moodTag: 'The Cool Girl',
    nailStyle: 'Y2K Zebra & Starburst'
  },
  {
    id: 'post-5',
    author: 'Camila Rojas',
    handle: '@camilarojas',
    avatar: moriDenimColorblock,
    image: moriDenimColorblock,
    likes: 2710,
    caption: 'Denim aura with porcelain florals making my entire week feel cheerful and creative 💙🍵 #DenimAura',
    moodTag: 'The Classic',
    nailStyle: 'Denim Aura & Porcelain Flora'
  },
  {
    id: 'post-6',
    author: 'Maya Lin',
    handle: '@mayalin.studio',
    avatar: miYellowFrench,
    image: miYellowFrench,
    likes: 1640,
    caption: 'Celestial butter yellow with 24K gold sun filigree for gallery exhibition night. Reusable and gentle on my natural nails. ☀️',
    moodTag: 'The Playful One',
    nailStyle: 'Celestial Butter Yellow & Sun'
  }
];

export const NAIL_SHAPES_INFO: NailShapeInfo[] = [
  {
    id: 'almond',
    name: 'Almond',
    subtitle: 'The flattering icon',
    description: 'Tapered on the sides with a rounded peak, mimicking the silhouette of a natural almond. Elongates the fingers and lends instant romantic grace.',
    flatteringFor: 'All hand types, especially shorter nail beds desiring visual length.',
    vibe: 'Feminine, refined, elongating, romantic.',
    svgPath: 'M 10 90 C 10 40 30 10 50 5 C 70 10 90 40 90 90 Z'
  },
  {
    id: 'oval',
    name: 'Oval',
    subtitle: 'The timeless classic',
    description: 'Curved gently along the natural cuticle perimeter. Durable, practical, and effortlessly elegant for daily wear and active lifestyles.',
    flatteringFor: 'Narrow to medium nail beds, offering a natural and delicate profile.',
    vibe: 'Effortless, clean, everyday chic.',
    svgPath: 'M 15 90 C 15 45 25 15 50 15 C 75 15 85 45 85 90 Z'
  },
  {
    id: 'square',
    name: 'Square',
    subtitle: 'The modern architectural',
    description: 'Straight parallel sidewalls with a crisp, clean 90-degree horizontal free edge. Bold, contemporary, and fantastic for French smile lines.',
    flatteringFor: 'Long nail beds and slender fingers that can carry sharp structural definition.',
    vibe: 'Modern, crisp, Y2K chic, structured.',
    svgPath: 'M 15 90 L 15 20 L 85 20 L 85 90 Z'
  },
  {
    id: 'coffin',
    name: 'Coffin / Ballerina',
    subtitle: 'The glamorous runway',
    description: 'Tapering in sharply towards the tip with a blunt, squared-off finish. The ultimate shape for high-fashion statements and nail art detail.',
    flatteringFor: 'Longer lengths and medium-to-wide nail beds desiring high drama.',
    vibe: 'Glamorous, bold, editorial, trend-setting.',
    svgPath: 'M 10 90 L 25 20 L 75 20 L 90 90 Z'
  },
  {
    id: 'stiletto',
    name: 'Stiletto',
    subtitle: 'The fearless statement',
    description: 'Sculpted to a dramatic sharp point. Fierce, artistic, and guaranteed to turn every gesture into an unforgettable moment.',
    flatteringFor: 'Special occasions, editorial shoots, and high-impact evenings.',
    vibe: 'Fierce, unapologetic, avant-garde.',
    svgPath: 'M 10 90 L 50 5 L 90 90 Z'
  }
];
