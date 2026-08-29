import React from 'react';
import { Sparkles, BookOpen, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { NAIL_STORIES } from '../data/nailData';
import { NailStory } from '../types';

interface NailStoriesSectionProps {
  onReadStory: (story: NailStory) => void;
}

export const NailStoriesSection: React.FC<NailStoriesSectionProps> = ({ onReadStory }) => {
  const featuredStory = NAIL_STORIES[0];
  const gridStories = NAIL_STORIES.slice(1);

  return (
    <section id="stories" className="py-24 sm:py-32 bg-[#FFFDF9] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7EDE9] border border-[#E8CFC9]">
              <Sparkles className="w-3.5 h-3.5 text-[#C89088]" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#4A4341]">
                DIGITAL PUBLICATION
              </span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24201F] leading-tight">
              NAIL STORIES<span className="text-[#C89088] font-mono">.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#8C827E] max-w-xl font-light">
              Essays on color theory, personal identity, and the quiet poetry of caring for your hands.
            </p>
          </div>

          <div className="hidden md:block text-right">
            <span className="font-script-accent text-3xl text-[#C89088] block">
              The Style Edit
            </span>
            <span className="text-xs text-[#8C827E]">Curated by Nailsbylove_</span>
          </div>
        </div>

        {/* Featured Story — Large Editorial Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#F7EDE9]/50 rounded-3xl border border-[#E8CFC9] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500 mb-14 grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          {/* Image */}
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-[4/3] overflow-hidden bg-[#FAF6F0]">
            <img
              src={featuredStory.coverImage}
              alt={featuredStory.title}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-xs px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#24201F]">
              FEATURED ESSAY • {featuredStory.readTime}
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-[#C89088] uppercase tracking-[0.2em] block">
                {featuredStory.category}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#24201F] leading-tight">
                {featuredStory.title}
              </h3>
            </div>

            <p className="font-editorial text-xl italic text-[#4A4341]">
              {featuredStory.quote}
            </p>

            <p className="text-sm sm:text-base text-[#8C827E] font-light leading-relaxed">
              {featuredStory.excerpt}
            </p>

            <div>
              <button
                id={`btn-read-featured-${featuredStory.id}`}
                type="button"
                onClick={() => onReadStory(featuredStory)}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#24201F] bg-white hover:bg-[#24201F] hover:text-white px-6 py-3 rounded-full border border-[#24201F]/20 transition-all duration-300 shadow-xs cursor-pointer group"
              >
                <span>READ THE STORY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* 4 Supporting Stories Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {gridStories.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#FFFDF9] rounded-2xl border border-[#E8CFC9]/70 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#C89088] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF6F0]">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-3 left-3 bg-[#24201F]/70 text-white text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-xs font-medium">
                    {story.readTime}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <span className="text-[10px] font-semibold text-[#C89088] uppercase tracking-[0.2em] block">
                    {story.category}
                  </span>
                  <h4 className="font-editorial text-2xl font-normal text-[#24201F] leading-tight">
                    {story.title}
                  </h4>
                  <p className="text-xs text-[#8C827E] font-light leading-relaxed line-clamp-3">
                    {story.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  id={`btn-read-grid-${story.id}`}
                  type="button"
                  onClick={() => onReadStory(story)}
                  className="w-full py-2.5 text-xs font-semibold tracking-wider text-[#24201F] bg-[#F7EDE9] hover:bg-[#C89088] hover:text-white rounded-full transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>READ THE STORY</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
