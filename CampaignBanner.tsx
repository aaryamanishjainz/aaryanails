import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import moriBerryRibbon from '../assets/images/bordeaux_tortoise_stars_1787732522078.jpg';

export const CampaignBanner: React.FC = () => {
  return (
    <section id="campaign" className="relative w-full py-28 sm:py-36 overflow-hidden bg-[#24201F]">
      {/* Background High-Fashion Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src={moriBerryRibbon}
          alt="High fashion manicure campaign editorial"
          className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-[1.1]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#24201F]/85 via-[#24201F]/50 to-[#24201F]/85" />
      </div>

      {/* Campaign Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#FFFDF9] space-y-6">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E8CFC9]" />
          <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-white">
            SEASONAL CAMPAIGN
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-editorial text-4xl sm:text-7xl lg:text-8xl font-normal tracking-tight leading-[1.05]"
        >
          SMALL DETAILS.
          <br />
          <span className="italic font-normal text-[#E8CFC9]">BIG LOVE.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-editorial text-xl sm:text-2xl text-[#E8CFC9] italic max-w-xl mx-auto font-light"
        >
          Love is in the little things. Wear what you feel, whenever you feel it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="pt-4 flex items-center justify-center gap-3 text-white/80"
        >
          <span className="h-px w-12 bg-white/40" />
          <Heart className="w-4 h-4 text-[#E8CFC9] fill-[#E8CFC9]" />
          <span className="font-script-accent text-2xl text-white">Nailsbylove_</span>
          <span className="h-px w-12 bg-white/40" />
        </motion.div>

      </div>
    </section>
  );
};
