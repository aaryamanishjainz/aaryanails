import React, { useState } from 'react';
import { Instagram, Heart, ArrowUp, Send, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Press-Ons', href: '#press-ons' },
    { name: 'Find Your Style', href: '#moods' },
    { name: 'Nail Care', href: '#nail-care' },
    { name: 'Nail Stories', href: '#stories' }
  ];

  return (
    <footer id="main-footer" className="bg-[#FFFDF9] border-t border-[#E8CFC9] text-[#24201F] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tier: Brand, Editorial Links, Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#E8CFC9]/70">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1">
              <span className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#24201F]">
                Nailsbylove<span className="text-[#C89088] font-mono">_</span>
              </span>
              <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#8C827E]">
                NAILS • LOVE • YOU
              </p>
            </div>

            <p className="text-sm text-[#4A4341] font-light max-w-sm leading-relaxed">
              A romantic nail brand meets personal style magazine. Where nails are explored as an intimate extension of mood, femininity, and self-love.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com/nailsbylove_e"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @nailsbylove_e"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F7EDE9] text-xs text-[#24201F] hover:bg-[#C89088] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@nailsbylove_e</span>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="px-3 py-1.5 rounded-full bg-[#F7EDE9] text-xs text-[#24201F] hover:bg-[#C89088] hover:text-white transition-colors"
              >
                Pinterest
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="px-3 py-1.5 rounded-full bg-[#F7EDE9] text-xs text-[#24201F] hover:bg-[#C89088] hover:text-white transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C827E] block">
              DIRECTORY
            </span>
            <ul className="space-y-2 text-xs font-medium tracking-wider">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const target = document.querySelector(link.href);
                      if (target) target.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-[#4A4341] hover:text-[#C89088] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Love Note Column */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C827E] block">
              THE LOVE LETTER
            </span>
            <p className="text-xs text-[#4A4341] font-light leading-relaxed">
              Receive gentle seasonal style edits, mood drops, and simple nail care wisdom directly in your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex items-center rounded-full bg-[#F7EDE9] border border-[#E8CFC9] p-1 focus-within:border-[#C89088]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="bg-transparent text-xs text-[#24201F] placeholder:text-[#8C827E] px-4 py-2 w-full focus:outline-none font-light"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#24201F] hover:bg-[#C89088] text-white text-xs font-semibold rounded-full transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                  <span>{subscribed ? 'Joined!' : 'Join'}</span>
                </button>
              </div>
              {subscribed && (
                <span className="text-[11px] text-[#C89088] font-script-accent text-base block pl-2">
                  Welcome to our love circle ♡
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Tier: Copyright, Affirmation, Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C827E]">
          <div>
            <span>© {new Date().getFullYear()} Nailsbylove_. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-editorial text-base text-[#24201F] italic">
              Made for every version of you.
            </span>
            <Heart className="w-3 h-3 text-[#C89088] fill-[#C89088]" />
          </div>

          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4341] hover:text-[#C89088] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
