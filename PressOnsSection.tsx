import React, { useState } from 'react';
import { Sparkles, Layers, RefreshCw, Clock, Shield, Palette, Shirt, ArrowRight, Heart, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { PRESS_ON_LOOKS } from '../data/nailData';
import { INSTAGRAM_FULL_GRID_POSTS } from '../data/instagramGridData';
import { PressOnLook } from '../types';

interface PressOnsSectionProps {
  onOpenShapeGuide: () => void;
  onSelectLook: (look: PressOnLook) => void;
  onToggleSaveLook: (lookId: string) => void;
  savedLookIds: string[];
  onOpenInstagramGrid?: () => void;
}

export const PressOnsSection: React.FC<PressOnsSectionProps> = ({
  onOpenShapeGuide,
  onSelectLook,
  onToggleSaveLook,
  savedLookIds,
  onOpenInstagramGrid
}) => {
  const [activeShapeFilter, setActiveShapeFilter] = useState<string>('All');

  const shapeFilters = ['All', 'Almond', 'Oval', 'Square', 'Coffin', 'Stiletto'];

  const filteredLooks = activeShapeFilter === 'All'
    ? PRESS_ON_LOOKS
    : PRESS_ON_LOOKS.filter(look => look.shape.toLowerCase() === activeShapeFilter.toLowerCase());

  const benefits = [
    {
      icon: Palette,
      title: 'Infinite Palette Freedom',
      description: 'Switch from glazed oat milk to deep cherry Bordeaux in minutes without waiting for coats to dry.'
    },
    {
      icon: Layers,
      title: 'Explore Any Silhouette',
      description: 'Test Almond, Coffin, Stiletto or Square without growing or trimming your natural nails.'
    },
    {
      icon: Clock,
      title: '10-Minute Salon Precision',
      description: 'Flawless salon-grade gel architecture applied from the comfort of your vanity mirror.'
    },
    {
      icon: Shirt,
      title: 'Outfit & Mood Matching',
      description: 'Coordinate your hands with your wardrobe for galas, dates, brunch, or casual weekend linen.'
    },
    {
      icon: RefreshCw,
      title: '5+ Reusable Wears',
      description: 'Crafted with premium salon acrylic polymers designed to be worn, removed, and worn again.'
    },
    {
      icon: Shield,
      title: 'Zero Natural Nail Damage',
      description: 'Gentle warm oil soak release preserves your natural nail plate and natural keratin health.'
    }
  ];

  return (
    <section id="press-ons" className="py-24 sm:py-32 bg-[#F7EDE9]/40 border-b border-[#E8CFC9]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8CFC9] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C89088]" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#4A4341]">
              EDITORIAL LOOKBOOK
            </span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24201F] leading-[1.08]">
            PRESS-ONS,
            <br />
            <span className="italic font-normal text-[#C89088]">YOUR WAY.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#4A4341] font-light leading-relaxed">
            One mood today. Another tomorrow. Press-ons give you the freedom to experiment, switch things up and try a new version of your style whenever you feel like it.
          </p>

          <div className="pt-2">
            <button
              id="btn-open-shape-guide-top"
              type="button"
              onClick={onOpenShapeGuide}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#24201F] bg-white hover:bg-[#F7EDE9] px-5 py-2.5 rounded-full border border-[#E8CFC9] shadow-xs hover:border-[#C89088] transition-all cursor-pointer"
            >
              <span>Explore Shape & Sizing Guide</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C89088]" />
            </button>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-7 border border-[#E8CFC9]/80 shadow-[0_4px_20px_rgba(36,32,31,0.03)] hover:border-[#C89088] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F7EDE9] flex items-center justify-center text-[#C89088] mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-xl font-medium text-[#24201F] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#8C827E] leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Curated Lookbook Grid Header & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-6 border-t border-[#E8CFC9]/70">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8C827E] block">
              CURATED SETS
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#24201F]">
              Visual Lookbook Showcase
            </h3>
          </div>

          {/* Shape Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[#8C827E] mr-1 hidden md:inline">Shape:</span>
            {shapeFilters.map((shape) => (
              <button
                key={shape}
                id={`presson-shape-${shape.toLowerCase()}`}
                type="button"
                onClick={() => setActiveShapeFilter(shape)}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  activeShapeFilter === shape
                    ? 'bg-[#24201F] text-white font-medium'
                    : 'bg-white text-[#4A4341] hover:bg-[#F7EDE9] border border-[#E8CFC9]/60'
                }`}
              >
                {shape}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Looks Editorial Lookbook Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLooks.map((look) => {
            const isSaved = savedLookIds.includes(look.id);

            return (
              <div
                key={look.id}
                className="group relative bg-[#FFFDF9] rounded-2xl border border-[#E8CFC9]/70 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#C89088] transition-all duration-500 flex flex-col"
              >
                {/* Lookbook Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#FAF6F0]">
                  <img
                    src={look.image}
                    alt={look.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-[#24201F]/75 backdrop-blur-xs text-white text-[10px] tracking-wider uppercase font-medium">
                      {look.shape} • {look.length}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/90 text-[#C89088] text-[10px] tracking-wider uppercase font-semibold">
                      {look.finish}
                    </span>
                  </div>

                  {/* Heart Save Button */}
                  <button
                    id={`btn-save-look-${look.id}`}
                    type="button"
                    onClick={() => onToggleSaveLook(look.id)}
                    aria-label="Save set to moodboard"
                    className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all ${
                      isSaved
                        ? 'bg-[#C89088] text-white shadow-md'
                        : 'bg-white/80 text-[#24201F] hover:bg-white hover:text-[#C89088]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
                  </button>

                  {/* Gradient Bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#24201F]/80 to-transparent p-4 flex items-end">
                    <span className="text-white text-xs font-script-accent text-xl">
                      {look.moodName}
                    </span>
                  </div>
                </div>

                {/* Look Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-editorial text-2xl font-normal text-[#24201F] leading-tight">
                      {look.title}
                    </h4>
                    <p className="text-xs text-[#4A4341] font-light leading-relaxed line-clamp-2">
                      {look.description}
                    </p>
                    <p className="text-[11px] text-[#8C827E] italic">
                      {look.aestheticNotes}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8CFC9]/60 flex items-center justify-between">
                    <div className="text-[10px] text-[#8C827E] space-y-0.5">
                      <span className="text-[#24201F] font-semibold block">{look.reusableTimes}</span>
                      <span>{look.wearDuration}</span>
                    </div>

                    <button
                      id={`btn-inspect-look-${look.id}`}
                      type="button"
                      onClick={() => onSelectLook(look)}
                      className="px-4 py-1.5 text-xs font-semibold tracking-wider text-[#24201F] bg-[#F7EDE9] hover:bg-[#C89088] hover:text-white rounded-full transition-colors cursor-pointer"
                    >
                      VIEW LOOK
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Instagram Grid Fast Link Callout inside Press-Ons */}
        {onOpenInstagramGrid && (
          <div className="mt-16 bg-[#FFFDF9] rounded-3xl p-8 sm:p-10 border border-[#E8CFC9] flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[#F7EDE9] border border-[#E8CFC9] flex items-center justify-center shrink-0 text-[#C86D62]">
                <Instagram className="w-7 h-7" />
              </div>
              <div className="space-y-1 text-left">
                <div className="inline-flex items-center gap-1.5 text-[#C86D62] text-[10px] font-bold tracking-[0.2em] uppercase">
                  <Sparkles className="w-3 h-3" />
                  <span>30 LIVE ATELIER DROPS</span>
                </div>
                <h4 className="font-editorial text-2xl sm:text-3xl text-[#24201F]">
                  Looking for More Custom Designs & Terrazzo Art?
                </h4>
                <p className="text-xs sm:text-sm text-[#8C827E] font-light max-w-xl">
                  Explore our interactive 30-set Instagram archive with 4-column zoom controls, swatch palettes, and direct moodboard saving.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenInstagramGrid}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#24201F] hover:bg-[#C86D62] text-white text-xs font-semibold tracking-wider transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer shrink-0"
            >
              <span>EXPLORE 30 INSTAGRAM SETS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
