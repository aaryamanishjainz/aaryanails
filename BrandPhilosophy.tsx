import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const BrandPhilosophy: React.FC = () => {
  const principles = [
    {
      num: '01',
      title: 'EXPRESS',
      description: 'Your nails are another way to show who you are. An extension of your mood, personality, and personal style.'
    },
    {
      num: '02',
      title: 'EXPERIMENT',
      description: 'Try something new. Change your mind. There are no rules. Press-ons invite you to play without salon permanence.'
    },
    {
      num: '03',
      title: 'PLAY',
      description: 'Beauty should be enjoyable, not complicated. A quick 10-minute ritual that leaves you feeling effortlessly polished.'
    },
    {
      num: '04',
      title: 'LOVE',
      description: 'Wear what makes you feel confident, feminine and completely yourself. Because at the end of the day — Nails • Love • You.'
    }
  ];

  return (
    <section id="philosophy" className="py-24 sm:py-32 bg-[#24201F] text-[#FFFDF9] relative overflow-hidden">
      {/* Background soft ambient accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C89088]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#E8CFC9]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-[#E8CFC9]" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#E8CFC9]">
              OUR PHILOSOPHY
            </span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal leading-tight tracking-tight">
            WEAR WHAT
            <br />
            <span className="italic font-normal text-[#C89088]">YOU FEEL.</span>
          </h2>

          <p className="font-editorial text-xl sm:text-2xl text-[#E8CFC9] italic font-light max-w-xl mx-auto">
            “Your hands touch everything in your world. Treat them with the gentle art of self-love.”
          </p>
        </div>

        {/* 4 Brand Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#C89088]/60 transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <span className="font-editorial text-3xl font-light text-[#C89088] block">
                  {item.num}
                </span>
                <h3 className="font-editorial text-2xl font-normal tracking-wide text-white group-hover:text-[#E8CFC9] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
                  Principle {item.num}
                </span>
                <Heart className="w-3.5 h-3.5 text-[#C89088]/60 group-hover:text-[#C89088] transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Tagline Affirmation */}
        <div className="mt-20 pt-10 border-t border-white/10 text-center">
          <span className="font-brush-accent text-3xl sm:text-4xl text-[#E8CFC9] block">
            NAILS • LOVE • YOU
          </span>
          <span className="text-xs text-white/50 tracking-[0.2em] uppercase block mt-2">
            Made for every version of you
          </span>
        </div>

      </div>
    </section>
  );
};
