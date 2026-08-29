import React, { useState } from 'react';
import { Heart, Sparkles, Eye, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAIL_MOODS } from '../data/nailData';
import { NailMood } from '../types';

interface MoodSectionProps {
  onSelectMood: (mood: NailMood) => void;
  onToggleSaveMood: (moodId: string) => void;
  savedMoodIds: string[];
}

export const MoodSection: React.FC<MoodSectionProps> = ({
  onSelectMood,
  onToggleSaveMood,
  savedMoodIds
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [hoveredMoodId, setHoveredMoodId] = useState<string | null>(null);

  const filterOptions = [
    { id: 'all', label: 'All 6 Moods' },
    { id: 'the-romantic', label: 'Romantic' },
    { id: 'the-minimalist', label: 'Minimalist' },
    { id: 'the-statement', label: 'Statement' },
    { id: 'the-cool-girl', label: 'Cool Girl' },
    { id: 'the-classic', label: 'Classic' },
    { id: 'the-playful-one', label: 'Playful' }
  ];

  const displayedMoods = activeFilter === 'all'
    ? NAIL_MOODS
    : NAIL_MOODS.filter(m => m.id === activeFilter);

  return (
    <section id="moods" className="py-24 sm:py-32 bg-[#FFFDF9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7EDE9] border border-[#E8CFC9]">
              <Sparkles className="w-3.5 h-3.5 text-[#C89088]" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#4A4341]">
                STYLE DISCOVERY
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-normal text-[#24201F] leading-tight">
              WHAT'S YOUR
              <br />
              <span className="italic font-normal text-[#C89088]">NAIL MOOD?</span>
            </h2>

            <p className="text-base sm:text-lg text-[#8C827E] max-w-xl font-light">
              Pick a feeling. Find a look. Make it yours. Explore the 6 core aesthetic personalities crafted for every season of your life.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                id={`mood-filter-${opt.id}`}
                type="button"
                onClick={() => setActiveFilter(opt.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs tracking-wider transition-all duration-300 ${
                  activeFilter === opt.id
                    ? 'bg-[#24201F] text-white font-medium shadow-xs'
                    : 'bg-[#F7EDE9] text-[#4A4341] hover:bg-[#E8CFC9]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Mood Cards Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {displayedMoods.map((mood, idx) => {
              const isSaved = savedMoodIds.includes(mood.id);
              const isHovered = hoveredMoodId === mood.id;

              return (
                <motion.div
                  key={mood.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onMouseEnter={() => setHoveredMoodId(mood.id)}
                  onMouseLeave={() => setHoveredMoodId(null)}
                  className="group relative bg-[#FFFDF9] rounded-2xl border border-[#E8CFC9]/70 overflow-hidden shadow-[0_4px_25px_rgba(36,32,31,0.04)] hover:shadow-[0_15px_35px_rgba(200,144,136,0.15)] hover:border-[#C89088] transition-all duration-500 flex flex-col"
                >
                  {/* Card Image Wrapper */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#F7EDE9]">
                    <img
                      src={mood.image}
                      alt={mood.title}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24201F]/80 via-[#24201F]/20 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="font-editorial text-xl font-light text-white/90 bg-[#24201F]/40 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20">
                        {mood.number}
                      </span>

                      <button
                        id={`btn-save-mood-${mood.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSaveMood(mood.id);
                        }}
                        aria-label={isSaved ? 'Remove from moodboard' : 'Add to moodboard'}
                        className={`p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${
                          isSaved
                            ? 'bg-[#C89088] text-white shadow-md'
                            : 'bg-white/70 text-[#24201F] hover:bg-white hover:text-[#C89088]'
                        }`}
                        title={isSaved ? 'In your moodboard' : 'Save to moodboard'}
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
                      </button>
                    </div>

                    {/* Bottom In-Image Details */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 text-white space-y-2">
                      <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#E8CFC9] block">
                        {mood.tag}
                      </span>
                      
                      <h3 className="font-editorial text-2xl sm:text-3xl font-normal leading-tight">
                        {mood.title}
                      </h3>

                      <p className="text-xs text-white/80 line-clamp-2 font-light">
                        {mood.subtitle}
                      </p>

                      {/* Color Palette Swatches on Hover/Always */}
                      <div className="pt-2 flex items-center gap-1.5">
                        {mood.palette.map((color) => (
                          <div
                            key={color.name}
                            className="w-5 h-5 rounded-full border border-white/50 shadow-xs relative group/color"
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          >
                            <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#24201F] text-white text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/color:opacity-100 transition-opacity pointer-events-none z-20">
                              {color.name}
                            </span>
                          </div>
                        ))}
                        <span className="text-[10px] text-white/60 ml-2 font-light tracking-wide">
                          Palette
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5 bg-[#FFFDF9]">
                    <div className="space-y-3">
                      {/* Keywords Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {mood.keywords.slice(0, 4).map((kw) => (
                          <span
                            key={kw}
                            className="text-[10px] font-medium tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#F7EDE9] text-[#4A4341]"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-[#4A4341] font-light leading-relaxed">
                        {mood.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E8CFC9]/60 flex items-center justify-between">
                      <div className="text-[11px] text-[#8C827E]">
                        <span className="font-semibold text-[#24201F] block">Recommended</span>
                        {mood.recommendedShapes.slice(0, 2).join(' • ')}
                      </div>

                      <button
                        id={`btn-explore-mood-${mood.id}`}
                        type="button"
                        onClick={() => onSelectMood(mood)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#24201F] hover:text-[#C89088] group-hover:translate-x-0.5 transition-all cursor-pointer"
                      >
                        <span>EXPLORE LOOK</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C89088]" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
