import React from 'react';
import { X, Heart, Sparkles, Shirt, Sparkle, Layers, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NailMood, PressOnLook } from '../types';

interface StyleDetailModalProps {
  item: NailMood | PressOnLook | null;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  isSaved: boolean;
}

export const StyleDetailModal: React.FC<StyleDetailModalProps> = ({
  item,
  onClose,
  onToggleSave,
  isSaved
}) => {
  if (!item) return null;

  const isMood = 'keywords' in item;
  const mood = isMood ? (item as NailMood) : null;
  const look = !isMood ? (item as PressOnLook) : null;

  return (
    <AnimatePresence>
      <motion.div
        id="style-detail-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#24201F]/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          id="style-detail-modal-content"
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="bg-[#FFFDF9] border border-[#E8CFC9] rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl relative p-6 sm:p-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full text-[#4A4341] hover:text-[#24201F] hover:bg-[#F7EDE9] transition-colors z-20"
            aria-label="Close style modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Visual Media */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-[#E8CFC9] bg-[#FAF6F0]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#24201F]/80 backdrop-blur-xs text-white text-[10px] uppercase tracking-wider font-semibold">
                    {isMood ? mood?.tag : `${look?.shape} Shape`}
                  </span>
                </div>
              </div>

              {/* Save to Moodboard Action */}
              <button
                type="button"
                onClick={() => onToggleSave(item.id)}
                className={`w-full py-3 px-4 rounded-full text-xs font-semibold tracking-wider flex items-center justify-center gap-2 transition-all ${
                  isSaved
                    ? 'bg-[#C89088] text-white shadow-sm'
                    : 'bg-[#F7EDE9] text-[#24201F] hover:bg-[#E8CFC9]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : 'text-[#C89088]'}`} />
                <span>{isSaved ? 'In Your Moodboard' : 'Add to My Moodboard'}</span>
              </button>
            </div>

            {/* Right: Rich Details & Styling Guide */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-[#C89088] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#8C827E]">
                    {isMood ? 'STYLE PERSONALITY' : 'PRESS-ON SET'}
                  </span>
                </div>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#24201F] leading-tight">
                  {item.title}
                </h3>
                {isMood && (
                  <p className="font-editorial text-lg text-[#C89088] italic mt-1">
                    {mood?.vibeQuote}
                  </p>
                )}
                {!isMood && (
                  <p className="text-xs text-[#8C827E] mt-1">
                    Finish: <strong className="text-[#24201F]">{look?.finish}</strong> • {look?.wearDuration}
                  </p>
                )}
              </div>

              <p className="text-sm text-[#4A4341] font-light leading-relaxed">
                {item.description}
              </p>

              {/* Mood-Specific Details */}
              {isMood && mood && (
                <div className="space-y-4">
                  {/* Palette */}
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#8C827E] block mb-2">
                      Aesthetic Color Palette
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {mood.palette.map((c) => (
                        <div key={c.name} className="flex items-center gap-1.5 px-2.5 py-1 bg-white rounded-lg border border-[#E8CFC9]">
                          <div className="w-3.5 h-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
                          <span className="text-xs text-[#24201F]">{c.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Shapes */}
                  <div className="p-4 bg-[#F7EDE9]/50 rounded-xl border border-[#E8CFC9]/70 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C89088] block">
                      Recommended Silhouettes
                    </span>
                    <p className="text-xs text-[#24201F]">
                      {mood.recommendedShapes.join(' • ')}
                    </p>
                  </div>

                  {/* Outfit Pairings */}
                  <div>
                    <div className="flex items-center gap-1.5 text-[#24201F] mb-2">
                      <Shirt className="w-3.5 h-3.5 text-[#C89088]" />
                      <span className="text-[11px] uppercase tracking-wider font-semibold">
                        Suggested Wardrobe Pairings
                      </span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#4A4341]">
                      {mood.outfitPairings.map((outfit, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-[#C89088]" />
                          <span>{outfit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Press-On Set-Specific Details */}
              {!isMood && look && (
                <div className="space-y-4">
                  <div className="p-4 bg-[#FAF6F0] rounded-xl border border-[#E8CFC9] space-y-2">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C827E] block">
                      Set Specifications
                    </span>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[#8C827E] block">Shape</span>
                        <strong className="text-[#24201F]">{look.shape} ({look.length})</strong>
                      </div>
                      <div>
                        <span className="text-[#8C827E] block">Durability</span>
                        <strong className="text-[#24201F]">{look.reusableTimes}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-[#F7EDE9]/40 rounded-xl border border-[#E8CFC9]/60">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C89088] block mb-1">
                      Aesthetic Styling Note
                    </span>
                    <p className="text-xs text-[#4A4341] italic">
                      {look.aestheticNotes}
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
