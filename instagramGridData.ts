import mi_swatch_spoons from '../assets/images/mocha_aura_polka_flower_1787732542221.jpg';
import mi_brown_swirls from '../assets/images/mocha_aura_polka_flower_1787732542221.jpg';
import mi_sketch_tattoos from '../assets/images/mi_sketch_tattoos_1787648450358.jpg';
import mi_blue_speckled from '../assets/images/denim_aura_porcelain_1787732491174.jpg';
import mi_pink_marble from '../assets/images/mi_pink_marble_1787648466205.jpg';
import mi_beige_speckled from '../assets/images/mi_beige_speckled_1787648591152.jpg';
import mi_botanical_thumb from '../assets/images/mi_botanical_thumb_1787648715953.jpg';
import mi_crisp_french from '../assets/images/mi_crisp_french_1787648605187.jpg';
import mi_gold_foil_jars from '../assets/images/mi_gold_foil_jars_1787648371488.jpg';
import mi_yellow_french from '../assets/images/celestial_butter_gold_1787732506459.jpg';
import mi_corduroy_waves from '../assets/images/mi_corduroy_waves_1787648500278.jpg';
import mi_candy_confetti from '../assets/images/y2k_zebra_croc_stars_1787732476266.jpg';
import mi_galaxy_stone from '../assets/images/mi_galaxy_stone_1787648520430.jpg';
import mi_magazine_french from '../assets/images/mi_magazine_french_1787648749012.jpg';
import mi_matte_camel from '../assets/images/mi_matte_camel_1787648620633.jpg';

import mori_terrazzo_chips from '../assets/images/mori_terrazzo_chips_1787648386462.jpg';
import mori_succulent_shelf from '../assets/images/mori_succulent_shelf_1787648533924.jpg';
import mori_rose_bouquet from '../assets/images/mori_rose_bouquet_1787648632817.jpg';
import mori_white_ribbon from '../assets/images/mori_white_ribbon_1787648650988.jpg';
import mori_watercolor_pastel from '../assets/images/mori_watercolor_pastel_1787648766418.jpg';
import mori_green_wavy from '../assets/images/mori_green_wavy_1787648399962.jpg';
import mori_orange_pop from '../assets/images/y2k_zebra_croc_stars_1787732476266.jpg';
import mori_easy_gel from '../assets/images/mori_easy_gel_1787648552631.jpg';
import mori_denim_colorblock from '../assets/images/denim_aura_porcelain_1787732491174.jpg';
import mori_lavender_burlap from '../assets/images/mori_lavender_burlap_1787648430158.jpg';
import mori_navy_gold from '../assets/images/bordeaux_tortoise_stars_1787732522078.jpg';
import mori_berry_ribbon from '../assets/images/bordeaux_tortoise_stars_1787732522078.jpg';
import mori_aura_chrome from '../assets/images/celestial_butter_gold_1787732506459.jpg';
import mori_chrome_tube from '../assets/images/mori_chrome_tube_1787648799747.jpg';
import mori_glitter_ombre from '../assets/images/mori_glitter_ombre_1787648695844.jpg';

// Exact generated images matching nailsbylove_e screenshot
import silverStarNails from '../assets/images/insta_silver_star_nails_1787738304803.jpg';
import blueStarCollage from '../assets/images/insta_blue_star_collage_1787738320381.jpg';
import pinkStripesTable from '../assets/images/insta_pink_stripes_table_1787738339847.jpg';
import maroonFloralCuff from '../assets/images/insta_maroon_floral_cuff_1787738366552.jpg';
import nailsbyloveCard from '../assets/images/insta_nailsbylove_card_1787738382197.jpg';

export interface InstagramGridPost {
  id: string;
  account: 'nailsbylove_e' | '_mi_nail_studio' | 'mori____lapki';
  image: string;
  title: string;
  caption: string;
  category: 'minimal' | 'speckled' | 'foil' | 'color' | 'glazed' | 'atelier';
  likes: number;
  comments: number;
  shape: string;
  palette: string[];
  tags: string[];
  date: string;
  isLiked?: boolean;
  mediaType?: 'image' | 'reel' | 'carousel';
}

