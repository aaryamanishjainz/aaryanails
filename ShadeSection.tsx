import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SHADE_CATEGORIES } from '../data/nailData';
import { ShadeCategory } from '../types';

interface ShadeSectionProps {
  onExploreMood: (moodId: string) => void;
}

export const ShadeSection: React.FC<ShadeSectionProps> = ({ onExploreMood }) => {
  const [selectedShadeId, setSelectedShadeId] = useState<string>('blush-hour');

  const selectedShade = SHADE_CATEGORIES.find(s => s.id === selectedShadeId) || SHADE_CATEGORIES[0];

  return (
    <section id="shades" className="py-24 sm:py-32 bg-[#FFFDF9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7EDE9] border border-[#E8CFC9]">
              <Sparkles className="w-3.5 h-3.5 text-[#C89088]" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#4A4341]">
                COLOUR-DRIVEN DISCOVERY
              </span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24201F] leading-tight">
              FIND YOUR
              <br />
              <span className="italic font-normal text-[#C89088]">SHADE.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#8C827E] max-w-xl font-light">
              From barely-there glazed oat milk to intoxicating cherry Bordeaux. Explore our curated shade families designed to flatter every skin undertone.
            </p>
          </div>

          <div className="text-right hidden md:block">
            <span className="font-script-accent text-3xl text-[#C89088] block">
              Color is emotion
            </span>
            <span className="text-xs text-[#8C827E]">Select a shade to view aesthetic notes</span>
          </div>
        </div>

        {/* 8 Shades Interactive Swatch Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 mb-12">
          {SHADE_CATEGORIES.map((shade) => {
            const isSelected = selectedShadeId === shade.id;

            return (
              <button
                key={shade.id}
                id={`shade-tab-${shade.id}`}
                type="button"
                onClick={() => setSelectedShadeId(shade.id)}
                className={`p-3 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                  isSelected
                    ? 'border-[#24201F] bg-[#F7EDE9] shadow-md -translate-y-1'
                    : 'border-[#E8CFC9]/70 bg-white hover:border-[#C89088] hover:bg-[#FFFDF9]'
                }`}
              >
                {/* Color Swatch Circle */}
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-7 h-7 rounded-full border border-black/10 shadow-xs relative"
                    style={{ backgroundColor: shade.hex }}
                  >
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-white drop-shadow-md absolute inset-0 m-auto" />
                    )}
                  </div>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C89088]" />
                  )}
                </div>

                <div>
                  <span className="font-editorial text-sm font-medium text-[#24201F] block leading-tight">
                    {shade.name}
                  </span>
                  <span className="text-[9px] text-[#8C827E] tracking-wider uppercase block mt-0.5">
                    Explore
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Shade Editorial Showcase Collage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedShade.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F7EDE9]/40 rounded-3xl p-6 sm:p-10 border border-[#E8CFC9]"
          >
            {/* Left: Shade Collage Images */}
            <div className="lg:col-span-6 relative">
              <div className="relative">
                {/* Main Shade Image */}
                <div className="aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-[#E8CFC9] bg-[#FAF6F0]">
                  <img
                    src={selectedShade.image}
                    alt={selectedShade.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24201F]/50 via-transparent to-transparent flex items-end p-6">
                    <span className="font-script-accent text-3xl text-white">
                      {selectedShade.name.toLowerCase()}
                    </span>
                  </div>
                </div>

                {/* Overlapping Color Palette Strip */}
                <div className="absolute -bottom-5 right-6 bg-white p-2.5 rounded-xl shadow-lg border border-[#E8CFC9] flex items-center gap-2">
                  {selectedShade.accentColors.map((hex, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-lg border border-black/10"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                  <span className="text-[10px] text-[#8C827E] uppercase tracking-wider font-semibold pl-1">
                    Gradation
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Shade Editorial Story & Undertone Match */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full border border-black/15"
                    style={{ backgroundColor: selectedShade.hex }}
                  />
                  <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C89088]">
                    SHADE PROFILE
                  </span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#24201F]">
                  {selectedShade.name}
                </h3>

                <p className="font-editorial text-lg text-[#C89088] italic">
                  {selectedShade.tagline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#4A4341] font-light leading-relaxed">
                {selectedShade.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-xl border border-[#E8CFC9]/70">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C827E] block mb-1">
                    Aesthetic Vibe
                  </span>
                  <p className="text-xs text-[#24201F] leading-relaxed">
                    {selectedShade.vibe}
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E8CFC9]/70">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C827E] block mb-1">
                    Undertone Harmony
                  </span>
                  <p className="text-xs text-[#24201F] leading-relaxed">
                    {selectedShade.undertoneMatch}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#moods"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('moods');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#24201F] hover:text-[#C89088] transition-colors group cursor-pointer"
                >
                  <span>SEE HOW THIS SHADE LOOKS IN MOODS</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
