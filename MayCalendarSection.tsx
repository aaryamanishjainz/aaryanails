import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Plus, Layers, Sparkles, Heart, X, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// April Flatlay Background
import abrilBg from '../assets/images/abril_calendar_bg_1787735826886.jpg';
// May Flatlay Background
import mayoBg from '../assets/images/mayo_calendar_flatlay_bg_1787734500859.jpg';

// Bespoke Polaroid Nail Art Images
import abrilStilettoHibiscus from '../assets/images/abril_stiletto_hibiscus_1787735858201.jpg';
import abrilBordeauxPorcelain from '../assets/images/abril_bordeaux_porcelain_1787735875550.jpg';
import abrilMatchaHand from '../assets/images/abril_matcha_hand_1787735892707.jpg';
import abrilOrangeLeopard from '../assets/images/abril_orange_leopard_1787735909855.jpg';

import pinkHibiscusNails from '../assets/images/mayo_pink_hibiscus_polaroid_1787734531477.jpg';
import tortoiseFrenchNails from '../assets/images/mayo_tortoise_french_polaroid_1787734555896.jpg';
import zebraPinkNails from '../assets/images/y2k_zebra_croc_stars_1787732476266.jpg';
import mochaFloralNails from '../assets/images/mocha_aura_polka_flower_1787732542221.jpg';
import bordeauxTortoiseNails from '../assets/images/bordeaux_tortoise_stars_1787732522078.jpg';
import denimPorcelainNails from '../assets/images/denim_aura_porcelain_1787732491174.jpg';
import yellowCelestialNails from '../assets/images/celestial_butter_gold_1787732506459.jpg';
import glazedBlushNails from '../assets/images/pearlized_blush_chrome_1787733142728.jpg';
import lightBlueChromeNails from '../assets/images/light_blue_mirror_chrome_1787733159801.jpg';
import matchaLatteNails from '../assets/images/matcha_green_iced_latte_1787733174869.jpg';
import midnightCelestialNails from '../assets/images/midnight_blue_celestial_aura_1787733191327.jpg';

interface MayCalendarSectionProps {
  onDiscoverClick?: () => void;
  onExplorePressOnsClick?: () => void;
}

interface PolaroidCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  rotation: string;
  top: string;
  left?: string;
  right?: string;
  width: string;
  zIndex: number;
  accessory?: 'paperclip' | 'washi-tape' | 'washi-tape-right' | 'pin';
  tags: string[];
  shape: string;
  finish: string;
}

interface MonthSlide {
  id: string;
  monthName: string;
  subtitleScript: string;
  titleHeadline: string;
  bgImage: string;
  daysHeaders: string[];
  calendarDays: {
    dayNumber: number | string;
    isCurrentMonth: boolean;
    isBold?: boolean;
    colStart?: number;
  }[];
  polaroids: PolaroidCard[];
}