// 1. EXACT POSTS FROM @nailsbylove_e (Primary Feed from Screenshot)
export const NAILS_BY_LOVE_E_POSTS: InstagramGridPost[] = [
  {
    id: 'love-1',
    account: 'nailsbylove_e',
    image: silverStarNails,
    title: 'Silver Chrome Starbursts & Disco Tiles',
    caption: 'Mirror glaze chrome stars that catch every beam of light ✨ The ultimate weekend party set. Crafted on short square natural press-ons.',
    category: 'glazed',
    likes: 142,
    comments: 18,
    shape: 'Short Square',
    palette: ['#C0C0C0', '#E5E4E2', '#24201F', '#F7EDE9'],
    tags: ['#SilverChrome', '#StarNails', '#MirrorGlaze', '#NailsByLoveE'],
    date: '2 DAYS AGO',
    mediaType: 'carousel'
  },
  {
    id: 'love-2',
    account: 'nailsbylove_e',
    image: blueStarCollage,
    title: 'Navy Starbursts & Editorial Pinstripe Mood',
    caption: 'Pinstripe moodboard moments 💙 Deep navy French tips with micro airbrushed stars, glitter tiles and sticker collages.',
    category: 'color',
    likes: 189,
    comments: 24,
    shape: 'Squoval',
    palette: ['#0B1B3D', '#4169E1', '#F7EDE9', '#FFFFFF'],
    tags: ['#BlueFrench', '#CelestialStars', '#PinstripeAesthetic', '#CustomPressOns'],
    date: '4 DAYS AGO',
    mediaType: 'carousel'
  },
  {
    id: 'love-3',
    account: 'nailsbylove_e',
    image: pinkStripesTable,
    title: 'Blush French & Coquette Bow Wax Seal',
    caption: 'The romantic pink striped editorial set 🎀 Featuring delicate blush smile lines, wax seal accents and xoxo details.',
    category: 'minimal',
    likes: 215,
    comments: 31,
    shape: 'Almond',
    palette: ['#FAD2E1', '#E8CFC9', '#FFFFFF', '#C86D62'],
    tags: ['#PinkFrench', '#WaxSeal', '#CoquetteNails', '#NailsByLoveE'],
    date: '1 WEEK AGO',
    mediaType: 'carousel'
  },
  {
    id: 'love-4',
    account: 'nailsbylove_e',
    image: maroonFloralCuff,
    title: 'Maroon Cuff Polka Dot French & Citrus',
    caption: 'Summer floral micro French with retro polka dots and warm citrus vibes 🍊🌸 where every set eats!',
    category: 'color',
    likes: 198,
    comments: 22,
    shape: 'Short Square',
    palette: ['#800020', '#FFA500', '#FAD2E1', '#2D5A27'],
    tags: ['#FloralNails', '#PolkaDotFrench', '#HandPaintedArt', '#SummerVibes'],
    date: '2 WEEKS AGO',
    mediaType: 'carousel'
  },
  {
    id: 'love-5',
    account: 'nailsbylove_e',
    image: nailsbyloveCard,
    title: 'Official NailsByLove_e Atelier Monogram',
    caption: 'NAILS • LOVE • YOU 💗 Welcoming you to the new atelier space. Handcrafted luxury press-on sets made to measure.',
    category: 'atelier',
    likes: 310,
    comments: 45,
    shape: 'Atelier Card',
    palette: ['#FAD2E1', '#24201F', '#E8CFC9', '#FFFFFF'],
    tags: ['#NailsByLoveE', '#LuxuryPressOns', '#NailAtelier', '#Branding'],
    date: '3 WEEKS AGO',
    mediaType: 'image'
  }
];

