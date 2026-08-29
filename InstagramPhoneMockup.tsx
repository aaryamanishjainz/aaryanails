import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  Bookmark, 
  MoreHorizontal, 
  ChevronLeft,
  ChevronDown, 
  Bell,
  UserPlus,
  UserCheck,
  Grid3X3, 
  Repeat2,
  Contact2,
  Layers,
  Sparkles,
  X,
  ArrowRight,
  Mic
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Exact generated images matching the phone screenshot
import logoAvatar from '../assets/images/nailsbylove_logo_avatar_1787738285840.jpg';
import silverStarNails from '../assets/images/insta_silver_star_nails_1787738304803.jpg';
import blueStarCollage from '../assets/images/insta_blue_star_collage_1787738320381.jpg';
import pinkStripesTable from '../assets/images/insta_pink_stripes_table_1787738339847.jpg';
import maroonFloralCuff from '../assets/images/insta_maroon_floral_cuff_1787738366552.jpg';
import nailsbyloveCard from '../assets/images/insta_nailsbylove_card_1787738382197.jpg';

export interface PhoneGridPost {
  id: string;
  image: string;
  title: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
  tags: string[];
  isMultiple?: boolean;
}

const NAILSBYLOVE_POSTS: PhoneGridPost[] = [
  {
    id: 'p1',
    image: silverStarNails,
    title: 'Silver Chrome Starbursts & Disco Mosaic',
    caption: 'mirror glaze chrome stars that reflect every angle ✨ disco dream set for the weekend. crafted on short natural square shape.',
    likes: 142,
    comments: 18,
    date: '2 DAYS AGO',
    tags: ['SilverChrome', 'StarNails', 'MirrorGlaze', 'NailsByLoveE'],
    isMultiple: true
  },
  {
    id: 'p2',
    image: blueStarCollage,
    title: 'Blue French & Celestial Star Collage',
    caption: 'pinstripe moodboard moments 💙 navy French tips with micro airbrush stars and glitter accents. customized press-on set.',
    likes: 189,
    comments: 24,
    date: '4 DAYS AGO',
    tags: ['BlueFrench', 'CelestialStars', 'PinstripeAesthetic'],
    isMultiple: true
  },
  {
    id: 'p3',
    image: pinkStripesTable,
    title: 'Blush French & Bow Wax Seal',
    caption: 'the romantic pink striped editorial set 🎀 featuring delicate blush smile lines, wax seal accents and xoxo details.',
    likes: 215,
    comments: 31,
    date: '1 WEEK AGO',
    tags: ['PinkFrench', 'WaxSeal', 'CoquetteNails', 'Atelier'],
    isMultiple: true
  },
  {
    id: 'p4',
    image: maroonFloralCuff,
    title: 'Maroon Cuff Floral French & Citrus',
    caption: 'summer floral micro French with retro polka dots and warm citrus vibes 🍊🌸 where every set eats!',
    likes: 198,
    comments: 22,
    date: '2 WEEKS AGO',
    tags: ['FloralNails', 'PolkaDotFrench', 'HandPaintedArt'],
    isMultiple: true
  },
  {
    id: 'p5',
    image: nailsbyloveCard,
    title: 'Official NailsByLove_e Atelier Branding',
    caption: 'NAILS • LOVE • YOU 💗 welcoming you to the new atelier space. handcrafted luxury press-ons made to measure.',
    likes: 310,
    comments: 45,
    date: '3 WEEKS AGO',
    tags: ['NailsByLoveE', 'LuxuryPressOns', 'NailAtelier'],
    isMultiple: false
  }
];

interface InstagramPhoneMockupProps {
  className?: string;
  onOpenFullGrid?: () => void;
}