const MONTH_SLIDES: MonthSlide[] = [
  // ================= 1. APRIL SLIDE (POLAROID COLLAGE & CALENDAR IN ENGLISH) =================
  {
    id: 'april',
    monthName: 'April',
    titleHeadline: 'Designs for',
    subtitleScript: 'the month of April',
    bgImage: abrilBg,
    daysHeaders: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    calendarDays: [
      // Week 1 (April 1st on Wednesday/X)
      { dayNumber: 1, isCurrentMonth: true, isBold: true, colStart: 2 },
      { dayNumber: 2, isCurrentMonth: true, isBold: true },
      { dayNumber: 3, isCurrentMonth: true, isBold: true },
      { dayNumber: 4, isCurrentMonth: true },
      { dayNumber: 5, isCurrentMonth: true },
      { dayNumber: 6, isCurrentMonth: true },
      // Week 2
      { dayNumber: 7, isCurrentMonth: true },
      { dayNumber: 8, isCurrentMonth: true },
      { dayNumber: 9, isCurrentMonth: true },
      { dayNumber: 10, isCurrentMonth: true },
      { dayNumber: 11, isCurrentMonth: true, isBold: true },
      { dayNumber: 12, isCurrentMonth: true },
      { dayNumber: 13, isCurrentMonth: true },
      // Week 3
      { dayNumber: 14, isCurrentMonth: true },
      { dayNumber: 15, isCurrentMonth: true },
      { dayNumber: 16, isCurrentMonth: true, isBold: true },
      { dayNumber: 17, isCurrentMonth: true, isBold: true },
      { dayNumber: 18, isCurrentMonth: true },
      { dayNumber: 19, isCurrentMonth: true },
      { dayNumber: 20, isCurrentMonth: true },
      // Week 4
      { dayNumber: 21, isCurrentMonth: true },
      { dayNumber: 22, isCurrentMonth: true },
      { dayNumber: 23, isCurrentMonth: true },
      { dayNumber: 24, isCurrentMonth: true },
      { dayNumber: 25, isCurrentMonth: true },
      { dayNumber: 26, isCurrentMonth: true },
      { dayNumber: 27, isCurrentMonth: true },
      // Week 5
      { dayNumber: 28, isCurrentMonth: true, isBold: true },
      { dayNumber: 29, isCurrentMonth: true, isBold: true },
      { dayNumber: 30, isCurrentMonth: true, isBold: true }
    ],
    polaroids: [
      {
        id: 'abr-1',
        title: 'Almond French & Botanical Vines',
        subtitle: 'Sheer baby pink French tips with hand-painted blossom petals and dainty emerald vines',
        image: pinkHibiscusNails,
        rotation: '-8deg',
        top: '2%',
        left: '12%',
        width: 'w-[28%] sm:w-[26%]',
        zIndex: 22,
        accessory: 'pin',
        tags: ['Botanical Vines', 'Blossom French', 'Almond'],
        shape: 'Almond',
        finish: 'Glossy Jelly & Hand Painted'
      },
      {
        id: 'abr-2',
        title: 'Stiletto Seashell & Tropical Hibiscus',
        subtitle: 'Long almond stiletto nails with sculpted seashell ridges, hibiscus flowers, and stacked gold rings',
        image: abrilStilettoHibiscus,
        rotation: '-3deg',
        top: '10%',
        left: '30%',
        width: 'w-[29%] sm:w-[27%]',
        zIndex: 25,
        accessory: 'washi-tape',
        tags: ['3D Seashell', 'Hibiscus', 'Gold Rings'],
        shape: 'Stiletto Almond',
        finish: '3D Sculpted Porcelain & Gloss'
      },
      {
        id: 'abr-3',
        title: 'Bordeaux Glaze & Knit Sweater Texture',
        subtitle: 'Square bordeaux jelly tips with 3D porcelain white flowers and cozy knit sweater details',
        image: abrilBordeauxPorcelain,
        rotation: '8deg',
        top: '0%',
        right: '8%',
        width: 'w-[29%] sm:w-[27%]',
        zIndex: 24,
        accessory: 'paperclip',
        tags: ['Bordeaux Glaze', 'Porcelain 3D', 'Sweater Knit'],
        shape: 'Long Square',
        finish: '3D Embossed Sculpture'
      },
      {
        id: 'abr-4',
        title: 'Matcha Iced Latte & Cheetah Almonds',
        subtitle: 'Holding iced matcha cup with almond nails featuring playful pink tips and leopard spots',
        image: abrilMatchaHand,
        rotation: '-4deg',
        top: '28%',
        left: '-2%',
        width: 'w-[28%] sm:w-[26%]',
        zIndex: 26,
        accessory: 'paperclip',
        tags: ['Matcha Latte', 'Cheetah Accent', 'Almond'],
        shape: 'Almond',
        finish: 'High Gloss Salon Gel'
      },
      {
        id: 'abr-5',
        title: 'Olive & Bordeaux French with 3D Petals',
        subtitle: 'Square coffin nails with olive and bordeaux French lines, 3D floral petals, and molten gold studs',
        image: mochaFloralNails,
        rotation: '1deg',
        top: '23%',
        left: '49%',
        width: 'w-[27%] sm:w-[25%]',
        zIndex: 27,
        accessory: 'washi-tape',
        tags: ['Olive French', '3D Petals', 'Gold Studs'],
        shape: 'Square Coffin',
        finish: '3D Hand Sculpted & Gold Foil'
      },
      {
        id: 'abr-6',
        title: 'Mint Pastel & Amber Tortoise French',
        subtitle: 'Tortoise smile lines with pastel mint accents, dainty white daisies, and gold nameplate necklace',
        image: tortoiseFrenchNails,
        rotation: '-4deg',
        top: '22%',
        right: '-2%',
        width: 'w-[29%] sm:w-[27%]',
        zIndex: 28,
        accessory: 'paperclip',
        tags: ['Amber Tortoise', 'Mint French', 'Daisies'],
        shape: 'Almond',
        finish: 'Glass Jelly & Tortoiseshell'
      },
      {
        id: 'abr-7',
        title: 'Vibrant Hibiscus Flora & French Stiletto',
        subtitle: 'Long stiletto French tips with hand-painted hibiscus blossoms in blue, lilac, and marigold',
        image: bordeauxTortoiseNails,
        rotation: '-14deg',
        top: '38%',
        left: '18%',
        width: 'w-[30%] sm:w-[28%]',
        zIndex: 29,
        accessory: 'pin',
        tags: ['Tropical Flora', 'Stiletto', 'Marigold'],
        shape: 'Stiletto',
        finish: 'Hand Painted Art & Gloss'
      },
      {
        id: 'abr-8',
        title: 'Denim Aura & Lilac 3D Petals',
        subtitle: 'Square denim airbrush aura with lilac 3D flowers, textured cable lines, and gold pearls',
        image: denimPorcelainNails,
        rotation: '4deg',
        top: '38%',
        right: '18%',
        width: 'w-[28%] sm:w-[26%]',
        zIndex: 30,
        accessory: 'washi-tape',
        tags: ['Denim Aura', 'Lilac 3D', 'Gold Pearls'],
        shape: 'Square',
        finish: 'Airbrush Aura & 3D Petals'
      },
      {
        id: 'abr-9',
        title: 'Sunset Orange Aura & Leopard Press-Ons',
        subtitle: 'Five crystal stand press-on showcase with sunset orange aura, 3D peach flower, and leopard accents',
        image: abrilOrangeLeopard,
        rotation: '2deg',
        top: '52%',
        left: '4%',
        width: 'w-[28%] sm:w-[26%]',
        zIndex: 31,
        accessory: 'paperclip',
        tags: ['Orange Aura', 'Leopard Accent', 'Press-On Set'],
        shape: 'Square Coffin',
        finish: '3D Peach Petals & Chrome Lines'
      },
      {
        id: 'abr-10',
        title: 'Milky Glaze & 3D Water Droplets',
        subtitle: 'Square nails with sheer milky nude glaze, butter yellow French tips, and 3D crystal dew droplets',
        image: yellowCelestialNails,
        rotation: '-8deg',
        top: '56%',
        left: '39%',
        width: 'w-[30%] sm:w-[28%]',
        zIndex: 32,
        accessory: 'pin',
        tags: ['Milky Glaze', 'Water Droplets', 'Butter French'],
        shape: 'Square',
        finish: '3D Liquid Dew & Glazed Jelly'
      },
      {
        id: 'abr-11',
        title: 'Y2K Zebra Print & Cherry Bordeaux',
        subtitle: 'Square French nails with monochrome zebra stripes, deep cherry tips, and 3D floral petals',
        image: zebraPinkNails,
        rotation: '9deg',
        top: '58%',
        right: '6%',
        width: 'w-[27%] sm:w-[25%]',
        zIndex: 33,
        accessory: 'paperclip',
        tags: ['Y2K Zebra', 'Cherry Bordeaux', '3D Flower'],
        shape: 'Square',
        finish: 'Animal Print & 3D Gel Petals'
      }
    ]
  },

  // ================= 2. MAYO / MAY SLIDE (FRESH TULIPS & MATCHA ATELIER) =================
  {
    id: 'mayo',
    monthName: 'May',
    titleHeadline: 'Designs for',
    subtitleScript: 'the month of May',
    bgImage: mayoBg,
    daysHeaders: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    calendarDays: [
      { dayNumber: 27, isCurrentMonth: false },
      { dayNumber: 28, isCurrentMonth: false },
      { dayNumber: 29, isCurrentMonth: false },
      { dayNumber: 30, isCurrentMonth: false },
      { dayNumber: 1, isCurrentMonth: true, isBold: true },
      { dayNumber: 2, isCurrentMonth: true, isBold: true },
      { dayNumber: 3, isCurrentMonth: true, isBold: true },
      { dayNumber: 4, isCurrentMonth: true },
      { dayNumber: 5, isCurrentMonth: true },
      { dayNumber: 6, isCurrentMonth: true },
      { dayNumber: 7, isCurrentMonth: true },
      { dayNumber: 8, isCurrentMonth: true },
      { dayNumber: 9, isCurrentMonth: true },
      { dayNumber: 10, isCurrentMonth: true },
      { dayNumber: 11, isCurrentMonth: true },
      { dayNumber: 12, isCurrentMonth: true },
      { dayNumber: 13, isCurrentMonth: true },
      { dayNumber: 14, isCurrentMonth: true, isBold: true },
      { dayNumber: 15, isCurrentMonth: true, isBold: true },
      { dayNumber: 16, isCurrentMonth: true },
      { dayNumber: 17, isCurrentMonth: true, isBold: true },
      { dayNumber: 18, isCurrentMonth: true },
      { dayNumber: 19, isCurrentMonth: true, isBold: true },
      { dayNumber: 20, isCurrentMonth: true, isBold: true },
      { dayNumber: 21, isCurrentMonth: true },
      { dayNumber: 22, isCurrentMonth: true },
      { dayNumber: 23, isCurrentMonth: true },
      { dayNumber: 24, isCurrentMonth: true, isBold: true },
      { dayNumber: 25, isCurrentMonth: true, isBold: true },
      { dayNumber: 26, isCurrentMonth: true, isBold: true },
      { dayNumber: 27, isCurrentMonth: true, isBold: true },
      { dayNumber: 28, isCurrentMonth: true },
      { dayNumber: 29, isCurrentMonth: true },
      { dayNumber: 30, isCurrentMonth: true, isBold: true },
      { dayNumber: 31, isCurrentMonth: true }
    ],
    polaroids: [
      {
        id: 'may-1',
        title: 'Tortoise & Pastel French Tips',
        subtitle: 'Amber tortoiseshell arches with pastel mint and peach tips',
        image: tortoiseFrenchNails,
        rotation: '-8deg',
        top: '4%',
        left: '2%',
        width: 'w-[26%] sm:w-[24%]',
        zIndex: 20,
        accessory: 'paperclip',
        tags: ['Tortoise', 'Pastel French', 'Almond'],
        shape: 'Almond',
        finish: 'Glossy Jelly & Tortoise Shell'
      },
      {
        id: 'may-2',
        title: '3D Blossom & French Stiletto',
        subtitle: 'Hand-sculpted porcelain floral petals with chunky gold rings',
        image: mochaFloralNails,
        rotation: '7deg',
        top: '2%',
        right: '4%',
        width: 'w-[25%] sm:w-[23%]',
        zIndex: 21,
        accessory: 'washi-tape-right',
        tags: ['3D Flowers', 'Gold Rings', 'Romantic'],
        shape: 'Almond Stiletto',
        finish: '3D Sculpted Porcelain & Gloss'
      },
      {
        id: 'may-3',
        title: 'Hibiscus Dream Ombre',
        subtitle: 'Pink airbrush aura with hand-painted tropical hibiscus flowers',
        image: pinkHibiscusNails,
        rotation: '-5deg',
        top: '22%',
        left: '18%',
        width: 'w-[27%] sm:w-[25%]',
        zIndex: 24,
        accessory: 'washi-tape',
        tags: ['Hibiscus', 'Pink Ombre', 'Summer Aura'],
        shape: 'Almond',
        finish: 'Airbrush Aura & Hand Painted'
      },
      {
        id: 'may-4',
        title: 'Seashell Texture & Soft Florals',
        subtitle: 'Embossed 3D seashell ridges with lavender petals and gold beads',
        image: denimPorcelainNails,
        rotation: '1deg',
        top: '25%',
        left: '42%',
        width: 'w-[25%] sm:w-[23%]',
        zIndex: 25,
        accessory: 'pin',
        tags: ['Seashell 3D', 'Lavender Floral', 'Gold Beads'],
        shape: 'Almond',
        finish: '3D Texture & High Gloss'
      },
      {
        id: 'may-5',
        title: 'Y2K Zebra Noir & Pink Blossom',
        subtitle: 'High-contrast zebra French tips with magenta croc and chrome stars',
        image: zebraPinkNails,
        rotation: '9deg',
        top: '24%',
        right: '2%',
        width: 'w-[28%] sm:w-[26%]',
        zIndex: 26,
        accessory: 'paperclip',
        tags: ['Y2K Zebra', 'Pink Blossom', 'Chrome Stars'],
        shape: 'Almond',
        finish: 'Animal Print & 3D Studs'
      },
      {
        id: 'may-6',
        title: 'Amber Tortoise & Sunset French',
        subtitle: 'Rich tortoiseshell pattern with neon coral French smile lines',
        image: bordeauxTortoiseNails,
        rotation: '6deg',
        top: '38%',
        left: '-2%',
        width: 'w-[25%] sm:w-[23%]',
        zIndex: 22,
        accessory: 'washi-tape',
        tags: ['Amber Tortoise', 'Sunset Coral', 'Statement'],
        shape: 'Medium Oval',
        finish: 'Glass Jelly & Amber Lacquer'
      },
      {
        id: 'may-7',
        title: 'Sculpted White Seashell & Pearls',
        subtitle: '3D white seashell ridges with tiny gold studs on nude sheer base',
        image: yellowCelestialNails,
        rotation: '-11deg',
        top: '44%',
        left: '14%',
        width: 'w-[28%] sm:w-[26%]',
        zIndex: 27,
        accessory: 'pin',
        tags: ['Seashell Ridges', 'Gold Pearls', 'Atelier'],
        shape: 'Almond',
        finish: '3D Embossed Sculpture'
      },
      {
        id: 'may-8',
        title: 'Pink Swirl & Molten Gold Studs',
        subtitle: 'Glazed pink French swirl lines with molten gold sphere studs',
        image: glazedBlushNails,
        rotation: '5deg',
        top: '46%',
        right: '12%',
        width: 'w-[26%] sm:w-[24%]',
        zIndex: 28,
        accessory: 'washi-tape',
        tags: ['Pink Swirl', 'Molten Studs', 'Glazed'],
        shape: 'Almond',
        finish: 'Iridescent Chrome Glaze'
      },
      {
        id: 'may-9',
        title: 'Polka Dot French & Daisy Petals',
        subtitle: 'Cream polka dot French tips with pastel yellow and white daisies',
        image: lightBlueChromeNails,
        rotation: '-6deg',
        top: '60%',
        left: '4%',
        width: 'w-[26%] sm:w-[24%]',
        zIndex: 29,
        accessory: 'paperclip',
        tags: ['Polka Dots', 'Dainty Daisies', 'Playful'],
        shape: 'Almond',
        finish: 'Gloss & Micro Detailing'
      },
      {
        id: 'may-10',
        title: 'Glazed Lavender Stars & French',
        subtitle: 'Soft aura gradient with lavender starbursts and French tips',
        image: midnightCelestialNails,
        rotation: '6deg',
        top: '64%',
        left: '36%',
        width: 'w-[26%] sm:w-[24%]',
        zIndex: 30,
        accessory: 'washi-tape',
        tags: ['Celestial Stars', 'Lavender Aura', 'French'],
        shape: 'Almond',
        finish: 'Aura Ombre & Gold Wire'
      },
      {
        id: 'may-11',
        title: 'Blossom Ombre & Pearl Finish',
        subtitle: 'Cherry blossom 3D petals with silver micro pearls and sheer blush',
        image: matchaLatteNails,
        rotation: '-8deg',
        top: '65%',
        right: '4%',
        width: 'w-[27%] sm:w-[25%]',
        zIndex: 31,
        accessory: 'washi-tape-right',
        tags: ['Blossom Ombre', 'Micro Pearls', 'Bridal'],
        shape: 'Almond',
        finish: 'Pearlescent Glaze & 3D Petals'
      }
    ]
  }
];

