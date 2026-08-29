import React from 'react';
import { Sparkles, ArrowRight, Heart, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { InstagramPhoneMockup } from './InstagramPhoneMockup';

interface BrandIntroProps {
  onStoryClick: () => void;
  onOpenInstagramGrid?: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onStoryClick, onOpenInstagramGrid }) => {
  const adjectives = [
    { label: 'Soft', color: 'bg-[#F6E3DF] text-[#A86F67]' },
    { label: 'Bold', color: 'bg-[#B9474F]/15 text-[#B9474F]' },
    { label: 'Romantic', color: 'bg-[#E8CFC9] text-[#24201F]' },
    { label: 'Playful', color: 'bg-[#F3D982]/30 text-[#8F6A00]' },
    { label: 'Minimal', color: 'bg-[#EFE7DA] text-[#4A4341]' },
    { label: 'Unexpected', color: 'bg-[#BFD6DF]/40 text-[#325868]' }
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#F7EDE9]/50 border-y border-[#E8CFC9]/60 relative overflow-hidden"
    >
      {/* Delicate Pink Polka Dot Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply"
        style={{
          backgroundImage: 'radial-gradient(#F39AB0 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px'
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Pink Instagram Phone Mockup with Astonished Vintage Reader Collage */}
          <div className="lg:col-span-5 relative order-2 lg:order-1 flex justify-center py-6">
            <InstagramPhoneMockup className="w-full" onOpenFullGrid={onOpenInstagramGrid} />
          </div>

          {/* Right Column: Narrative & Philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 order-1 lg:order-2">
            <div className="flex items-center gap-2 text-[#C89088]">
              <Sparkles className="w-4 h-4" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#8C827E]">
                ATELIER ESSENCE & SOCIAL FEED
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-normal text-[#24201F] leading-[1.12]">
              MORE THAN
              <br />
              <span className="italic font-normal text-[#C86D62]">JUST NAILS.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#4A4341] font-light leading-relaxed">
              <p className="font-editorial text-xl sm:text-2xl text-[#24201F] italic leading-snug">
                “Nails are a small detail that can say a lot.”
              </p>

              {/* Adjectives Pills */}
              <div className="flex flex-wrap gap-2 py-2">
                {adjectives.map((item) => (
                  <span
                    key={item.label}
                    className={`px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase ${item.color} transition-transform hover:scale-105`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>

              <p>
                <strong className="font-semibold text-[#24201F]">Nailsbylove_</strong> exists for every version of you — helping you discover, experiment with and wear the styles that make you feel most like yourself.
              </p>
              
              <p className="text-sm sm:text-base text-[#8C827E]">
                Where every set eats 💗 Follow our live daily dispatches at <strong className="text-[#24201F]">@nailsbylove_e</strong> for fresh drops, styling tutorials, and custom press-on orders.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                id="btn-brand-intro-story"
                type="button"
                onClick={onStoryClick}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#24201F] hover:text-[#C86D62] pb-1 border-b-2 border-[#24201F] hover:border-[#C86D62] transition-all duration-300 group cursor-pointer"
              >
                <span>OUR STORY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

              {onOpenInstagramGrid && (
                <button
                  id="btn-brand-intro-zoom-grid"
                  type="button"
                  onClick={onOpenInstagramGrid}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#24201F] text-white hover:bg-[#C86D62] text-xs font-semibold tracking-wider transition-all duration-300 shadow-xs cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FAD2E1]" />
                  <span>ZOOM INTO INSTA GRID (24)</span>
                </button>
              )}

              <a
                href="https://instagram.com/nailsbylove_e"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E8CFC9] text-xs font-semibold text-[#24201F] hover:text-[#C86D62] hover:border-[#C86D62] transition-colors shadow-2xs"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C86D62]" />
                <span>@nailsbylove_e</span>
              </a>

              <div className="flex items-center gap-1.5 text-[#C86D62]">
                <Heart className="w-4 h-4 fill-[#C86D62]" />
                <span className="font-brush-accent text-2xl text-[#C86D62]">made with love</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
