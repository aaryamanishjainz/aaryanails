import React, { useState } from 'react';
import { X, Heart, Sparkles, Trash2, Share2, Check, ArrowRight, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAIL_MOODS, PRESS_ON_LOOKS } from '../data/nailData';
import { INSTAGRAM_FULL_GRID_POSTS } from '../data/instagramGridData';
import { NailMood, PressOnLook } from '../types';

interface MoodboardDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedIds: string[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onSelectItem: (item: NailMood | PressOnLook) => void;
}

export const MoodboardDrawer: React.FC<MoodboardDrawerProps> = ({
  isOpen,
  onClose,
  savedIds,
  onRemoveItem,
  onClearAll,
  onSelectItem
}) => {
  const [copied, setCopied] = useState(false);

  const savedMoods = NAIL_MOODS.filter(m => savedIds.includes(m.id));
  const savedLooks = PRESS_ON_LOOKS.filter(l => savedIds.includes(l.id));
  const savedGridPosts = INSTAGRAM_FULL_GRID_POSTS.filter(p => savedIds.includes(p.id));

  const totalSaved = savedMoods.length + savedLooks.length + savedGridPosts.length;

  const handleShareMoodboard = () => {
    const listNames = [
      ...savedMoods.map(m => `Mood: ${m.title}`),
      ...savedLooks.map(l => `Set: ${l.title} (${l.shape})`),
      ...savedGridPosts.map(p => `Insta Feed: ${p.title} (${p.shape})`)
    ].join('\n• ');

    const textToCopy = `My Nailsbylove_ Curated Moodboard ✨\n\n• ${listNames}\n\nTagline: NAILS • LOVE • YOU\nDiscover your style at Nailsbylove_`;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="moodboard-drawer-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#24201F]/50 backdrop-blur-xs flex justify-end"
          onClick={onClose}
        >
          <motion.div
            id="moodboard-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="w-full max-w-md bg-[#FFFDF9] border-l border-[#E8CFC9] h-full shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-[#E8CFC9]/70 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 fill-[#C89088] text-[#C89088]" />
                <h3 className="font-editorial text-2xl text-[#24201F]">
                  My Love Moodboard
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {totalSaved > 0 && (
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="p-1.5 text-xs text-[#8C827E] hover:text-[#B9474F] transition-colors"
                    title="Clear moodboard"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full text-[#4A4341] hover:bg-[#F7EDE9] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content List */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {totalSaved === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#F7EDE9] text-[#C89088] flex items-center justify-center mx-auto">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h4 className="font-editorial text-2xl text-[#24201F]">Your canvas is waiting</h4>
                  <p className="text-xs text-[#8C827E] max-w-xs mx-auto leading-relaxed">
                    Tap the heart icon on any style personality, press-on set, or color shade to curate your personal nail aesthetic.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 text-xs font-semibold tracking-wider text-[#24201F] bg-[#F7EDE9] hover:bg-[#E8CFC9] rounded-full transition-colors"
                  >
                    Start Exploring
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Saved Mood Personalities */}
                  {savedMoods.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C827E] block">
                        Saved Style Personalities ({savedMoods.length})
                      </span>
                      <div className="space-y-2.5">
                        {savedMoods.map((m) => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E8CFC9] hover:border-[#C89088] transition-colors group"
                          >
                            <div
                              className="flex items-center gap-3 cursor-pointer flex-1"
                              onClick={() => {
                                onSelectItem(m);
                                onClose();
                              }}
                            >
                              <img
                                src={m.image}
                                alt={m.title}
                                className="w-12 h-12 rounded-lg object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h5 className="font-editorial text-base text-[#24201F] group-hover:text-[#C89088] transition-colors leading-tight">
                                  {m.title}
                                </h5>
                                <span className="text-[10px] text-[#8C827E]">{m.tag}</span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(m.id)}
                              className="p-2 text-[#8C827E] hover:text-[#B9474F] transition-colors"
                              aria-label="Remove item"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Saved Press-On Sets */}
                  {savedLooks.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C827E] block">
                        Saved Press-On Sets ({savedLooks.length})
                      </span>
                      <div className="space-y-2.5">
                        {savedLooks.map((l) => (
                          <div
                            key={l.id}
                            className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E8CFC9] hover:border-[#C89088] transition-colors group"
                          >
                            <div
                              className="flex items-center gap-3 cursor-pointer flex-1"
                              onClick={() => {
                                onSelectItem(l);
                                onClose();
                              }}
                            >
                              <img
                                src={l.image}
                                alt={l.title}
                                className="w-12 h-12 rounded-lg object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h5 className="font-editorial text-base text-[#24201F] group-hover:text-[#C89088] transition-colors leading-tight">
                                  {l.title}
                                </h5>
                                <span className="text-[10px] text-[#8C827E]">{l.shape} • {l.finish}</span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(l.id)}
                              className="p-2 text-[#8C827E] hover:text-[#B9474F] transition-colors"
                              aria-label="Remove item"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Saved Instagram Grid Sets */}
                  {savedGridPosts.length > 0 && (
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-[#8C827E] flex items-center gap-1.5">
                        <Instagram className="w-3 h-3 text-[#C86D62]" />
                        <span>Saved Instagram Drops ({savedGridPosts.length})</span>
                      </span>
                      <div className="space-y-2.5">
                        {savedGridPosts.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E8CFC9] hover:border-[#C89088] transition-colors group"
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <img
                                src={p.image}
                                alt={p.title}
                                className="w-12 h-12 rounded-lg object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h5 className="font-editorial text-base text-[#24201F] leading-tight">
                                  {p.title}
                                </h5>
                                <span className="text-[10px] text-[#8C827E]">{p.shape} • {p.date}</span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(p.id)}
                              className="p-2 text-[#8C827E] hover:text-[#B9474F] transition-colors"
                              aria-label="Remove item"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {totalSaved > 0 && (
              <div className="p-6 border-t border-[#E8CFC9]/70 bg-[#F7EDE9]/40 space-y-3">
                <button
                  type="button"
                  onClick={handleShareMoodboard}
                  className="w-full py-3 px-4 bg-[#24201F] hover:bg-[#C89088] text-white text-xs font-semibold tracking-wider uppercase rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Curated List!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Copy My Moodboard List</span>
                    </>
                  )}
                </button>

                <p className="text-[10px] text-center text-[#8C827E]">
                  NAILS • LOVE • YOU — Wear what you feel.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
