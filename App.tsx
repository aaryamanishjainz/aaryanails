import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MayCalendarSection } from './components/MayCalendarSection';
import { BrandIntro } from './components/BrandIntro';
import { MoodSection } from './components/MoodSection';
import { PressOnsSection } from './components/PressOnsSection';
import { ShapeGuideModal } from './components/ShapeGuideModal';
import { ShadeSection } from './components/ShadeSection';
import { NailCareSection } from './components/NailCareSection';
import { NailStoriesSection } from './components/NailStoriesSection';
import { ArticleModal } from './components/ArticleModal';
import { BrandPhilosophy } from './components/BrandPhilosophy';
import { CampaignBanner } from './components/CampaignBanner';
import { AboutSection } from './components/AboutSection';
import { CommunitySection } from './components/CommunitySection';
import { InstagramGridPage } from './components/InstagramGridPage';
import { VirtualTryOnHaul } from './components/VirtualTryOnHaul';
import { Footer } from './components/Footer';
import { MoodboardDrawer } from './components/MoodboardDrawer';
import { SearchModal } from './components/SearchModal';
import { StyleDetailModal } from './components/StyleDetailModal';
import { Sparkles, Hand, ArrowRight } from 'lucide-react';

import { NailMood, PressOnLook, NailStory } from './types';
import { NAIL_MOODS, PRESS_ON_LOOKS } from './data/nailData';

