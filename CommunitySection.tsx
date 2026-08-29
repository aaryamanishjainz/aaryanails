import React, { useState } from 'react';
import { Instagram, Heart, Sparkles, Grid, Smartphone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMMUNITY_POSTS } from '../data/nailData';
import { CommunityPost } from '../types';
import { InstagramPhoneMockup } from './InstagramPhoneMockup';

interface CommunitySectionProps {
  onOpenInstagramGrid?: () => void;
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({ onOpenInstagramGrid }) => {
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [communityTab, setCommunityTab] = useState<'gallery' | 'instagram'>('gallery');

  return (
    <section id="community" className="py-24 sm:py-32 bg-[#FFFDF9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7EDE9] border border-[#E8CFC9]">
            <Sparkles className="w-3.5 h-3.5 text-[#C86D62]" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#4A4341]">
              COMMUNITY MOODS
            </span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24201F] leading-tight">
            LOVE WHAT
            <br />
            <span className="italic font-normal text-[#C86D62]">WE'RE WEARING.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#8C827E] font-light">
            Discover new nail moods, colours, looks and little moments of inspiration shared by our creative community.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              id="btn-community-instagram"
              href="https://instagram.com/nailsbylove_e"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#24201F] hover:bg-[#C86D62] text-white text-xs font-semibold tracking-[0.18em] uppercase rounded-full transition-all duration-300 shadow-sm cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>FOLLOW @NAILSBYLOVE_E</span>
            </a>

            <div className="flex items-center gap-2 text-xs text-[#8C827E]">
              <span className="px-3 py-1.5 bg-[#F7EDE9] rounded-full">#NailsByLoveE</span>
              <span className="px-3 py-1.5 bg-[#F7EDE9] rounded-full">#WhereEverySetEats</span>
              <span className="px-3 py-1.5 bg-[#F7EDE9] rounded-full">#NailsLoveYou</span>
            </div>
          </div>

          {/* View Tab Selector */}
          <div className="pt-4 flex flex-wrap justify-center gap-2">
            <div className="inline-flex p-1 bg-[#F7EDE9] rounded-full border border-[#E8CFC9]">
              <button
                type="button"
                onClick={() => setCommunityTab('gallery')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  communityTab === 'gallery'
                    ? 'bg-[#24201F] text-white shadow-xs'
                    : 'text-[#4A4341] hover:text-[#C86D62]'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Community Highlights</span>
              </button>

              <button
                type="button"
                onClick={() => setCommunityTab('instagram')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  communityTab === 'instagram'
                    ? 'bg-[#24201F] text-white shadow-xs'
                    : 'text-[#4A4341] hover:text-[#C86D62]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Live Instagram Phone</span>
              </button>
            </div>

            {onOpenInstagramGrid && (
              <button
                id="btn-community-zoom-grid"
                type="button"
                onClick={onOpenInstagramGrid}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#C86D62] hover:bg-[#B85042] text-white text-xs font-semibold tracking-wider transition-all shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>ZOOM INTO FULL GRID (30 SETS)</span>
              </button>
            )}
          </div>
        </div>

        {/* Content View Switching */}
        <AnimatePresence mode="wait">
          {communityTab === 'gallery' ? (
            /* 6 Community Grid Tiles */
            <motion.div
              key="gallery-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6"
            >
              {COMMUNITY_POSTS.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onClick={() => setSelectedPost(post)}
                  className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-2xs hover:shadow-xl border border-[#E8CFC9]/70 bg-[#FAF6F0]"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Hover Overlay with Likes & Handle */}
                  <div className="absolute inset-0 bg-[#24201F]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-white">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium truncate max-w-[80px]">{post.handle}</span>
                      <Instagram className="w-3.5 h-3.5 text-[#E8CFC9]" />
                    </div>

                    <div className="text-center space-y-1">
                      <div className="flex items-center justify-center gap-1 text-xs">
                        <Heart className="w-3.5 h-3.5 fill-[#E8CFC9] text-[#E8CFC9]" />
                        <span>{post.likes.toLocaleString()}</span>
                      </div>
                      <span className="text-[10px] text-[#E8CFC9] font-script-accent text-base block">
                        {post.moodTag}
                      </span>
                    </div>

                    <div className="text-center">
                      <span className="text-[9px] uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full font-medium">
                        View Post
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Live Instagram Phone Mockup Showcase */
            <motion.div
              key="phone-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center py-6"
            >
              <InstagramPhoneMockup onOpenFullGrid={onOpenInstagramGrid} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Community Post Lightbox Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            id="community-post-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#24201F]/70 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#FFFDF9] border border-[#E8CFC9] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#24201F]/60 text-white hover:bg-[#24201F] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-square bg-[#FAF6F0]">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.caption}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedPost.avatar}
                      alt={selectedPost.author}
                      className="w-9 h-9 rounded-full object-cover border border-[#E8CFC9]"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-semibold text-[#24201F]">{selectedPost.author}</h4>
                      <span className="text-[11px] text-[#8C827E]">{selectedPost.handle}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-[#C89088] font-semibold">
                    <Heart className="w-4 h-4 fill-[#C89088]" />
                    <span>{selectedPost.likes.toLocaleString()} loves</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#4A4341] font-light leading-relaxed">
                  {selectedPost.caption}
                </p>

                <div className="pt-3 border-t border-[#E8CFC9]/70 flex items-center justify-between text-xs">
                  <span className="text-[#8C827E]">
                    Set: <strong className="text-[#24201F]">{selectedPost.nailStyle}</strong>
                  </span>
                  <span className="font-script-accent text-xl text-[#C89088]">{selectedPost.moodTag}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
