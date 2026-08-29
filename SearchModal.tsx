import React, { useState } from 'react';
import { X, Search, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAIL_MOODS, PRESS_ON_LOOKS, SHADE_CATEGORIES, NAIL_STORIES } from '../data/nailData';
import { NailMood, PressOnLook, NailStory } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMood: (mood: NailMood) => void;
  onSelectLook: (look: PressOnLook) => void;
  onReadStory: (story: NailStory) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectMood,
  onSelectLook,
  onReadStory
}) => {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const matchedMoods = trimmed
    ? NAIL_MOODS.filter(m =>
        m.title.toLowerCase().includes(trimmed) ||
        m.description.toLowerCase().includes(trimmed) ||
        m.keywords.some(k => k.toLowerCase().includes(trimmed))
      )
    : [];

  const matchedLooks = trimmed
    ? PRESS_ON_LOOKS.filter(l =>
        l.title.toLowerCase().includes(trimmed) ||
        l.shape.toLowerCase().includes(trimmed) ||
        l.finish.toLowerCase().includes(trimmed) ||
        l.description.toLowerCase().includes(trimmed)
      )
    : [];

  const matchedShades = trimmed
    ? SHADE_CATEGORIES.filter(s =>
        s.name.toLowerCase().includes(trimmed) ||
        s.tagline.toLowerCase().includes(trimmed) ||
        s.description.toLowerCase().includes(trimmed)
      )
    : [];

  const matchedStories = trimmed
    ? NAIL_STORIES.filter(st =>
        st.title.toLowerCase().includes(trimmed) ||
        st.excerpt.toLowerCase().includes(trimmed) ||
        st.category.toLowerCase().includes(trimmed)
      )
    : [];

  const totalMatches = matchedMoods.length + matchedLooks.length + matchedShades.length + matchedStories.length;

  const quickTags = ['Cherry Red', 'Chrome', 'Minimalist French', 'Romantic Pink', 'Almond', 'Butter Yellow', 'Nail Prep'];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="search-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#24201F]/60 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
          onClick={onClose}
        >
          <motion.div
            id="search-modal-content"
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="bg-[#FFFDF9] border border-[#E8CFC9] rounded-3xl w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Header */}
            <div className="p-5 border-b border-[#E8CFC9] flex items-center gap-3">
              <Search className="w-5 h-5 text-[#C89088]" />
              <input
                id="search-input-field"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search styles, moods, shades, shapes (e.g. cherry, chrome, almond)..."
                autoFocus
                className="w-full bg-transparent text-sm sm:text-base text-[#24201F] placeholder:text-[#8C827E] focus:outline-none font-light"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-1 text-xs text-[#8C827E] hover:text-[#24201F]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full text-[#4A4341] hover:bg-[#F7EDE9] transition-colors ml-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Results */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {!query && (
                <div className="space-y-4">
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-[#8C827E] block">
                    Popular Aesthetic Inquiries
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                        className="px-3.5 py-1.5 rounded-full bg-[#F7EDE9] hover:bg-[#E8CFC9] text-xs text-[#24201F] transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query && totalMatches === 0 && (
                <div className="text-center py-10 space-y-2">
                  <p className="font-editorial text-2xl text-[#24201F]">No matches found for "{query}"</p>
                  <p className="text-xs text-[#8C827E]">Try searching for romantic, cherry, chrome, square, or prep.</p>
                </div>
              )}

              {/* Matched Moods */}
              {matchedMoods.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C827E] block">
                    Style Personalities ({matchedMoods.length})
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchedMoods.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => {
                          onSelectMood(m);
                          onClose();
                        }}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#E8CFC9] hover:border-[#C89088] cursor-pointer transition-colors"
                      >
                        <img src={m.image} alt={m.title} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <div>
                          <h5 className="font-editorial text-base text-[#24201F] leading-tight">{m.title}</h5>
                          <span className="text-[10px] text-[#8C827E]">{m.tag}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Looks */}
              {matchedLooks.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C827E] block">
                    Press-On Sets ({matchedLooks.length})
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchedLooks.map((l) => (
                      <div
                        key={l.id}
                        onClick={() => {
                          onSelectLook(l);
                          onClose();
                        }}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#E8CFC9] hover:border-[#C89088] cursor-pointer transition-colors"
                      >
                        <img src={l.image} alt={l.title} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                        <div>
                          <h5 className="font-editorial text-base text-[#24201F] leading-tight">{l.title}</h5>
                          <span className="text-[10px] text-[#8C827E]">{l.shape} • {l.finish}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Stories */}
              {matchedStories.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C827E] block">
                    Nail Stories ({matchedStories.length})
                  </span>
                  <div className="space-y-2">
                    {matchedStories.map((st) => (
                      <div
                        key={st.id}
                        onClick={() => {
                          onReadStory(st);
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E8CFC9] hover:border-[#C89088] cursor-pointer transition-colors"
                      >
                        <div>
                          <h5 className="font-editorial text-base text-[#24201F] leading-tight">{st.title}</h5>
                          <span className="text-[10px] text-[#8C827E]">{st.category} • {st.readTime}</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C89088]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#E8CFC9]/70 bg-[#F7EDE9]/30 text-center">
              <span className="text-[11px] text-[#8C827E]">Nailsbylove_ — NAILS • LOVE • YOU</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