export const MayCalendarSection: React.FC<MayCalendarSectionProps> = ({
  onDiscoverClick,
  onExplorePressOnsClick
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [selectedPolaroid, setSelectedPolaroid] = useState<PolaroidCard | null>(null);
  const [isSaved, setIsSaved] = useState<Record<string, boolean>>({});

  const activeSlide = MONTH_SLIDES[currentSlideIndex];

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? MONTH_SLIDES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % MONTH_SLIDES.length);
  };

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="calendar-lookbook"
      className="relative min-h-screen py-20 sm:py-28 flex flex-col items-center justify-center overflow-hidden bg-[#1E2322]"
    >
      {/* Background Image: Dynamic transitions between April Stargazer Lily and May Tulips/Matcha */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <img
              src={activeSlide.bgImage}
              alt="Seasonal Calendar Flatlay Background"
              className="w-full h-full object-cover object-center brightness-90 contrast-[1.05]"
              referrerPolicy="no-referrer"
            />
            {/* Soft vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        
        {/* ================= TOP EDITORIAL HEADINGS ================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-6 sm:mb-8 space-y-1 sm:space-y-2 select-none"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-bold tracking-[0.25em] uppercase mb-2">
              <Sparkles className="w-3 h-3 text-[#FFD166]" />
              <span>SEASONAL EDITORIAL CALENDAR</span>
            </div>

            {/* Big Headline */}
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]">
              {activeSlide.titleHeadline}
            </h2>

            {/* Cursive Subtitle Script */}
            <div className="font-cursive-script text-4xl sm:text-6xl md:text-7xl text-white font-normal italic tracking-wide drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)] -mt-1 sm:-mt-2">
              {activeSlide.subtitleScript}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ================= CENTER CALENDAR CONTAINER WITH POLAROID COLLAGE ================= */}
        <div className="relative w-full max-w-xl sm:max-w-2xl mx-auto flex items-center justify-center">
          
          {/* Main White iOS-Style Calendar Card with Animated Slide Transitions and Drag gestures */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) handleNextSlide();
                else if (info.offset.x > 60) handlePrevSlide();
              }}
              className="w-full bg-white/98 backdrop-blur-md rounded-[32px] sm:rounded-[42px] p-5 sm:p-7 sm:pb-10 shadow-[0_25px_65px_-12px_rgba(0,0,0,0.45)] border border-white/80 select-none relative overflow-hidden cursor-grab active:cursor-grabbing"
            >
              {/* Calendar Header Bar */}
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                {/* Back Button '< 2026' */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="inline-flex items-center gap-1 text-[#24201F] hover:text-[#E83D6D] font-medium text-sm sm:text-base transition-colors px-2 py-1 -ml-1 rounded-lg hover:bg-gray-100/70 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                  <span className="font-bold tracking-tight">2026</span>
                </button>

                {/* Segmented Toolbar Controls */}
                <div className="flex items-center gap-3 sm:gap-4 text-[#24201F]">
                  <button
                    type="button"
                    aria-label="Toggle view"
                    className="p-1 hover:text-[#E83D6D] transition-colors cursor-pointer"
                  >
                    <Layers className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Search designs"
                    className="p-1 hover:text-[#E83D6D] transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Add design"
                    className="p-1 hover:text-[#E83D6D] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* Month Title */}
              <div className="mb-4 sm:mb-5">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  {activeSlide.monthName}
                </h3>
              </div>

              {/* Days of the Week Columns */}
              <div className="grid grid-cols-7 text-center font-medium text-xs sm:text-sm text-gray-400 mb-4 sm:mb-6 border-b border-gray-100 pb-2">
                {activeSlide.daysHeaders.map((dh, idx) => (
                  <span key={idx}>{dh}</span>
                ))}
              </div>

              {/* Calendar Dates Grid */}
              <div className="grid grid-cols-7 gap-y-6 sm:gap-y-8 text-center text-sm sm:text-base font-semibold text-gray-800 pb-16 sm:pb-20">
                {activeSlide.calendarDays.map((cd, idx) => (
                  <span
                    key={idx}
                    style={cd.colStart ? { gridColumnStart: cd.colStart } : undefined}
                    className={`transition-colors ${
                      !cd.isCurrentMonth
                        ? 'text-gray-300 font-normal'
                        : cd.isBold
                        ? 'text-gray-900 font-bold text-base sm:text-lg'
                        : 'text-gray-700'
                    }`}
                  >
                    {cd.dayNumber}
                  </span>
                ))}
              </div>

              {/* ================= OVERLAID SCATTERED POLAROID PHOTOS ================= */}
              <div className="absolute inset-0 pointer-events-none">
                {activeSlide.polaroids.map((pol) => {
                  const isSelected = selectedPolaroid?.id === pol.id;

                  return (
                    <motion.div
                      key={pol.id}
                      style={{
                        top: pol.top,
                        left: pol.left,
                        right: pol.right,
                        rotate: pol.rotation,
                        zIndex: isSelected ? 50 : pol.zIndex
                      }}
                      whileHover={{ scale: 1.14, rotate: '0deg', zIndex: 45 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                      onClick={() => setSelectedPolaroid(pol)}
                      className={`absolute ${pol.width} pointer-events-auto cursor-pointer group`}
                    >
                      {/* Polaroid Paper Frame */}
                      <div className="bg-white p-1.5 sm:p-2 pb-4 sm:pb-5 rounded-xs shadow-[0_8px_20px_rgba(0,0,0,0.22)] border border-black/5 transition-all duration-300 group-hover:shadow-[0_18px_35px_rgba(0,0,0,0.35)] relative">
                        
                        {/* Decorative Accessories (Paperclip, Washi Tape, Pin) */}
                        {pol.accessory === 'paperclip' && (
                          <div className="absolute -top-3 left-3 w-3 sm:w-3.5 h-6 rounded-full border-2 border-gray-400/80 bg-transparent z-10 shadow-2xs rotate-6" />
                        )}

                        {pol.accessory === 'washi-tape' && (
                          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 sm:w-11 h-3.5 bg-[#E6D7C3]/85 backdrop-blur-2xs border-t border-b border-dashed border-[#B89F7D]/40 shadow-xs z-10 -rotate-2" />
                        )}

                        {pol.accessory === 'washi-tape-right' && (
                          <div className="absolute -top-2 right-1 w-7 sm:w-9 h-3.5 bg-[#E6D7C3]/85 backdrop-blur-2xs border-t border-b border-dashed border-[#B89F7D]/40 shadow-xs z-10 rotate-12" />
                        )}

                        {pol.accessory === 'pin' && (
                          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-amber-200 to-amber-500 shadow-sm z-10" />
                        )}

                        {/* Photo Container */}
                        <div className="relative aspect-square w-full overflow-hidden bg-gray-100 rounded-2xs">
                          <img
                            src={pol.image}
                            alt={pol.title}
                            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          {/* Hover Overlay with Inspect Icon */}
                          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="bg-white/90 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-xs">
                              INSPECT
                            </span>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* ================= RETRO "blondies" BUBBLE STICKER (Bottom Left) ================= */}
              <div className="absolute bottom-3 left-4 sm:bottom-4 sm:left-6 z-40 select-none pointer-events-none">
                <div className="flex items-center -space-x-0.5 transform -rotate-3 hover:rotate-0 transition-transform duration-300 filter drop-shadow-[0_3px_5px_rgba(0,0,0,0.25)]">
                  <span className="text-xl sm:text-2xl font-black text-[#1E7B85] tracking-tight bg-[#A3D9C9] px-1 py-0.5 rounded-sm border border-black/10">b</span>
                  <span className="text-xl sm:text-2xl font-black text-[#6B8E23] bg-[#E2F0A8] px-1 py-0.5 rounded-sm border border-black/10 -ml-1">l</span>
                  <span className="text-xl sm:text-2xl font-black text-[#E85D3F] bg-[#FCD5CE] px-1 py-0.5 rounded-sm border border-black/10 -ml-1">o</span>
                  <span className="text-xl sm:text-2xl font-black text-[#C84B31] bg-[#F8AD9D] px-1 py-0.5 rounded-sm border border-black/10 -ml-1">n</span>
                  <span className="text-xl sm:text-2xl font-black text-[#B08900] bg-[#FFF3B0] px-1 py-0.5 rounded-sm border border-black/10 -ml-1">d</span>
                  <span className="text-xl sm:text-2xl font-black text-[#D90429] bg-[#FFCCD5] px-1 py-0.5 rounded-sm border border-black/10 -ml-1">i</span>
                  <span className="text-xl sm:text-2xl font-black text-[#2B9348] bg-[#C7F9CC] px-1 py-0.5 rounded-sm border border-black/10 -ml-1">e</span>
                  <span className="text-xl sm:text-2xl font-black text-[#40624E] bg-[#D8E2DC] px-1 py-0.5 rounded-sm border border-black/10 -ml-1">s</span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Left Floating Circular Navigation Button */}
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous month"
            className="flex absolute -left-4 sm:-left-6 md:-left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/90 hover:bg-white text-gray-700 hover:text-black shadow-[0_8px_20px_rgba(0,0,0,0.3)] items-center justify-center z-40 transition-all hover:scale-110 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Right Floating Circular Navigation Button (Identical to reference screenshot) */}
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Next month"
            className="flex absolute -right-4 sm:-right-6 md:-right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/90 hover:bg-white text-gray-700 hover:text-black shadow-[0_8px_20px_rgba(0,0,0,0.3)] items-center justify-center z-40 transition-all hover:scale-110 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>

        </div>

        {/* ================= BOTTOM 3 CAROUSEL PAGINATION DOTS ================= */}
        <div className="flex items-center justify-center gap-2 mt-5 sm:mt-6 select-none z-30">
          {MONTH_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlideIndex === idx
                  ? 'w-6 bg-white shadow-md'
                  : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to ${slide.monthName}`}
            />
          ))}
        </div>

        {/* ================= BOTTOM QUICK DISCOVERY ACTIONS ================= */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 z-20">
          {onDiscoverClick && (
            <button
              id="btn-calendar-explore-moods"
              type="button"
              onClick={onDiscoverClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/95 text-[#24201F] hover:bg-[#E87588] hover:text-white font-bold text-xs tracking-wider uppercase shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E87588] group-hover:text-white" />
              <span>EXPLORE ALL NAIL MOODS</span>
              <ArrowDown className="w-3 h-3" />
            </button>
          )}

          {onExplorePressOnsClick && (
            <button
              id="btn-calendar-presson-sets"
              type="button"
              onClick={onExplorePressOnsClick}
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-black/40 backdrop-blur-md border border-white/40 text-white hover:bg-white hover:text-black font-semibold text-xs tracking-wider uppercase shadow-md transition-all duration-300 cursor-pointer"
            >
              <span>FIND YOUR SHADE & LOOKBOOK</span>
            </button>
          )}
        </div>

      </div>

      {/* ================= DETAIL POPUP MODAL FOR SELECTED POLAROID ================= */}
      <AnimatePresence>
        {selectedPolaroid && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#FFFDF9] rounded-3xl max-w-sm sm:max-w-md w-full overflow-hidden shadow-2xl border border-[#E8CFC9] relative p-5 sm:p-6"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedPolaroid(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/5 hover:bg-black/10 text-gray-700 transition-colors cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Photo Card */}
              <div className="aspect-square w-full rounded-2xl overflow-hidden shadow-md mb-4 bg-gray-100 relative">
                <img
                  src={selectedPolaroid.image}
                  alt={selectedPolaroid.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                
                {/* Heart Save Button */}
                <button
                  type="button"
                  onClick={(e) => toggleSave(selectedPolaroid.id, e)}
                  className="absolute bottom-3 right-3 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#E87588] shadow-md transition-transform hover:scale-110 cursor-pointer"
                  aria-label="Save look"
                >
                  <Heart
                    className={`w-5 h-5 ${isSaved[selectedPolaroid.id] ? 'fill-[#E87588]' : ''}`}
                  />
                </button>
              </div>

              {/* Content */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-[#F7EDE9] text-[#C86D62]">
                    {activeSlide.monthName.toUpperCase()} LOOKBOOK
                  </span>
                  <span className="text-[11px] text-gray-500 font-medium">
                    Shape: {selectedPolaroid.shape}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl font-bold text-[#24201F] leading-tight">
                  {selectedPolaroid.title}
                </h3>

                <p className="text-sm text-[#4A4341] leading-relaxed">
                  {selectedPolaroid.subtitle}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedPolaroid.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 font-medium"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Modal Actions */}
                <div className="pt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPolaroid(null);
                      if (onExplorePressOnsClick) onExplorePressOnsClick();
                    }}
                    className="flex-1 py-3 px-4 rounded-full bg-[#24201F] hover:bg-[#E87588] text-white text-xs font-bold tracking-wider uppercase transition-colors text-center cursor-pointer shadow-sm"
                  >
                    VIEW IN LOOKBOOK
                  </button>

                  <button
                    type="button"
                    onClick={(e) => toggleSave(selectedPolaroid.id, e)}
                    className="py-3 px-4 rounded-full border border-[#E8CFC9] hover:border-[#C86D62] text-[#24201F] text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSaved[selectedPolaroid.id] ? 'fill-[#E87588] text-[#E87588]' : ''}`} />
                    <span>{isSaved[selectedPolaroid.id] ? 'SAVED' : 'SAVE'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