export const InstagramPhoneMockup: React.FC<InstagramPhoneMockupProps> = ({
  className = '',
  onOpenFullGrid
}) => {
  const [isFollowing, setIsFollowing] = useState(true);
  const [activeTab, setActiveTab] = useState<'grid' | 'reposts' | 'tagged'>('grid');
  const [selectedPost, setSelectedPost] = useState<PhoneGridPost | null>(null);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      
      {/* Soft Pink Glow Backdrop */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-[#F8D7DA]/60 via-[#FCE4EC]/40 to-[#E8CFC9]/50 rounded-[50px] blur-xl -z-10" />

      {/* ===================== SMARTPHONE CHASSIS ===================== */}
      <div className="relative w-full max-w-[340px] sm:max-w-[370px] bg-[#FCE4EC] p-[10px] rounded-[50px] shadow-[0_25px_60px_rgba(200,144,136,0.25),0_10px_20px_rgba(36,32,31,0.08)] border-4 border-[#F8BBD0]/80">
        
        {/* Phone Physical Buttons */}
        <div className="absolute -left-[7px] top-24 w-[3px] h-9 bg-[#F48FB1] rounded-l-md" />
        <div className="absolute -left-[7px] top-36 w-[3px] h-12 bg-[#F48FB1] rounded-l-md" />
        <div className="absolute -right-[7px] top-28 w-[3px] h-16 bg-[#F48FB1] rounded-r-md" />

        {/* Screen Bezel & Container */}
        <div className="relative bg-white rounded-[40px] overflow-hidden border-[3px] border-[#1C1A1A] text-[#111111] text-xs select-none shadow-inner">
          
          {/* ================= 1. DYNAMIC ISLAND & STATUS BAR (MATCHING SCREENSHOT) ================= */}
          <div className="bg-white pt-2.5 px-6 pb-1.5 flex items-center justify-between">
            {/* Time: 2:01 */}
            <span className="font-semibold text-xs sm:text-[13px] text-black tracking-tight">2:01</span>
            
            {/* Dynamic Island Pill with Orange Mic & Camera Indicator */}
            <div className="w-[110px] h-[22px] bg-black rounded-full flex items-center justify-between px-2.5 shadow-xs">
              <div className="flex items-center gap-1 text-[#FF9500]">
                <Mic className="w-3 h-3 text-[#FF9500] fill-[#FF9500]" />
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A] border border-gray-800" />
            </div>

            {/* Battery & Status Icons: Orange Dot + Cellular + 114 */}
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-[#FF9500]" />
              {/* Signal Bars */}
              <div className="flex items-end gap-[1.5px] h-2.5">
                <span className="w-[2px] h-1 bg-black rounded-3xs" />
                <span className="w-[2px] h-1.5 bg-black rounded-3xs" />
                <span className="w-[2px] h-2 bg-black rounded-3xs" />
                <span className="w-[2px] h-2.5 bg-black rounded-3xs" />
              </div>
              {/* Battery Pill with 114 */}
              <div className="flex items-center justify-center px-1 py-[0.5px] bg-gray-200/90 rounded-full text-[9px] font-bold text-black border border-gray-400">
                <span>114</span>
              </div>
            </div>
          </div>

          {/* ================= 2. INSTAGRAM TOP NAVIGATION BAR ================= */}
          <div className="px-4 py-2.5 flex items-center justify-between bg-white border-b border-gray-100">
            <button
              type="button"
              className="p-1 -ml-1 text-black hover:text-gray-600 transition-colors"
              aria-label="Back"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
            </button>

            <h1 className="font-bold text-base tracking-tight text-black flex-1 ml-2">
              nailsbylove_e
            </h1>

            <div className="flex items-center gap-4 text-black">
              <button type="button" aria-label="Notifications" className="hover:text-gray-600">
                <Bell className="w-5 h-5 stroke-[2]" />
              </button>
              <button type="button" aria-label="More options" className="hover:text-gray-600">
                <MoreHorizontal className="w-5 h-5 stroke-[2]" />
              </button>
            </div>
          </div>

          {/* ================= 3. SCROLLABLE PROFILE CONTENT ================= */}
          <div className="max-h-[480px] overflow-y-auto scrollbar-none pb-4 bg-white">
            
            {/* Profile Avatar & Numerical Stats */}
            <div className="px-4 pt-3 pb-2 flex items-center gap-4">
              
              {/* Circular Logo Avatar: "nl nailsbylove_e NAILS • LOVE • YOU" */}
              <div className="relative shrink-0">
                <div className="w-[72px] h-[72px] rounded-full p-[2px] bg-gradient-to-tr from-pink-200 via-rose-100 to-pink-300 border border-gray-200 shadow-xs overflow-hidden">
                  <img
                    src={logoAvatar}
                    alt="nailsbylove_e avatar"
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Stats Counters: 5 posts | 89 followers | 35 following */}
              <div className="flex-1 flex justify-around text-center ml-2">
                <div>
                  <span className="block font-bold text-base text-black leading-tight">5</span>
                  <span className="text-xs text-black">posts</span>
                </div>
                <div>
                  <span className="block font-bold text-base text-black leading-tight">89</span>
                  <span className="text-xs text-black">followers</span>
                </div>
                <div>
                  <span className="block font-bold text-base text-black leading-tight">35</span>
                  <span className="text-xs text-black">following</span>
                </div>
              </div>

            </div>

            {/* Category & Bio Description */}
            <div className="px-4 pt-1 space-y-0.5 text-left">
              {/* Category */}
              <p className="text-gray-500 text-xs font-normal">Artist</p>
              {/* Bio */}
              <p className="text-xs text-black font-normal">
                <span className="font-semibold text-black">NailsByLoveE where every set eats</span>
                <span className="inline-block ml-0.5">💗</span>
              </p>
            </div>

            {/* Social Proof: "Followed by _imafuckkk_, secretlifeofyutii and 9 others" */}
            <div className="px-4 pt-2.5 flex items-center gap-2">
              {/* 3 Overlapping Circular Avatars */}
              <div className="flex -space-x-2 shrink-0">
                <div className="w-5 h-5 rounded-full overflow-hidden border border-white shadow-2xs">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
                    alt="follower 1"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-5 h-5 rounded-full overflow-hidden border border-white shadow-2xs">
                  <img
                    src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop"
                    alt="follower 2"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-5 h-5 rounded-full overflow-hidden border border-white shadow-2xs">
                  <img
                    src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=150&auto=format&fit=crop"
                    alt="follower 3"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Text Description */}
              <p className="text-[11px] leading-tight text-black font-normal">
                Followed by <span className="font-semibold text-black">_imafuckkk_</span>,{' '}
                <span className="font-semibold text-black">secretlifeofyutii</span> and{' '}
                <span className="font-semibold text-black">9 others</span>
              </p>
            </div>

            {/* Action Buttons: [ Following ⌵ ] [ Message ] [ +👤 ] */}
            <div className="px-4 pt-3 flex items-center gap-1.5">
              
              {/* Following Button */}
              <button
                type="button"
                onClick={() => setIsFollowing(!isFollowing)}
                className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#EFEFEF] hover:bg-gray-200 text-black transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
                <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              {/* Message Button */}
              <button
                type="button"
                className="flex-1 py-1.5 px-4 rounded-lg text-xs font-semibold bg-[#EFEFEF] hover:bg-gray-200 text-black text-center transition-colors cursor-pointer"
              >
                Message
              </button>

              {/* User Plus Button */}
              <button
                type="button"
                aria-label="Discover people"
                className="p-1.5 px-2.5 rounded-lg bg-[#EFEFEF] hover:bg-gray-200 text-black transition-colors flex items-center justify-center cursor-pointer"
              >
                <UserPlus className="w-4 h-4 stroke-[2]" />
              </button>

            </div>

            {/* ================= 4. THREE FEED TABS (Grid, Repost, Tagged) ================= */}
            <div className="flex items-center border-t border-gray-200 mt-4">
              
              {/* Tab 1: Grid (Active) */}
              <button
                type="button"
                onClick={() => setActiveTab('grid')}
                className={`flex-1 py-2.5 flex justify-center items-center transition-colors relative cursor-pointer ${
                  activeTab === 'grid' ? 'text-black border-b-1.5 border-black' : 'text-gray-400'
                }`}
              >
                <Grid3X3 className="w-5 h-5 stroke-[2]" />
              </button>

              {/* Tab 2: Repost Arrows */}
              <button
                type="button"
                onClick={() => setActiveTab('reposts')}
                className={`flex-1 py-2.5 flex justify-center items-center transition-colors cursor-pointer ${
                  activeTab === 'reposts' ? 'text-black border-b-1.5 border-black' : 'text-gray-400'
                }`}
              >
                <Repeat2 className="w-5 h-5 stroke-[2]" />
              </button>

              {/* Tab 3: Tagged Photos */}
              <button
                type="button"
                onClick={() => setActiveTab('tagged')}
                className={`flex-1 py-2.5 flex justify-center items-center transition-colors cursor-pointer ${
                  activeTab === 'tagged' ? 'text-black border-b-1.5 border-black' : 'text-gray-400'
                }`}
              >
                <Contact2 className="w-5 h-5 stroke-[2]" />
              </button>

            </div>

            {/* ================= 5. EXACT 5-POST GRID (MATCHING SCREENSHOT) ================= */}
            <div className="grid grid-cols-3 gap-0.5 bg-white">
              {NAILSBYLOVE_POSTS.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="relative aspect-square cursor-pointer group overflow-hidden bg-gray-50"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />

                  {/* Carousel Multiple Photos Badge Icon in Top Right */}
                  {post.isMultiple && (
                    <div className="absolute top-1.5 right-1.5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
                      <div className="w-4 h-4 rounded-xs border-2 border-white bg-transparent flex items-center justify-center">
                        <div className="w-2.5 h-2.5 border-t border-l border-white" />
                      </div>
                    </div>
                  )}

                  {/* Hover Overlay with Likes */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-1 text-xs font-bold">
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    <span>{post.likes}</span>
                  </div>
                </div>
              ))}

              {/* 6th Slot: Clean subtle placeholder slot in the 2x3 grid */}
              <div className="aspect-square bg-white" />
            </div>

            {/* Quick Explore Button */}
            {onOpenFullGrid && (
              <div className="p-3 bg-[#FFFDF9] text-center border-t border-gray-100 mt-2">
                <button
                  type="button"
                  onClick={onOpenFullGrid}
                  className="w-full py-2 px-3 rounded-xl bg-[#24201F] hover:bg-[#E87588] text-white font-semibold text-[11px] tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FAD2E1]" />
                  <span>EXPLORE ALL ARCHIVES</span>
                </button>
              </div>
            )}

          </div>

          {/* Bottom Bar */}
          <div className="px-6 py-2 bg-white border-t border-gray-100 flex items-center justify-between text-gray-800">
            <div className="w-4 h-4 border-2 border-black rounded-xs" />
            <div className="w-4 h-4 rounded-full border-2 border-gray-400" />
            <div className="w-4 h-4 rounded-full bg-[#E87588]/40" />
          </div>

        </div>

      </div>

      {/* ===================== POST DETAIL LIGHTBOX MODAL ===================== */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative w-full max-w-sm sm:max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200 text-[#111111]"
            >
              {/* Modal Top Bar */}
              <div className="p-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                    <img
                      src={logoAvatar}
                      alt="nailsbylove_e"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <span className="font-bold text-xs block text-black">nailsbylove_e</span>
                    <span className="text-[10px] text-gray-500">Artist • Custom Press-Ons</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="p-1 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Image Showcase */}
              <div className="relative aspect-square bg-black">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption & Actions */}
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-red-500 fill-red-500 cursor-pointer" />
                    <MessageCircle className="w-5 h-5 text-gray-700 cursor-pointer" />
                    <Send className="w-5 h-5 text-gray-700 cursor-pointer" />
                  </div>
                  <Bookmark className="w-5 h-5 text-gray-700 cursor-pointer" />
                </div>

                <p className="text-xs font-bold text-black">{selectedPost.likes} likes</p>
                
                <p className="text-xs text-gray-900 leading-relaxed">
                  <span className="font-bold mr-1.5">nailsbylove_e</span>
                  {selectedPost.caption}
                </p>

                {/* Hashtags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {selectedPost.tags.map((t) => (
                    <span key={t} className="text-[11px] text-[#00376B] font-medium">
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="pt-2 text-[10px] text-gray-400">
                  <span>{selectedPost.date}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