export default function App() {
  // Navigation View State
  const [currentView, setCurrentView] = useState<'atelier' | 'instagram-grid' | 'virtual-try-on'>('atelier');

  // Saved IDs for Moodboard
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nailsbylove_moodboard');
      return saved ? JSON.parse(saved) : ['the-romantic', 'look-1', 'look-2', 'grid-1'];
    } catch {
      return ['the-romantic', 'look-1', 'look-2', 'grid-1'];
    }
  });

  // Modal States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMoodboardOpen, setIsMoodboardOpen] = useState(false);
  const [isShapeGuideOpen, setIsShapeGuideOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState<NailStory | null>(null);
  const [selectedStyleItem, setSelectedStyleItem] = useState<NailMood | PressOnLook | null>(null);

  // Sync saved IDs to local storage
  useEffect(() => {
    try {
      localStorage.setItem('nailsbylove_moodboard', JSON.stringify(savedIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedIds]);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRemoveFromMoodboard = (id: string) => {
    setSavedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleClearMoodboard = () => {
    setSavedIds([]);
  };

  const scrollToSection = (id: string) => {
    if (currentView !== 'atelier') {
      setCurrentView('atelier');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#24201F] selection:bg-[#E8CFC9] selection:text-[#24201F]">
      {/* 1. Navigation */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenMoodboard={() => setIsMoodboardOpen(true)}
        onOpenInstagramGrid={() => {
          setCurrentView(prev => prev === 'instagram-grid' ? 'atelier' : 'instagram-grid');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenVirtualTryOn={() => {
          setCurrentView('virtual-try-on');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentView={currentView}
        savedCount={savedIds.length}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {currentView === 'virtual-try-on' ? (
          /* ================= VIRTUAL HAND TRY-ON HAUL STUDIO ================= */
          <VirtualTryOnHaul
            onBackToHome={() => {
              setCurrentView('atelier');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenInstagramGrid={() => {
              setCurrentView('instagram-grid');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenMoodboard={() => setIsMoodboardOpen(true)}
            onSaveToMoodboard={handleToggleSave}
            savedIds={savedIds}
          />
        ) : currentView === 'instagram-grid' ? (
          /* ================= FULLSCREEN ZOOMABLE INSTAGRAM GRID PAGE ================= */
          <InstagramGridPage
            onBackToHome={() => {
              setCurrentView('atelier');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSaveToMoodboard={handleToggleSave}
            savedIds={savedIds}
          />
        ) : (
          /* ================= MAIN ATELIER STOREFRONT & EDITORIAL ================= */
          <>
            {/* 2. Hero Showcase */}
            <HeroSection
              onDiscoverClick={() => {
                setCurrentView('virtual-try-on');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onExplorePressOnsClick={() => scrollToSection('press-ons')}
            />

            {/* 3. Seasonal Editorial Calendar: May Designs */}
            <MayCalendarSection
              onDiscoverClick={() => scrollToSection('moods')}
              onExplorePressOnsClick={() => scrollToSection('press-ons')}
            />

            {/* Feature Callout: Virtual Try-On Studio Banner */}
            <section className="py-8 bg-linear-to-r from-[#431B24] via-[#5C2532] to-[#431B24] text-white border-y border-[#E8CFC9]/30 relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-4 text-center md:text-left">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-[#E87588]" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 text-[10px] tracking-widest uppercase font-bold text-[#E87588] mb-0.5">
                      <span>LIVE ATELIER INTERACTIVE FEATURE</span>
                    </div>
                    <h3 className="font-editorial text-2xl text-white">
                      Virtual Hand Try-On & Haul Customizer
                    </h3>
                    <p className="text-xs text-[#F9E8EC]/80 font-light mt-0.5">
                      Match shapes (Almond, Coffin, Stiletto, Square), lengths, custom skin tones & 9D velvet reflections in real-time.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentView('virtual-try-on');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-full bg-[#E87588] hover:bg-[#F28C9D] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <span>Launch Virtual Try-On</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* 4. Brand Introduction with Live Phone & Astonished Reader Collage */}
            <BrandIntro
              onStoryClick={() => scrollToSection('about')}
              onOpenInstagramGrid={() => {
                setCurrentView('instagram-grid');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 4. Find Your Nail Mood */}
            <MoodSection
              onSelectMood={(mood) => setSelectedStyleItem(mood)}
              onToggleSaveMood={handleToggleSave}
              savedMoodIds={savedIds}
            />

            {/* 5. Press-Ons, Your Way */}
            <PressOnsSection
              onOpenShapeGuide={() => setIsShapeGuideOpen(true)}
              onSelectLook={(look) => setSelectedStyleItem(look)}
              onToggleSaveLook={handleToggleSave}
              savedLookIds={savedIds}
              onOpenInstagramGrid={() => {
                setCurrentView('instagram-grid');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 6. Find Your Shade */}
            <ShadeSection onExploreMood={() => scrollToSection('moods')} />

            {/* 7. Nail Care, Made Simple */}
            <NailCareSection />

            {/* 8. Nail Stories */}
            <NailStoriesSection onReadStory={(story) => setSelectedStory(story)} />

            {/* 9. Brand Philosophy */}
            <BrandPhilosophy />

            {/* 10. Full-Width Campaign Visual Moment */}
            <CampaignBanner />

            {/* 11. About / Brand Story */}
            <AboutSection />

            {/* 12. Social / Community & Live Phone Showcase */}
            <CommunitySection
              onOpenInstagramGrid={() => {
                setCurrentView('instagram-grid');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </>
        )}
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Modals and Drawers */}
      <StyleDetailModal
        item={selectedStyleItem}
        onClose={() => setSelectedStyleItem(null)}
        onToggleSave={handleToggleSave}
        isSaved={selectedStyleItem ? savedIds.includes(selectedStyleItem.id) : false}
      />

      <ShapeGuideModal
        isOpen={isShapeGuideOpen}
        onClose={() => setIsShapeGuideOpen(false)}
      />

      <ArticleModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />

      <MoodboardDrawer
        isOpen={isMoodboardOpen}
        onClose={() => setIsMoodboardOpen(false)}
        savedIds={savedIds}
        onRemoveItem={handleRemoveFromMoodboard}
        onClearAll={handleClearMoodboard}
        onSelectItem={(item) => setSelectedStyleItem(item)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectMood={(mood) => setSelectedStyleItem(mood)}
        onSelectLook={(look) => setSelectedStyleItem(look)}
        onReadStory={(story) => setSelectedStory(story)}
      />
    </div>
  );
}

