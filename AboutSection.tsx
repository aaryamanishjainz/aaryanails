import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import mochaPolkaFloral from '../assets/images/mocha_aura_polka_flower_1787732542221.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F7EDE9]/60 border-b border-[#E8CFC9] relative overflow-hidden">
      
      {/* Decorative ambient elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#E8CFC9]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FFFDF9]/60 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Brand Story Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8CFC9] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C89088]" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#4A4341]">
                OUR STORY & ORIGIN
              </span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24201F] leading-[1.08]">
              A LITTLE MORE
              <br />
              <span className="italic font-normal text-[#C89088]">THAN NAILS.</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-[#4A4341] font-light leading-relaxed">
              <p className="font-editorial text-xl sm:text-2xl text-[#24201F] italic leading-snug">
                Nailsbylove_ was created from a simple belief:
              </p>

              <blockquote className="p-5 sm:p-6 bg-white rounded-2xl border-l-4 border-[#C89088] shadow-xs text-[#24201F] font-normal italic">
                “The smallest details can make you feel the most like yourself.”
              </blockquote>

              <p>
                Your nails can match your mood, complete an outfit, start a conversation or simply remind you to take ten quiet minutes to do something purely for yourself.
              </p>

              <p>
                This is a space to discover, experiment, learn, and fall a little more in love with the details. We created Nailsbylove_ to bridge the gap between high-fashion editorial aesthetics and effortless at-home application.
              </p>

              <p className="text-sm text-[#8C827E]">
                Because at the end of the day—
              </p>

              <div className="pt-2">
                <span className="font-editorial text-2xl sm:text-3xl text-[#24201F] font-semibold tracking-wider block">
                  NAILS • LOVE • YOU
                </span>
                <span className="font-brush-accent text-3xl text-[#C89088] block mt-1">
                  with love, the Nailsbylove_ team
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Photo Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Primary Image */}
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-2 border-white bg-[#FAF6F0]">
                <img
                  src={mochaPolkaFloral}
                  alt="Nailsbylove_ handcrafted nail set on denim with gold rings"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Note Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-[#E8CFC9] shadow-xl max-w-xs space-y-1.5"
              >
                <div className="flex items-center gap-1.5 text-[#C89088]">
                  <Heart className="w-3.5 h-3.5 fill-[#C89088]" />
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#24201F]">
                    Our Commitment
                  </span>
                </div>
                <p className="text-xs text-[#4A4341] font-light leading-relaxed">
                  Cruelty-free, vegan pigments, non-toxic salon adhesives, and reusable hand-sculpted acrylics.
                </p>
              </motion.div>

              {/* Secondary Stamp */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#E8CFC9] border border-white flex items-center justify-center p-3 text-center shadow-lg -rotate-12">
                <span className="font-editorial text-[11px] font-semibold uppercase tracking-wider text-[#24201F] leading-tight">
                  100%<br />REUSABLE<br />ART
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
