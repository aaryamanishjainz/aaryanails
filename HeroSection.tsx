import React from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import glazedJellyChromeHands from '../assets/images/glazed_jelly_chrome_hands_1787733596112.jpg';
import pinkLiliesBg from '../assets/images/pink_lilies_bg_1787740220620.jpg';

interface HeroSectionProps {
  onDiscoverClick: () => void;
  onExplorePressOnsClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDiscoverClick,
  onExplorePressOnsClick
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-10 bg-[#FFFDF9] overflow-hidden"
    >
      {/* ================= BACKGROUND: PINK LILIES & DELICATE PINK POLKA DOT PATTERN ================= */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        {/* Pink Lilies Corner Floral Background */}
        <img
          src={pinkLiliesBg}
          alt="Pink stargazer lilies floral background"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          referrerPolicy="no-referrer"
        />

        {/* Delicate Pinkish Polka Dots In Between */}
        <div
          className="absolute inset-0 opacity-70 mix-blend-multiply"
          style={{
            backgroundImage: 'radial-gradient(#F39AB0 1.6px, transparent 1.6px)',
            backgroundSize: '24px 24px'
          }}
        />

        {/* Soft Ambient Radial Light Overlay for Pristine Typography Contrast */}
        <div className="absolute inset-0 bg-radial-[circle_at_center] from-white/70 via-white/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* ================= LEFT COLUMN: HERO TYPOGRAPHY & ACTIONS ================= */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            
            {/* Big Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-editorial text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-bold text-[#1C1817] tracking-tight leading-[0.96] select-none drop-shadow-[0_2px_12px_rgba(255,255,255,0.8)]"
            >
              <span className="block whitespace-nowrap">YOUR NAILS.</span>
              <span className="block font-editorial-italic font-bold italic text-[#E87588] whitespace-nowrap my-0.5 sm:my-1">
                YOUR MOOD.
              </span>
              <span className="block">YOUR</span>
              <span className="inline-flex items-center flex-wrap gap-3">
                <span>STATEMENT.</span>
                <span className="inline-block px-2.5 py-0.5 rounded-sm bg-[#4A4442] text-[#FFFDF9] text-[10px] font-sans font-medium tracking-wide uppercase shadow-2xs -mt-1">
                  Preview
                </span>
              </span>
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#4E4745] text-base sm:text-lg max-w-lg font-normal leading-relaxed bg-white/40 backdrop-blur-[2px] p-2 rounded-lg -ml-2"
            >
              Nails made for every version of you. From sheer glazed whispers to high-voltage lacquer, wear what you feel without rules.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-5 sm:gap-7 pt-2"
            >
              <button
                id="btn-hero-explore-brand"
                type="button"
                onClick={onDiscoverClick}
                className="px-7 py-3.5 bg-[#1C1817] hover:bg-[#E87588] text-[#FFFDF9] text-[11px] font-bold tracking-[0.2em] uppercase transition-colors duration-300 flex items-center gap-2 rounded-xs shadow-xs cursor-pointer"
              >
                <span>EXPLORE THE BRAND</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                id="btn-hero-view-colour-universe"
                type="button"
                onClick={onExplorePressOnsClick || onDiscoverClick}
                className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1C1817] hover:text-[#E87588] transition-colors py-2 cursor-pointer bg-white/60 px-3 rounded-md backdrop-blur-xs"
              >
                VIEW COLOUR UNIVERSE
              </button>
            </motion.div>

          </div>

          {/* ================= RIGHT COLUMN: HERO PHOTO & EDITORIAL OVERLAY ================= */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative w-full max-w-xl rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[0_20px_50px_-10px_rgba(232,117,136,0.25)] bg-[#EAE2D8] group flex flex-col ring-4 ring-white/80"
            >
              {/* Cover Look Image with ample height showing full hands, nails, and rings */}
              <div className="relative w-full aspect-[16/11] sm:aspect-[16/10.5] overflow-hidden">
                <img
                  src={glazedJellyChromeHands}
                  alt="Manicured hands with gold and silver stacked rings and glazed jelly molten chrome nails"
                  className="w-full h-full object-cover object-[center_18%]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottom Editorial Caption Card Overlay - sits cleanly at the bottom */}
              <div className="w-full bg-[#F8F3ED] px-5 py-3 sm:px-6 sm:py-3.5 flex items-center justify-between border-t border-[#EAE2D8]/80">
                <div className="space-y-0.5">
                  <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-[#E87588] block">
                    COVER LOOK 01
                  </span>
                  <h2 className="font-editorial text-sm sm:text-base md:text-lg font-bold text-[#1C1817] leading-snug">
                    Glazed Jelly + Molten Chrome Accents
                  </h2>
                </div>

                <span className="bg-[#1C1817] text-[#FFFDF9] text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-md shrink-0 ml-3">
                  EDITORIAL
                </span>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
