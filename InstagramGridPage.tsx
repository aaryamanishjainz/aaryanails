import React, { useState, useMemo } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Bookmark, 
  Send, 
  Instagram, 
  ZoomIn, 
  ZoomOut, 
  Grid3X3, 
  LayoutGrid, 
  Columns, 
  Maximize2, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink, 
  ArrowLeft, 
  SlidersHorizontal, 
  Plus, 
  Share2, 
  X, 
  Eye, 
  Play, 
  Layers, 
  Check,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  INSTAGRAM_FULL_GRID_POSTS, 
  NAILS_BY_LOVE_E_POSTS,
  MI_NAIL_STUDIO_POSTS, 
  MORI_LAPKI_POSTS, 
  InstagramGridPost 
} from '../data/instagramGridData';
import logoAvatar from '../assets/images/nailsbylove_logo_avatar_1787738285840.jpg';

interface InstagramGridPageProps {
  onBackToHome: () => void;
  onSaveToMoodboard?: (id: string) => void;
  savedIds?: string[];
}

export const InstagramGridPage: React.FC<InstagramGridPageProps> = ({
  onBackToHome,
  onSaveToMoodboard,
  savedIds = []
}) => {
  // Feed Account Tab: 'nailsbylove_e' | '_mi_nail_studio' | 'mori____lapki' | 'all'
  const [activeAccount, setActiveAccount] = useState<'nailsbylove_e' | '_mi_nail_studio' | 'mori____lapki' | 'all'>('nailsbylove_e');

  // Zoom Layout View State: 4 cols, 3 cols (Exact IG screenshot view), 2 cols, 1 col
  const [zoomLevel, setZoomLevel] = useState<4 | 3 | 2 | 1>(3);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPost, setSelectedPost] = useState<InstagramGridPost | null>(null);
  const [isFollowing, setIsFollowing] = useState(true);
  const [postStateList, setPostStateList] = useState(INSTAGRAM_FULL_GRID_POSTS);
  const [copiedLink, setCopiedLink] = useState(false);

  // Filter posts by account and category
  const filteredPosts = useMemo(() => {
    let list = postStateList;
    if (activeAccount !== 'all') {
      list = list.filter(p => p.account === activeAccount);
    }
    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === activeCategory);
    }
    return list;
  }, [activeAccount, activeCategory, postStateList]);

  // Handle Like
  const toggleLike = (postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setPostStateList(prev => prev.map(p => {
      if (p.id === postId) {
        const nextLiked = !p.isLiked;
        return {
          ...p,
          isLiked: nextLiked,
          likes: nextLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));

    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost(prev => prev ? {
        ...prev,
        isLiked: !prev.isLiked,
        likes: !prev.isLiked ? prev.likes + 1 : prev.likes - 1
      } : null);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const categories = [
    { id: 'all', label: `All In Feed (${filteredPosts.length})` },
    { id: 'minimal', label: 'Minimal Swirls & Waves' },
    { id: 'speckled', label: 'Speckled & Terrazzo' },
    { id: 'foil', label: 'Gold Leaf & Foil' },
    { id: 'color', label: 'Color Pops & Ribbons' },
    { id: 'glazed', label: 'Glazed & Aura Ombre' },
    { id: 'atelier', label: 'Atelier Studio Shots' }
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#24201F] selection:bg-[#E8CFC9] selection:text-[#24201F] pt-24 pb-20">
      
      {/* ================= TOP HEADER & CONTROLS ================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        
        {/* Back Navigation & Breadcrumb */}
        <div className="flex items-center justify-between py-4 border-b border-[#E8CFC9]/60 mb-8">
          <button
            id="btn-back-home"
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#24201F] hover:text-[#C86D62] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ATELIER</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#8C827E]">
            <span className="font-mono text-[#E1306C] font-semibold">
              {activeAccount === 'nailsbylove_e' ? '@nailsbylove_e' : activeAccount === '_mi_nail_studio' ? '@_mi_nail_studio' : activeAccount === 'mori____lapki' ? '@mori____lapki' : 'Atelier Archive'}
            </span>
            <span>•</span>
            <span className="hidden sm:inline">EXACT SCREENSHOT FEEDS</span>
          </div>
        </div>

        {/* ================= FEED SELECTOR TABS ================= */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveAccount('nailsbylove_e')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-xs ${
              activeAccount === 'nailsbylove_e'
                ? 'bg-[#E1306C] text-white shadow-md'
                : 'bg-white text-[#24201F] border border-[#E8CFC9] hover:border-[#E1306C]'
            }`}
          >
            <span>💗 @nailsbylove_e (Primary Feed)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAccount('_mi_nail_studio')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-xs ${
              activeAccount === '_mi_nail_studio'
                ? 'bg-[#0095F6] text-white shadow-md'
                : 'bg-white text-[#24201F] border border-[#E8CFC9] hover:border-[#0095F6]'
            }`}
          >
            <span>📸 Studio Archive (15 Sets)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAccount('mori____lapki')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-xs ${
              activeAccount === 'mori____lapki'
                ? 'bg-[#24201F] text-white shadow-md'
                : 'bg-white text-[#24201F] border border-[#E8CFC9] hover:border-[#24201F]'
            }`}
          >
            <span>🌿 Lookbook Archive (15 Sets)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveAccount('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-xs ${
              activeAccount === 'all'
                ? 'bg-[#C86D62] text-white shadow-md'
                : 'bg-white text-[#24201F] border border-[#E8CFC9] hover:border-[#C86D62]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Combined Archive (35 Sets)</span>
          </button>
        </div>

        {/* ================= INSTAGRAM PROFILE HEADER BANNER ================= */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8CFC9] shadow-sm mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
            
            {/* Story Ring Avatar */}
            <div className="relative p-1 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shrink-0">
              <div className="p-1 bg-white rounded-full">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[#E8CFC9]">
                  <img
                    src={activeAccount === 'nailsbylove_e' ? logoAvatar : filteredPosts[0]?.image || logoAvatar}
                    alt="Instagram Profile Avatar"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Profile Bio & Controls */}
            <div className="flex-1 text-center md:text-left space-y-4">
              
              {/* Account Handle & Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <h1 className="font-editorial text-2xl sm:text-3xl text-[#24201F]">
                    {activeAccount === 'nailsbylove_e' ? 'nailsbylove_e' : activeAccount === '_mi_nail_studio' ? '_mi_nail_studio' : activeAccount === 'mori____lapki' ? 'mori____lapki' : 'nailsbylove_e'}
                  </h1>
                  <CheckCircle2 className="w-5 h-5 text-[#0095F6] fill-[#0095F6] text-white shrink-0" />
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isFollowing
                        ? 'bg-[#F7EDE9] text-[#24201F] border border-[#E8CFC9]'
                        : 'bg-[#0095F6] text-white hover:bg-[#1877F2] shadow-sm'
                    }`}
                  >
                    <span>{isFollowing ? 'Following' : 'Follow'}</span>
                    {isFollowing && <ChevronDown className="w-3.5 h-3.5 text-[#8C827E]" />}
                  </button>

                  <a
                    href={`https://instagram.com/${activeAccount === 'all' ? 'nailsbylove_e' : activeAccount}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E8CFC9] text-xs font-semibold text-[#24201F] hover:bg-[#F7EDE9] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#C86D62]" />
                    <span>Open App</span>
                    <ExternalLink className="w-3 h-3 text-[#8C827E]" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="p-2 rounded-xl bg-white border border-[#E8CFC9] text-[#24201F] hover:bg-[#F7EDE9] transition-colors"
                    title="Copy Profile Link"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Follower Stats in English */}
              <div className="flex items-center justify-center md:justify-start gap-8 text-sm">
                <div>
                  <span className="font-bold text-[#24201F]">{activeAccount === 'nailsbylove_e' ? '5' : filteredPosts.length}</span>{' '}
                  <span className="text-[#8C827E]">posts</span>
                </div>
                <div>
                  <span className="font-bold text-[#24201F]">
                    {activeAccount === 'nailsbylove_e' ? '89' : isFollowing ? '14.9K' : '14.8K'}
                  </span>{' '}
                  <span className="text-[#8C827E]">followers</span>
                </div>
                <div>
                  <span className="font-bold text-[#24201F]">
                    {activeAccount === 'nailsbylove_e' ? '35' : '482'}
                  </span>{' '}
                  <span className="text-[#8C827E]">following</span>
                </div>
              </div>

              {/* Bio Description (Exact name- nails by love_e, same description and in english) */}
              <div className="space-y-1 text-xs text-[#24201F] font-light max-w-xl">
                <p className="font-semibold text-sm text-[#24201F]">
                  {activeAccount === 'nailsbylove_e' ? 'nails by love_e' : activeAccount === '_mi_nail_studio' ? 'Studio Aesthetic Manicure | MI NAIL' : 'mori____lapki | Custom Press-On Atelier'}
                </p>
                <p className="text-[#8C827E] font-medium">Artist</p>
                <p className="leading-relaxed font-normal">
                  {activeAccount === 'nailsbylove_e' ? (
                    <>
                      <span className="font-medium text-[#24201F]">NailsByLoveE where every set eats💗</span>
                      <br />
                      • Handcrafted luxury press-on sets made to measure ✨
                      <br />
                      • Minimalist French tips, mirror chrome stars & custom nail art
                    </>
                  ) : activeAccount === '_mi_nail_studio' ? (
                    <>
                      • Pure minimalism, watercolor speckled textures and fine antique lines 🏛️✨
                      <br />
                      • Premium gels, 24K genuine gold leaf and immaculate micro French
                    </>
                  ) : (
                    <>
                      • where every set eats 💗 Handcrafted luxury press-on & nail atelier
                      <br />
                      • Terrazzo confetti chips, retro fluid waves & chrome glaze ✨
                    </>
                  )}
                </p>

                {/* Social proof in English */}
                <div className="pt-2 flex items-center justify-center md:justify-start gap-2">
                  <div className="flex -space-x-1.5 overflow-hidden">
                    <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src={logoAvatar} alt="Follower" />
                    <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src={filteredPosts[0]?.image || logoAvatar} alt="Follower" />
                    <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src={filteredPosts[1]?.image || logoAvatar} alt="Follower" />
                  </div>
                  <span className="text-[11px] text-[#8C827E]">
                    Followed by <strong className="text-[#24201F]">_imafuckkk_</strong>, <strong className="text-[#24201F]">secretlifeofyutii</strong> and 9 others
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Story Highlights Bar in English */}
          <div className="mt-8 pt-6 border-t border-[#E8CFC9]/60 flex items-center gap-5 sm:gap-8 overflow-x-auto pb-2 scrollbar-none">
            {[
              { title: 'Sets 💅', img: filteredPosts[0]?.image || logoAvatar },
              { title: 'Reviews ✨', img: filteredPosts[1]?.image || logoAvatar },
              { title: 'Lookbook 🎨', img: filteredPosts[2]?.image || logoAvatar },
              { title: 'Studio 🌿', img: filteredPosts[3]?.image || logoAvatar },
              { title: 'Press-Ons 💎', img: filteredPosts[4]?.image || logoAvatar }
            ].map((hl, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full p-[2px] border-2 border-[#E8CFC9] group-hover:border-[#C86D62] bg-white transition-colors">
                  <img
                    src={hl.img || filteredPosts[0]?.image || logoAvatar}
                    alt={hl.title}
                    className="w-full h-full rounded-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[11px] font-medium text-[#24201F] group-hover:text-[#C86D62] transition-colors">{hl.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= INTERACTIVE ZOOM & FILTER TOOLBAR ================= */}
        <div className="bg-[#FAF7F5] rounded-2xl p-4 border border-[#E8CFC9] flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#24201F] text-white shadow-xs'
                    : 'bg-white text-[#24201F] border border-[#E8CFC9] hover:border-[#C86D62]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Zoom Level Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#8C827E] uppercase font-bold tracking-wider mr-1 hidden sm:inline">
              Zoom Layout:
            </span>

            <div className="flex items-center p-1 bg-white rounded-xl border border-[#E8CFC9]">
              <button
                type="button"
                onClick={() => setZoomLevel(4)}
                title="4 Columns - Studio Overview"
                className={`p-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                  zoomLevel === 4 ? 'bg-[#24201F] text-white' : 'text-[#8C827E] hover:text-[#24201F]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="text-[10px] hidden sm:inline">4 Col</span>
              </button>

              <button
                type="button"
                onClick={() => setZoomLevel(3)}
                title="3 Columns - Classic Instagram Grid (Exact Screenshot View)"
                className={`p-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                  zoomLevel === 3 ? 'bg-[#0095F6] text-white' : 'text-[#8C827E] hover:text-[#24201F]'
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
                <span className="text-[10px]">3 Col (IG)</span>
              </button>

              <button
                type="button"
                onClick={() => setZoomLevel(2)}
                title="2 Columns - Large Editorial"
                className={`p-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                  zoomLevel === 2 ? 'bg-[#24201F] text-white' : 'text-[#8C827E] hover:text-[#24201F]'
                }`}
              >
                <Columns className="w-4 h-4" />
                <span className="text-[10px] hidden sm:inline">2 Col</span>
              </button>

              <button
                type="button"
                onClick={() => setZoomLevel(1)}
                title="1 Column - Full Width Macro Detail"
                className={`p-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                  zoomLevel === 1 ? 'bg-[#24201F] text-white' : 'text-[#8C827E] hover:text-[#24201F]'
                }`}
              >
                <Maximize2 className="w-4 h-4" />
                <span className="text-[10px] hidden sm:inline">Macro</span>
              </button>
            </div>
          </div>

        </div>

        {/* ================= DYNAMIC INSTAGRAM GRID WITH ZOOM ================= */}
        <div className={`grid gap-2 sm:gap-4 ${
          zoomLevel === 4 ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4' :
          zoomLevel === 3 ? 'grid-cols-3' :
          zoomLevel === 2 ? 'grid-cols-1 sm:grid-cols-2' :
          'grid-cols-1 max-w-xl mx-auto'
        }`}>
          {filteredPosts.map((post) => {
            const isSaved = savedIds.includes(post.id);

            return (
              <motion.div
                layout
                key={post.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedPost(post)}
                className="group relative aspect-square bg-[#F7EDE9] rounded-2xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300 border border-[#E8CFC9]"
              >
                {/* Real Image */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Media Type Badge (Reel or Carousel) */}
                {post.mediaType === 'reel' && (
                  <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/60 backdrop-blur-xs flex items-center justify-center text-white z-10">
                    <Play className="w-3 h-3 fill-white" />
                  </div>
                )}
                {post.mediaType === 'carousel' && (
                  <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/60 backdrop-blur-xs flex items-center justify-center text-white z-10">
                    <Layers className="w-3 h-3" />
                  </div>
                )}

                {/* Hover Overlay with Likes, Comments & Details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white z-20">
                  
                  {/* Top Bar inside Card */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md">
                      {post.shape}
                    </span>

                    {onSaveToMoodboard && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSaveToMoodboard(post.id);
                        }}
                        className={`p-2 rounded-full backdrop-blur-md transition-transform hover:scale-110 ${
                          isSaved ? 'bg-[#C86D62] text-white' : 'bg-black/40 text-white hover:bg-black/60'
                        }`}
                        title="Save to Moodboard"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                      </button>
                    )}
                  </div>

                  {/* Bottom Stats & Title */}
                  <div className="space-y-1.5">
                    <h4 className="font-editorial text-base sm:text-lg leading-tight drop-shadow-sm line-clamp-1">
                      {post.title}
                    </h4>
                    
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* ================= HIGH-RESOLUTION LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200 flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: High-Res Image Showcase */}
              <div className="md:w-1/2 bg-black flex items-center justify-center relative overflow-hidden">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-contain max-h-[60vh] md:max-h-[85vh]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Column: Post Details, Palette & Moodboard Action */}
              <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#FFFDF9]">
                
                <div className="space-y-4">
                  {/* Author Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#E8CFC9]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-[#E8CFC9]">
                        <img
                          src={selectedPost.image}
                          alt={selectedPost.account}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <span className="font-bold text-sm text-[#24201F] block">{selectedPost.account}</span>
                        <span className="text-xs text-[#8C827E]">{selectedPost.shape}</span>
                      </div>
                    </div>

                    <a
                      href={`https://instagram.com/${selectedPost.account}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[#0095F6] font-semibold hover:underline flex items-center gap-1"
                    >
                      <span>View on IG</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Title & Caption */}
                  <div className="space-y-2">
                    <h3 className="font-editorial text-2xl text-[#24201F]">
                      {selectedPost.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#24201F]/80 leading-relaxed">
                      {selectedPost.caption}
                    </p>
                  </div>

                  {/* Color Palette Chips */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C827E] block">
                      Color Palette Harmony
                    </span>
                    <div className="flex items-center gap-2">
                      {selectedPost.palette.map((hex, i) => (
                        <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#E8CFC9] text-xs">
                          <div
                            className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="font-mono text-[10px] text-[#8C827E]">{hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedPost.tags.map((tag, i) => (
                      <span key={i} className="text-xs text-[#0095F6] hover:underline cursor-pointer">
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Bottom Actions Bar */}
                <div className="pt-6 mt-6 border-t border-[#E8CFC9] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={(e) => toggleLike(selectedPost.id, e)}
                        className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer group"
                      >
                        <Heart className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                          selectedPost.isLiked ? 'text-red-500 fill-red-500' : 'text-gray-700'
                        }`} />
                        <span>{selectedPost.likes}</span>
                      </button>

                      <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                        <MessageCircle className="w-5 h-5" />
                        <span>{selectedPost.comments}</span>
                      </div>
                    </div>

                    <span className="text-[10px] text-[#8C827E] uppercase tracking-wider">{selectedPost.date}</span>
                  </div>

                  {/* Save to Moodboard CTA */}
                  {onSaveToMoodboard && (
                    <button
                      type="button"
                      onClick={() => onSaveToMoodboard(selectedPost.id)}
                      className={`w-full py-3 px-4 rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                        savedIds.includes(selectedPost.id)
                          ? 'bg-[#E8CFC9] text-[#24201F]'
                          : 'bg-[#24201F] hover:bg-[#C86D62] text-white'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${savedIds.includes(selectedPost.id) ? 'fill-[#24201F]' : ''}`} />
                      <span>{savedIds.includes(selectedPost.id) ? 'SAVED IN LOVE MOODBOARD' : 'SAVE SET TO MOODBOARD'}</span>
                    </button>
                  )}
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
