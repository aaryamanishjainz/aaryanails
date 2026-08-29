import React, { useState, useEffect } from 'react';
import { Heart, Search, Menu, X, Instagram, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenMoodboard: () => void;
  onOpenInstagramGrid?: () => void;
  onOpenVirtualTryOn?: () => void;
  currentView?: 'atelier' | 'instagram-grid' | 'virtual-try-on';
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenMoodboard,
  onOpenInstagramGrid,
  onOpenVirtualTryOn,
  currentView = 'atelier',
  savedCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#E8CFC9]/60 shadow-[0_4px_20px_rgba(36,32,31,0.03)] py-3.5'
            : 'bg-[#FFFDF9]/70 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand Logo & Tagline */}
            <a
              id="brand-logo-link"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="group flex flex-col items-start"
            >
              <div className="flex items-baseline gap-1">
                <span className="font-editorial-italic italic text-2xl sm:text-3xl font-bold tracking-tight text-[#24201F] group-hover:text-[#E87588] transition-colors">
                  Nails by Love_e
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[#8C827E] font-semibold -mt-0.5">
                BESPOKE NAIL ATELIER
              </span>
            </a>

            {/* Center: Desktop Navigation Links */}
            <nav id="desktop-nav-menu" className="hidden lg:flex items-center space-x-7">
              {[
                { name: 'HOME', href: '#home', isAction: false },
                { name: 'COLLECTIONS', href: '#press-ons', isAction: false },
                { name: 'NAIL STORIES', href: '#stories', isAction: false },
                { name: 'ABOUT', href: '#about', isAction: false }
              ].map((link) => (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-[11px] font-semibold tracking-[0.2em] transition-colors relative py-1 text-[#4A4341] hover:text-[#24201F]"
                >
                  {link.name}
                </a>
              ))}

              {/* Direct Virtual Try-On Pill in Nav */}
              <button
                type="button"
                onClick={onOpenVirtualTryOn}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all shadow-2xs cursor-pointer ${
                  currentView === 'virtual-try-on'
                    ? 'bg-[#431B24] text-white'
                    : 'bg-[#FDEEF3] text-[#E87588] border border-[#FAD2E1] hover:bg-[#FCD8E6]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>VIRTUAL TRY-ON HAUL</span>
              </button>
            </nav>

            {/* Right: Actions (Search, Moodboard, Instagram, Mobile Toggle) */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button
                id="btn-nav-search"
                type="button"
                onClick={onOpenSearch}
                aria-label="Search styles and shades"
                className="p-2 text-[#24201F] hover:text-[#E87588] hover:bg-[#F7EDE9] rounded-full transition-colors cursor-pointer"
                title="Search styles, shapes & shades"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              </button>

              <button
                id="btn-nav-instagram"
                type="button"
                onClick={onOpenInstagramGrid}
                aria-label="Instagram Atelier"
                className="p-2 text-[#24201F] hover:text-[#E87588] hover:bg-[#F7EDE9] rounded-full transition-colors cursor-pointer"
                title="View Instagram Atelier"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              </button>

              <button
                id="btn-nav-moodboard"
                type="button"
                onClick={onOpenMoodboard}
                aria-label="Open your moodboard"
                className="relative p-2 text-[#24201F] hover:text-[#E87588] hover:bg-[#F7EDE9] rounded-full transition-colors flex items-center cursor-pointer"
                title="My Love Moodboard"
              >
                <Heart className={`w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75] ${savedCount > 0 ? 'fill-[#E87588] text-[#E87588]' : ''}`} />
                {savedCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#E87588] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs"
                  >
                    {savedCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                id="btn-mobile-menu-toggle"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 text-[#24201F] hover:bg-[#F7EDE9] rounded-md transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-[#24201F]/40 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              id="mobile-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#FFFDF9] border-l border-[#E8CFC9] p-6 pt-20 flex flex-col justify-between shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="mb-6 pb-4 border-b border-[#E8CFC9]/60">
                  <span className="font-editorial-italic italic text-2xl font-bold text-[#24201F]">
                    Nails by Love_e
                  </span>
                  <p className="text-[10px] tracking-[0.2em] text-[#8C827E] uppercase mt-0.5">
                    BESPOKE NAIL ATELIER
                  </p>
                </div>

                {/* Mobile Virtual Try-On Featured Button */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenVirtualTryOn) onOpenVirtualTryOn();
                  }}
                  className="w-full mb-4 py-3 px-4 rounded-2xl bg-[#431B24] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#E87588]" />
                  <span>VIRTUAL TRY-ON HAUL</span>
                </button>

                <div className="flex flex-col space-y-3">
                  {[
                    { name: 'HOME', href: '#home', isSpecial: false },
                    { name: 'COLLECTIONS', href: '#press-ons', isSpecial: false },
                    { name: 'INSTAGRAM GRID (24)', href: '#instagram-grid', isSpecial: true, isGrid: true },
                    { name: 'NAIL STORIES', href: '#stories', isSpecial: false },
                    { name: 'ABOUT THE ATELIER', href: '#about', isSpecial: false }
                  ].map((link) => (
                    <a
                      key={link.name}
                      id={`mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        if (link.isGrid && onOpenInstagramGrid) {
                          onOpenInstagramGrid();
                        } else {
                          handleLinkClick(link.href);
                        }
                      }}
                      className={`text-sm font-medium tracking-wider py-2 border-b border-[#F7EDE9] flex items-center justify-between ${
                        link.isSpecial ? 'text-[#E87588] font-bold' : 'text-[#24201F] hover:text-[#E87588]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <span className="text-xs text-[#E87588]">✦</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[#E8CFC9]/60">
                <button
                  id="mobile-btn-moodboard"
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenMoodboard();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#F7EDE9] hover:bg-[#E8CFC9] text-[#24201F] text-xs font-semibold tracking-wider uppercase rounded-full transition-colors cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 text-[#E87588] fill-[#E87588]" />
                  <span>My Moodboard ({savedCount})</span>
                </button>

                <div className="text-center">
                  <p className="text-[11px] text-[#8C827E]">Handcrafted Luxury Press-On Nails</p>
                  <span className="text-xs text-[#E87588] font-editorial-italic italic block mt-1">where every set eats 💗</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