// 2. STUDIO ARCHIVE POSTS (Translated into English)
export const MI_NAIL_STUDIO_POSTS: InstagramGridPost[] = [
  {
    id: 'mi-1',
    account: '_mi_nail_studio',
    image: mi_swatch_spoons,
    title: 'Morning Sun Swatch Spoons',
    caption: 'Sunny morning at the atelier ☀️ Swatching new milky hues and sheer nude gel bases for the seasonal collection.',
    category: 'atelier',
    likes: 418,
    comments: 29,
    shape: 'Salon Swatch',
    palette: ['#F7EDE9', '#FAD2E1', '#E8CFC9'],
    tags: ['#swatches', '#nailstudio', '#nudenails', '#manicure'],
    date: '2 HOURS AGO'
  },
  {
    id: 'mi-2',
    account: '_mi_nail_studio',
    image: mi_brown_swirls,
    title: 'Chocolate Cream Contour Swirls',
    caption: 'Trending coffee waves on a soft milky base ☕️ Subtle contrast pairing effortlessly with autumn knits.',
    category: 'minimal',
    likes: 624,
    comments: 51,
    shape: 'Oval Almond',
    palette: ['#5C4033', '#FFFDF9', '#D7C4B7'],
    tags: ['#abstractnails', '#chocolatenails', '#minimalism', '#cozyvibes'],
    date: '5 HOURS AGO'
  },
  {
    id: 'mi-3',
    account: '_mi_nail_studio',
    image: mi_sketch_tattoos,
    title: 'Neoclassical Sculpture Fine-Line',
    caption: 'Handcrafted miniature Greek sculptures and botanicals on matte nude 🏛️ Micro line work using 0.05 brushes.',
    category: 'minimal',
    likes: 890,
    comments: 74,
    shape: 'Almond',
    palette: ['#D2B48C', '#24201F', '#E6D7C3'],
    tags: ['#artnails', '#tattoonails', '#sculpturenails', '#handpainted'],
    date: '1 DAY AGO'
  },
  {
    id: 'mi-4',
    account: '_mi_nail_studio',
    image: mi_blue_speckled,
    title: 'Robin Egg Speckled Slate',
    caption: 'Soft robin egg blue speckled finish on ballerina shape 🥚💙 Available in tactile velvet matte or high glass gloss.',
    category: 'speckled',
    likes: 743,
    comments: 63,
    shape: 'Coffin / Ballerina',
    palette: ['#D0E1FD', '#24201F', '#B0C4DE'],
    tags: ['#specklednails', '#quailnails', '#pastelnails', '#coffinnails'],
    date: '2 DAYS AGO'
  },
  {
    id: 'mi-5',
    account: '_mi_nail_studio',
    image: mi_pink_marble,
    title: 'Blush Rose Quartz Marble',
    caption: 'Delicate rose quartz marble with soft cloud veining 🌸 Perfect for lovers of clean, elevated bare nudes.',
    category: 'minimal',
    likes: 580,
    comments: 38,
    shape: 'Almond',
    palette: ['#FAD2E1', '#FFFDF9', '#E8CFC9'],
    tags: ['#marblenails', '#rosequartz', '#softglam', '#cleangirl'],
    date: '3 DAYS AGO'
  },
  {
    id: 'mi-6',
    account: '_mi_nail_studio',
    image: mi_beige_speckled,
    title: 'Nude Speckle with Flora Branch',
    caption: 'Terrazzo nude with delicate botanical olive leaf branch on accent nail 🌿 Natural, refined, long-lasting.',
    category: 'speckled',
    likes: 671,
    comments: 44,
    shape: 'Almond',
    palette: ['#EADBC8', '#24201F', '#FAF0E6'],
    tags: ['#botanicalnails', '#terrazzonails', '#nudeaesthetic', '#almondnails'],
    date: '4 DAYS AGO'
  },
  {
    id: 'mi-7',
    account: '_mi_nail_studio',
    image: mi_botanical_thumb,
    title: 'Vintage Botanical Engraving Thumb',
    caption: 'Focus on the thumb detail: vintage botanical rose engraving straight from historical floral archives 📖🌹',
    category: 'minimal',
    likes: 512,
    comments: 31,
    shape: 'Natural Square',
    palette: ['#FFFDF9', '#24201F', '#E8CFC9'],
    tags: ['#thumbart', '#vintageengraving', '#botanicnailart', '#editorial'],
    date: '5 DAYS AGO'
  },
  {
    id: 'mi-8',
    account: '_mi_nail_studio',
    image: mi_crisp_french,
    title: 'Editorial Micro White French',
    caption: 'Immaculate micro French on translucent nude 🤍 Crisp shape, ultra-thin smile line, and glass shine topcoat.',
    category: 'minimal',
    likes: 932,
    comments: 86,
    shape: 'Squoval Almond',
    palette: ['#FFFDF9', '#F6E3DF', '#FFFFFF'],
    tags: ['#microfrench', '#frenchmanicure', '#classicfrench', '#aesthetic'],
    date: '6 DAYS AGO',
    mediaType: 'carousel'
  },
  {
    id: 'mi-9',
    account: '_mi_nail_studio',
    image: mi_gold_foil_jars,
    title: '24K Gold Leaf & Silver Flakes Atelier',
    caption: 'Our signature studio materials for gilded accents ✨ 24K genuine gold leaf flakes and molten chrome liquid.',
    category: 'foil',
    likes: 489,
    comments: 25,
    shape: 'Atelier Still Life',
    palette: ['#D4AF37', '#E5E4E2', '#FFFDF9'],
    tags: ['#goldleaf', '#nailfoil', '#ateliervibes', '#luxurymanicure'],
    date: '1 WEEK AGO'
  },
  {
    id: 'mi-10',
    account: '_mi_nail_studio',
    image: mi_yellow_french,
    title: 'Pastel Lemon Tip Square',
    caption: 'Pastel lemon micro French tips on short soft squoval 🍋 Fresh, minimalist mood booster for the season.',
    category: 'color',
    likes: 615,
    comments: 42,
    shape: 'Short Square',
    palette: ['#FFF9A6', '#FFFDF9', '#2B3A67'],
    tags: ['#yellowfrench', '#shortnails', '#pastelcolors', '#minimalnails'],
    date: '1 WEEK AGO'
  },
  {
    id: 'mi-11',
    account: '_mi_nail_studio',
    image: mi_corduroy_waves,
    title: '3D Embossed White Corduroy Waves',
    caption: 'Tactile 3D gel design: embossed white corduroy ribbed waves on milky sheer 🤍 Love textured dimension.',
    category: 'minimal',
    likes: 804,
    comments: 69,
    shape: 'Oval',
    palette: ['#FFFDF9', '#EAD8D0', '#D3B8AE'],
    tags: ['#3Dnailart', '#texturednails', '#corduroynails', '#sculpturegel'],
    date: '8 DAYS AGO'
  },
  {
    id: 'mi-12',
    account: '_mi_nail_studio',
    image: mi_candy_confetti,
    title: 'Candy Jelly Confetti & Neon Pinky',
    caption: 'Playful crystal gloss with pastel confetti dots and a single neon pop pinky 🍭✨',
    category: 'color',
    likes: 540,
    comments: 33,
    shape: 'Oval Square',
    palette: ['#FFF01F', '#FAD2E1', '#80E8FF'],
    tags: ['#confettinails', '#jellynails', '#playfulmanicure', '#neonyellow'],
    date: '9 DAYS AGO'
  },
  {
    id: 'mi-13',
    account: '_mi_nail_studio',
    image: mi_galaxy_stone,
    title: 'Milky Almond with Cosmic Blue Agate',
    caption: 'Pure milky almond featuring a statement celestial blue agate stone slice with genuine gold vein 🌌',
    category: 'foil',
    likes: 720,
    comments: 57,
    shape: 'Almond',
    palette: ['#0B1B3D', '#D4AF37', '#FFFDF9'],
    tags: ['#agatenails', '#galaxynails', '#bluemarble', '#statementnail'],
    date: '10 DAYS AGO'
  },
  {
    id: 'mi-14',
    account: '_mi_nail_studio',
    image: mi_magazine_french,
    title: 'Classic High-Gloss French Almond',
    caption: 'Classic elongated French on tapered almond 🤍 The timeless staple for editorial campaigns and events.',
    category: 'minimal',
    likes: 855,
    comments: 62,
    shape: 'Almond',
    palette: ['#FFFDF9', '#E8CFC9', '#FFFFFF'],
    tags: ['#frenchalmond', '#editorialnails', '#cleanlook', '#handmodel'],
    date: '11 DAYS AGO'
  },
  {
    id: 'mi-15',
    account: '_mi_nail_studio',
    image: mi_matte_camel,
    title: 'Soft Matte Nude with Botanic Ring Accent',
    caption: 'Warm cashmere nude in velvet matte finish with hand-painted micro twig 🍂 Cozy, understated luxury.',
    category: 'minimal',
    likes: 678,
    comments: 49,
    shape: 'Almond',
    palette: ['#D7B899', '#24201F', '#C49A6C'],
    tags: ['#mattenails', '#cashmerevibes', '#botanicaccent', '#warmnude'],
    date: '12 DAYS AGO'
  }
];

