import React from 'react';
import { X, Sparkles, BookOpen, Heart, Share2, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NailStory } from '../types';

interface ArticleModalProps {
  story: NailStory | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ story, onClose }) => {
  if (!story) return null;

  return (
    <AnimatePresence>
      <motion.div
        id="article-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#24201F]/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          id="article-modal-content"
          initial={{ scale: 0.95, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 26, stiffness: 240 }}
          className="bg-[#FFFDF9] border border-[#E8CFC9] rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Header Nav */}
          <div className="sticky top-0 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#E8CFC9]/70 px-6 py-4 flex items-center justify-between z-20">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#4A4341] hover:text-[#C89088] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Stories</span>
            </button>

            <span className="font-editorial text-lg text-[#24201F] hidden sm:block">
              Nailsbylove_ Magazine
            </span>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-[#4A4341] hover:bg-[#F7EDE9] transition-colors"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Article Hero Cover */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F7EDE9]">
            <img
              src={story.coverImage}
              alt={story.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24201F]/85 via-[#24201F]/30 to-transparent flex items-end p-6 sm:p-10">
              <div className="text-white space-y-2">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-[10px] font-semibold tracking-[0.2em] uppercase">
                  {story.category} • {story.readTime}
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-tight">
                  {story.title}
                </h2>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="p-6 sm:p-10 space-y-8">
            
            {/* Quote Callout */}
            <div className="p-6 bg-[#F7EDE9]/60 rounded-2xl border-l-4 border-[#C89088] italic font-editorial text-xl sm:text-2xl text-[#24201F] leading-relaxed">
              {story.quote}
            </div>

            {/* Content Paragraphs */}
            <div className="space-y-6 text-[#4A4341] leading-relaxed font-light text-base sm:text-lg">
              {story.content.map((sec, idx) => (
                <div key={idx} className="space-y-2">
                  {sec.heading && (
                    <h3 className="font-editorial text-2xl text-[#24201F] font-normal pt-3">
                      {sec.heading}
                    </h3>
                  )}
                  <p>{sec.paragraph}</p>
                </div>
              ))}
            </div>

            {/* Palette Highlights if available */}
            {story.paletteHighlight && (
              <div className="p-6 bg-[#FAF6F0] rounded-2xl border border-[#E8CFC9] space-y-3">
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C827E] block">
                  Curated Editorial Palette
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {story.paletteHighlight.map((c) => (
                    <div key={c.name} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full border border-black/10 shadow-xs" style={{ backgroundColor: c.hex }} />
                      <span className="text-xs text-[#24201F] font-medium">{c.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Author Footer */}
            <div className="pt-6 border-t border-[#E8CFC9]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#8C827E] block">Written by</span>
                <span className="font-editorial text-lg text-[#24201F]">{story.author}</span>
              </div>

              <div className="text-right">
                <span className="font-brush-accent text-2xl text-[#C89088]">NAILS • LOVE • YOU</span>
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