// 3. LOOKBOOK ARCHIVE POSTS (Translated into English)
export const MORI_LAPKI_POSTS: InstagramGridPost[] = [
  {
    id: 'mori-1',
    account: 'mori____lapki',
    image: mori_terrazzo_chips,
    title: 'Colorful Confetti Terrazzo Palette',
    caption: 'Multi-colored terrazzo specks on porcelain milky base 🎨 Turquoise, terracotta, ochre and charcoal.',
    category: 'speckled',
    likes: 532,
    comments: 41,
    shape: 'Short Square',
    palette: ['#FFFDF9', '#E07A5F', '#3D5A80', '#F4A261'],
    tags: ['#terrazzonails', '#confettinails', '#colorchips', '#pressons'],
    date: '1 HOUR AGO'
  },
  {
    id: 'mori-2',
    account: 'mori____lapki',
    image: mori_succulent_shelf,
    title: 'Atelier Succulent Trio & Geometry',
    caption: 'Our botanical inspiration nook at the studio 🌿 Geometric wooden shelves and fresh succulents for zen energy.',
    category: 'atelier',
    likes: 310,
    comments: 18,
    shape: 'Studio Space',
    palette: ['#2F4F4F', '#8FBC8F', '#8B5A2B'],
    tags: ['#studiovibes', '#succulents', '#interiordecor', '#greenery'],
    date: '3 HOURS AGO'
  },
  {
    id: 'mori-3',
    account: 'mori____lapki',
    image: mori_rose_bouquet,
    title: 'Blush Roses & Eucalyptus "Good Morning"',
    caption: 'Good morning! 🌸 Garden peony roses and silver dollar eucalyptus. Color palette inspiration for our blush collection.',
    category: 'atelier',
    likes: 720,
    comments: 54,
    shape: 'Floral Still Life',
    palette: ['#FAD2E1', '#5B7065', '#24201F'],
    tags: ['#goodmorning', '#blushroses', '#eucalyptus', '#floralinspiration'],
    date: '6 HOURS AGO',
    mediaType: 'reel'
  },
  {
    id: 'mori-4',
    account: 'mori____lapki',
    image: mori_white_ribbon,
    title: 'Abstract Fluid White Ribbon Waves',
    caption: 'Fluid white ribbons flowing across sheer nude base 🤍 Clean summer minimalism crafted for everyday wear.',
    category: 'minimal',
    likes: 645,
    comments: 47,
    shape: 'Natural Square',
    palette: ['#FFFDF9', '#FFFFFF', '#E8CFC9'],
    tags: ['#whiteribbon', '#swirlnails', '#cleanmanicure', '#abstractlines'],
    date: '1 DAY AGO'
  },
  {
    id: 'mori-5',
    account: 'mori____lapki',
    image: mori_watercolor_pastel,
    title: 'Pastel Watercolor Color-Wash & Gold',
    caption: 'Watercolor blooms of baby blue, lavender and peach with a soft dusting of 24K gold foil veil 🎨✨',
    category: 'color',
    likes: 812,
    comments: 63,
    shape: 'Square',
    palette: ['#B8D8D8', '#D8B4E2', '#FFE5D9', '#D4AF37'],
    tags: ['#watercolornails', '#pastelart', '#softtones', '#goldfoil'],
    date: '2 DAYS AGO',
    mediaType: 'reel'
  },
  {
    id: 'mori-6',
    account: 'mori____lapki',
    image: mori_green_wavy,
    title: 'Minimal Forest Green Snake Swirls',
    caption: 'Retro waves in forest pine green 🐍 Effortless undulating curves on glossy milky nude.',
    category: 'color',
    likes: 589,
    comments: 39,
    shape: 'Square Oval',
    palette: ['#2D5A27', '#FFFDF9', '#E8CFC9'],
    tags: ['#greenswirls', '#retrolines', '#wavygreen', '#nailtrends'],
    date: '3 DAYS AGO'
  },
  {
    id: 'mori-7',
    account: 'mori____lapki',
    image: mori_orange_pop,
    title: 'Tangerine Orange Pop & Abstract Dots',
    caption: 'Vibrant tangerine pop 🍊 Glossy orange monochrome paired with abstract watercolor dots.',
    category: 'color',
    likes: 670,
    comments: 50,
    shape: 'Short Square',
    palette: ['#FF6F00', '#FFA000', '#3D5A80'],
    tags: ['#orangenails', '#colorpop', '#brightmanicure', '#summernails'],
    date: '4 DAYS AGO'
  },
  {
    id: 'mori-8',
    account: 'mori____lapki',
    image: mori_easy_gel,
    title: 'FLY MARY EASY #4 Builder Gel',
    caption: 'New jar of our favorite builder gel FLY MARY EASY #4 (50g) 📦 Flawless self-leveling crystal texture.',
    category: 'atelier',
    likes: 420,
    comments: 26,
    shape: 'Cosmetic Flatlay',
    palette: ['#7A9A8B', '#D2B48C', '#24201F'],
    tags: ['#buildergel', '#easygel', '#gelnails', '#salonmaterials'],
    date: '5 DAYS AGO'
  },
  {
    id: 'mori-9',
    account: 'mori____lapki',
    image: mori_denim_colorblock,
    title: 'Asymmetric Color-Block Denim French',
    caption: 'Electric cobalt + neon magenta + crisp white 💙💖 Asymmetric micro tips styled with vintage washed denim.',
    category: 'color',
    likes: 780,
    comments: 68,
    shape: 'Squoval',
    palette: ['#0038FF', '#FF007A', '#FFFFFF', '#7BA0C0'],
    tags: ['#colorblockfrench', '#electricblue', '#fuchsiafrench', '#denimlook'],
    date: '6 DAYS AGO'
  },
  {
    id: 'mori-10',
    account: 'mori____lapki',
    image: mori_lavender_burlap,
    title: 'Dried Lavender Bouquet in Hessian Sack',
    caption: 'Provençal dried lavender in our studio atelier 🌾 Aromatherapeutic calm for bespoke styling consultations.',
    category: 'atelier',
    likes: 388,
    comments: 22,
    shape: 'Botanical Sack',
    palette: ['#7B68EE', '#9370DB', '#C8AD7F'],
    tags: ['#lavendervibes', '#studiozen', '#botanicalaesthetic', '#driedflowers'],
    date: '1 WEEK AGO'
  },
  {
    id: 'mori-11',
    account: 'mori____lapki',
    image: mori_navy_gold,
    title: 'Matte Navy Blue & 24K Gold Leaf Paint',
    caption: 'Deep velvety ultramarine with oil-paint texture sweeps and genuine 24K gold foil flakes 🌌',
    category: 'foil',
    likes: 840,
    comments: 72,
    shape: 'Almond Squoval',
    palette: ['#1A2A40', '#D4AF37', '#6C8EA4'],
    tags: ['#navynails', '#goldleafart', '#mattenails', '#luxurynails'],
    date: '8 DAYS AGO'
  },
  {
    id: 'mori-12',
    account: 'mori____lapki',
    image: mori_berry_ribbon,
    title: 'Berry & Terracotta Wavy Ribbon Swirls',
    caption: 'Rich bordeaux wine and terracotta ribbons floating over nude base 🍷 Warm, alluring autumn styling.',
    category: 'color',
    likes: 610,
    comments: 45,
    shape: 'Square Oval',
    palette: ['#9A3B5A', '#C86D62', '#FFFDF9'],
    tags: ['#berryswirls', '#terracottanails', '#autumnvibes', '#wavylineart'],
    date: '9 DAYS AGO'
  },
  {
    id: 'mori-13',
    account: 'mori____lapki',
    image: mori_aura_chrome,
    title: 'Lilac Aura Chrome Sheen',
    caption: 'Liquid pearl luster with a soft lilac aura heart 🔮 Mirror glazed donut effect on classic square shape.',
    category: 'glazed',
    likes: 895,
    comments: 80,
    shape: 'Square',
    palette: ['#D6C7E2', '#FFFFFF', '#E0D6EB'],
    tags: ['#auranails', '#chromeglaze', '#glazeddonut', '#lilacshimmer'],
    date: '10 DAYS AGO',
    mediaType: 'carousel'
  },
  {
    id: 'mori-14',
    account: 'mori____lapki',
    image: mori_chrome_tube,
    title: 'Reflective Silver Chrome Paste Tube',
    caption: 'Our secret mirror chrome pigment paste for razor-sharp liquid metal lines and 3D molten chrome droplets 🪞',
    category: 'atelier',
    likes: 470,
    comments: 31,
    shape: 'Studio Art Tool',
    palette: ['#C0C0C0', '#708090', '#FFFFFF'],
    tags: ['#chromepaste', '#metallicart', '#silverdetails', '#prosupplies'],
    date: '11 DAYS AGO'
  },
  {
    id: 'mori-15',
    account: 'mori____lapki',
    image: mori_glitter_ombre,
    title: 'Champagne Diamond Glitter Cuticle Fade',
    caption: 'Subtle cascade of platinum and rose gold champagne sparkle fading softly from cuticle down milky pink 💎',
    category: 'glazed',
    likes: 960,
    comments: 92,
    shape: 'Short Square',
    palette: ['#E6D4E7', '#FAD2E1', '#E5E4E2'],
    tags: ['#glitterombre', '#cuticlefade', '#sparklenails', '#weddingmanicure'],
    date: '12 DAYS AGO'
  }
];

// 4. COMBINED COMPLETE ATELIER ARCHIVE (35 POSTS)
export const INSTAGRAM_FULL_GRID_POSTS: InstagramGridPost[] = [
  ...NAILS_BY_LOVE_E_POSTS,
  ...MI_NAIL_STUDIO_POSTS,
  ...MORI_LAPKI_POSTS
];

