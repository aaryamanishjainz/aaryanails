import React, { useState } from 'react';
import { 
  Sparkles, 
  Camera, 
  ShoppingBag, 
  Heart, 
  RotateCcw, 
  Check, 
  Trash2, 
  Sliders, 
  Ruler, 
  Layers, 
  ChevronRight,
  Share2,
  X,
  HelpCircle,
  Gem,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VirtualHandCanvas } from './VirtualHandCanvas';
import { 
  SkinToneKey, 
  NailSilhouette, 
  NailLengthOption, 
  NailFinishType,
  TryOnHaulItem 
} from '../types';
import { 
  SKIN_TONES, 
  SILHOUETTE_OPTIONS, 
  LENGTH_OPTIONS, 
  HAUTE_FINISHES, 
  LUXURY_PALETTE,
  INITIAL_TRY_ON_HAUL 
} from '../data/virtualTryOnData';

interface VirtualTryOnHaulProps {
  onBackToHome: () => void;
  onOpenInstagramGrid: () => void;
  onOpenMoodboard: () => void;
  onSaveToMoodboard?: (id: string) => void;
  savedIds?: string[];
}

export const VirtualTryOnHaul: React.FC<VirtualTryOnHaulProps> = ({
  onBackToHome,
  onOpenInstagramGrid,
  onOpenMoodboard,
  onSaveToMoodboard,
  savedIds = []
}) => {
  // Try-on State
  const [skinTone, setSkinTone] = useState<SkinToneKey>('warm');
  const [shape, setShape] = useState<NailSilhouette>('Coffin');
  const [length, setLength] = useState<NailLengthOption>('Long');
  const [finishId, setFinishId] = useState<NailFinishType>('cat-eye');
  const [magneticAngle, setMagneticAngle] = useState<number>(45);
  const [showJewelry, setShowJewelry] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'try-on' | 'sizing-guide' | 'ai-consultant'>('try-on');

  // Custom Color override
  const [selectedCustomHue, setSelectedCustomHue] = useState<string | null>(null);

  // Haul Items Tray (Session collection of try-on looks)
  const [haulList, setHaulList] = useState<TryOnHaulItem[]>(INITIAL_TRY_ON_HAUL);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isSizingModalOpen, setIsSizingModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  // Selected finish metadata
  const currentFinish = HAUTE_FINISHES.find((f) => f.id === finishId) || HAUTE_FINISHES[1];
  const baseColor = selectedCustomHue || currentFinish.baseColor;
  const accentColor = currentFinish.accentColor;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add current active look to Haul tray
  const handleAddToHaul = () => {
    const newItem: TryOnHaulItem = {
      id: `haul-${Date.now()}`,
      title: `${currentFinish.title} (${shape} • ${length})`,
      shape,
      length,
      skinTone,
      finishId,
      finishTitle: currentFinish.title,
      baseColor,
      accentColor,
      magneticAngle: finishId === 'cat-eye' ? magneticAngle : undefined,
      price: currentFinish.price,
      dateAdded: 'Just now',
      notes: `${currentFinish.subtitle}`
    };

    setHaulList([newItem, ...haulList]);
    if (onSaveToMoodboard) {
      onSaveToMoodboard(newItem.id);
    }
    showToast(`Added "${newItem.title}" to your Try-On Haul! 💅`);
  };

  // Load a look from Haul onto hand
  const handleApplyHaulItem = (item: TryOnHaulItem) => {
    setShape(item.shape);
    setLength(item.length);
    setSkinTone(item.skinTone);
    setFinishId(item.finishId);
    if (item.magneticAngle !== undefined) {
      setMagneticAngle(item.magneticAngle);
    }
    setSelectedCustomHue(item.baseColor !== HAUTE_FINISHES.find(f => f.id === item.finishId)?.baseColor ? item.baseColor : null);
    showToast(`Loaded ${item.title} onto virtual hand! ✨`);
  };

  // Remove item from Haul
  const handleRemoveHaulItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHaulList(haulList.filter((item) => item.id !== id));
    showToast('Look removed from haul.');
  };

  // Preset AI styling scenarios
  const applyAiStyle = (preset: {
    name: string;
    shape: NailSilhouette;
    length: NailLengthOption;
    finishId: NailFinishType;
    skinTone: SkinToneKey;
    hue?: string;
  }) => {
    setShape(preset.shape);
    setLength(preset.length);
    setFinishId(preset.finishId);
    setSkinTone(preset.skinTone);
    if (preset.hue) {
      setSelectedCustomHue(preset.hue);
    } else {
      setSelectedCustomHue(null);
    }
    setIsAiModalOpen(false);
    showToast(`Stylist curated: ${preset.name}! ✨`);
  };

  // Haul Subtotal
  const haulTotal = haulList.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#24201F] selection:bg-[#E8CFC9] selection:text-[#24201F]">
      
      {/* ================= 1. COMPLIMENTARY PREP KIT BANNER ================= */}
      <div className="bg-[#431B24] text-[#F9E8EC] text-xs py-2 px-4 text-center font-medium tracking-wider flex items-center justify-center gap-2 border-b border-[#612735]">
        <span>🌸 Complimentary Luxury Prep Kit ($15 Value) Included with Every Set</span>
        <span className="opacity-60 hidden sm:inline">•</span>
        <button 
          type="button"
          onClick={() => setIsSizingModalOpen(true)}
          className="underline decoration-[#E87588] underline-offset-2 hover:text-white transition-colors cursor-pointer"
        >
          Worldwide Shipping & Free Sizing Kit
        </button>
      </div>

      {/* ================= 2. BESPOKE ATELIER SUB-HEADER ================= */}
      <header className="border-b border-[#E8CFC9]/60 bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          
          {/* Left Badges */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenInstagramGrid}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#E1306C] bg-[#FDEEF3] border border-[#FAD2E1] hover:bg-[#FCD8E6] transition-colors cursor-pointer"
            >
              <span>@nailsbylove_e</span>
            </button>
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-[#24201F] bg-[#F7EDE9] border border-[#E8CFC9]">
              <span className="w-2 h-2 rounded-full bg-[#E87588] animate-ping" />
              <span>Virtual Studio</span>
            </div>
          </div>

          {/* Center Luxury Monogram Brand Title */}
          <button 
            type="button"
            onClick={onBackToHome}
            className="flex flex-col items-center group cursor-pointer"
          >
            <span className="font-editorial-italic italic text-2xl sm:text-3xl text-[#24201F] group-hover:text-[#E87588] transition-colors">
              Nails by Love_e
            </span>
            <span className="text-[9px] tracking-[0.28em] font-semibold text-[#8C827E] uppercase -mt-0.5">
              BESPOKE NAIL ATELIER
            </span>
          </button>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsAiModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold bg-[#431B24] text-white hover:bg-[#5C2532] transition-colors shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E87588]" />
              <span className="hidden sm:inline">Consult Love_e AI</span>
              <span className="sm:hidden">AI</span>
            </button>

            <button
              type="button"
              onClick={onOpenMoodboard}
              className="relative p-2 rounded-full hover:bg-[#F7EDE9] text-[#24201F] transition-colors cursor-pointer"
              title="Saved Moodboard"
            >
              <Heart className="w-5 h-5" />
              {savedIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#E87588] text-white text-[10px] font-bold flex items-center justify-center">
                  {savedIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (haulList.length === 0) {
                  showToast("Your Try-On Haul is empty! Add a look below 💅");
                } else {
                  setIsCheckoutModalOpen(true);
                }
              }}
              className="relative p-2 rounded-full hover:bg-[#F7EDE9] text-[#24201F] transition-colors cursor-pointer"
              title="Try-On Haul Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {haulList.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#431B24] text-white text-[10px] font-bold flex items-center justify-center">
                  {haulList.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Studio Sub-Navigation Bar */}
        <div className="border-t border-[#E8CFC9]/50 overflow-x-auto scrollbar-none bg-[#FFFDF9]">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-start sm:justify-center gap-6 py-2.5 text-xs font-semibold tracking-wider whitespace-nowrap">
            <button
              type="button"
              onClick={onBackToHome}
              className="text-[#8C827E] hover:text-[#24201F] transition-colors cursor-pointer"
            >
              The Atelier
            </button>
            <button
              type="button"
              onClick={onOpenInstagramGrid}
              className="text-[#8C827E] hover:text-[#24201F] transition-colors cursor-pointer"
            >
              @nailsbylove_e Feed
            </button>
            <span className="text-[#E87588] border-b-2 border-[#E87588] pb-1 font-bold">
              Virtual Hand Try-On
            </span>
            <button
              type="button"
              onClick={() => setIsSizingModalOpen(true)}
              className="text-[#8C827E] hover:text-[#24201F] transition-colors cursor-pointer"
            >
              Shape & Sizing Studio
            </button>
            <button
              type="button"
              onClick={() => setIsAiModalOpen(true)}
              className="text-[#8C827E] hover:text-[#24201F] transition-colors cursor-pointer"
            >
              Bespoke Orders
            </button>
            <button
              type="button"
              onClick={onBackToHome}
              className="text-[#8C827E] hover:text-[#24201F] transition-colors cursor-pointer"
            >
              Care & Prep
            </button>
          </div>
        </div>
      </header>

      {/* ================= 3. MAIN TRY-ON WORKSPACE ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Workspace Title & Live Tag */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#E8CFC9]/60">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E87588] tracking-widest uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>REAL-TIME VIRTUAL TRY-ON HAUL</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#24201F]">
              Match Your Shape, Tone & Haute Finish
            </h1>
            <p className="text-sm text-[#8C827E] font-light mt-1 max-w-xl">
              Preview our salon-grade press-on silhouettes rendered directly on customizable skin tones with dynamic velvet reflection and custom palettes.
            </p>
          </div>

          {/* Quick Helper Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowJewelry(!showJewelry)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                showJewelry
                  ? 'bg-[#F7EDE9] border-[#E8CFC9] text-[#24201F]'
                  : 'bg-white border-[#E8CFC9] text-[#8C827E]'
              }`}
            >
              <Gem className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Jewelry {showJewelry ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSizingModalOpen(true)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-[#E8CFC9] text-[#24201F] hover:bg-[#F7EDE9] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Ruler className="w-3.5 h-3.5 text-[#E87588]" />
              <span>Sizing Guide</span>
            </button>
          </div>
        </div>

        {/* Two-Column Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* ================= LEFT COLUMN: VIRTUAL HAND CANVAS & HAUL TRAY ================= */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-6 sticky top-28">
            
            {/* Hand Card Container */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8CFC9] shadow-[0_15px_40px_rgba(36,32,31,0.06)] relative overflow-hidden">
              
              {/* Header inside canvas card */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-[#24201F]">
                  <span className="w-2 h-2 rounded-full bg-[#E87588]" />
                  <span className="uppercase">• {shape} • {length}</span>
                </div>

                <button
                  type="button"
                  onClick={handleAddToHaul}
                  className="px-3.5 py-1.5 rounded-full bg-[#F7EDE9] hover:bg-[#F1DFD8] text-[#24201F] text-xs font-semibold border border-[#E8CFC9] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-[#E87588]" />
                  <span>Snap & Save Look</span>
                </button>
              </div>

              {/* The Live SVG Rendered Hand */}
              <VirtualHandCanvas
                skinTone={skinTone}
                shape={shape}
                length={length}
                finishId={finishId}
                baseColor={baseColor}
                accentColor={accentColor}
                magneticAngle={magneticAngle}
                showJewelry={showJewelry}
              />

              {/* Interactive Magnetic Light Angle Slider (Shown for 9D Velvet Cat-Eye) */}
              {finishId === 'cat-eye' && (
                <div className="mt-5 p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#E8CFC9] flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#24201F] flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-[#E87588]" />
                      <span>9D Velvet Magnetic Light Angle ({magneticAngle}°)</span>
                    </span>
                    <span className="text-[#8C827E] font-mono text-[11px]">HOLOGRAPHIC SILK</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="5"
                    value={magneticAngle}
                    onChange={(e) => setMagneticAngle(Number(e.target.value))}
                    className="w-full accent-[#E87588] cursor-pointer h-1.5 bg-[#E8CFC9] rounded-lg"
                  />
                </div>
              )}

              {/* Look Summary & Order CTA Card */}
              <div className="mt-5 pt-5 border-t border-[#E8CFC9]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h3 className="font-editorial text-lg text-[#24201F]">
                    {currentFinish.title}
                  </h3>
                  <p className="text-xs text-[#8C827E]">
                    {shape} • {length} • ${currentFinish.price} USD
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleAddToHaul}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#431B24] hover:bg-[#5C2532] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#E87588]" />
                    <span>ORDER THIS CUSTOM SET (${currentFinish.price})</span>
                  </button>
                </div>
              </div>

            </div>

            {/* ================= TRY-ON HAUL WARDROBE TRAY ================= */}
            <div className="bg-white rounded-3xl p-5 border border-[#E8CFC9] shadow-xs">
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-xl text-[#24201F]">My Try-On Haul</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F7EDE9] text-[#E87588] text-xs font-bold">
                    {haulList.length} Sets
                  </span>
                </div>
                
                {haulList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsCheckoutModalOpen(true)}
                    className="text-xs font-bold text-[#E87588] hover:text-[#C86D62] transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>Checkout Haul (${haulTotal})</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {haulList.length === 0 ? (
                <div className="text-center py-6 text-xs text-[#8C827E] font-light">
                  Your haul bag is empty. Customize any combination above and click <strong>"Snap & Save Look"</strong>!
                </div>
              ) : (
                <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                  {haulList.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleApplyHaulItem(item)}
                      className="p-3 rounded-2xl border border-[#E8CFC9] hover:border-[#E87588] bg-[#FFFDF9] hover:bg-[#FDF6F8] transition-all cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full border border-white shadow-xs shrink-0 flex items-center justify-center text-[9px] font-bold text-white"
                          style={{ backgroundColor: item.baseColor }}
                        >
                          ✦
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-[#24201F] group-hover:text-[#E87588] transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-[11px] text-[#8C827E]">
                            Tone: {item.skinTone} • ${item.price}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-[#E87588] hidden sm:inline">
                          Try On ➜
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleRemoveHaulItem(item.id, e)}
                          className="p-1 text-[#8C827E] hover:text-[#C86D62] transition-colors cursor-pointer"
                          title="Delete from haul"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* ================= RIGHT COLUMN: 4-STEP CUSTOMIZER PANEL ================= */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col gap-6">
            
            {/* ---------------- STEP 1: SKIN TONE ---------------- */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8CFC9] shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#24201F] uppercase">
                  1. MATCH SKIN TONE ({SKIN_TONES.find((s) => s.id === skinTone)?.label.toUpperCase()})
                </span>
                <span className="text-xs text-[#8C827E]">
                  {SKIN_TONES.find((s) => s.id === skinTone)?.undertone}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone.id}
                    type="button"
                    onClick={() => setSkinTone(tone.id)}
                    className={`flex flex-col items-center gap-2 p-2.5 sm:p-3 rounded-2xl border transition-all cursor-pointer ${
                      skinTone === tone.id
                        ? 'border-[#24201F] bg-[#F7EDE9]/60 shadow-xs ring-1 ring-[#24201F]'
                        : 'border-[#E8CFC9] hover:border-[#8C827E] bg-white'
                    }`}
                  >
                    <div
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-black/10 shadow-inner flex items-center justify-center"
                      style={{ backgroundColor: tone.hex }}
                    >
                      {skinTone === tone.id && (
                        <Check className="w-3.5 h-3.5 text-[#24201F]" />
                      )}
                    </div>
                    <span className="text-xs font-medium text-[#24201F] text-center">
                      {tone.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ---------------- STEP 2: NAIL SILHOUETTE (SHAPE) ---------------- */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8CFC9] shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#24201F] uppercase">
                  2. SELECT NAIL SILHOUETTE ({shape.toUpperCase()})
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizingModalOpen(true)}
                  className="text-xs text-[#E87588] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Shape Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SILHOUETTE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setShape(item.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      shape === item.id
                        ? 'bg-[#431B24] text-white border-[#431B24] shadow-sm'
                        : 'bg-white text-[#24201F] border-[#E8CFC9] hover:border-[#24201F]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold tracking-wide">
                        {item.name}
                      </span>
                      {shape === item.id && (
                        <Check className="w-3.5 h-3.5 text-[#E87588]" />
                      )}
                    </div>
                    <span className={`text-[11px] ${shape === item.id ? 'text-[#F9E8EC]' : 'text-[#8C827E]'}`}>
                      {item.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ---------------- STEP 3: DESIRED LENGTH / SIZE ---------------- */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8CFC9] shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#24201F] uppercase">
                  3. DESIRED LENGTH ({length.toUpperCase()})
                </span>
                <span className="text-xs text-[#8C827E]">
                  {LENGTH_OPTIONS.find((l) => l.id === length)?.lengthMm}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {LENGTH_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLength(item.id)}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      length === item.id
                        ? 'bg-[#431B24] text-white border-[#431B24] shadow-sm'
                        : 'bg-white text-[#24201F] border-[#E8CFC9] hover:border-[#24201F]'
                    }`}
                  >
                    <div className="text-xs font-bold mb-0.5">
                      {item.name}
                    </div>
                    <div className={`text-[10px] ${length === item.id ? 'text-[#F9E8EC]' : 'text-[#8C827E]'}`}>
                      {item.lengthMm}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* ---------------- STEP 4: HAUTE FINISH & NAIL ART ---------------- */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8CFC9] shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold tracking-wider text-[#24201F] uppercase">
                  4. SELECT HAUTE FINISH & NAIL ART
                </span>
                <span className="text-xs font-bold text-[#E87588]">
                  Handcrafted Silk Gel
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HAUTE_FINISHES.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setFinishId(preset.id);
                      setSelectedCustomHue(null);
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      finishId === preset.id
                        ? 'border-[#E87588] bg-[#FDEEF3]/50 ring-1 ring-[#E87588]'
                        : 'border-[#E8CFC9] hover:border-[#8C827E] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl border border-black/10 shadow-inner shrink-0 flex items-center justify-center text-xs"
                        style={{ backgroundColor: preset.baseColor }}
                      >
                        ✨
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#24201F]">
                            {preset.title}
                          </span>
                          {preset.popular && (
                            <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#E87588] text-white">
                              HOT
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#8C827E] line-clamp-1">
                          {preset.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-[#24201F]">
                        ${preset.price}
                      </span>
                      {finishId === preset.id && (
                        <Check className="w-3.5 h-3.5 text-[#E87588] ml-auto mt-0.5" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* ---------------- STEP 5: LUXURY COLOR SWATCHES ---------------- */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8CFC9] shadow-xs">
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-xs font-bold tracking-wider text-[#24201F] uppercase">
                  5. CUSTOM COUTURE HUES
                </span>
                {selectedCustomHue && (
                  <button
                    type="button"
                    onClick={() => setSelectedCustomHue(null)}
                    className="text-xs text-[#E87588] hover:underline cursor-pointer"
                  >
                    Reset to Default Art
                  </button>
                )}
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                {LUXURY_PALETTE.map((hue) => (
                  <button
                    key={hue.name}
                    type="button"
                    onClick={() => setSelectedCustomHue(hue.hex)}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all cursor-pointer ${
                      selectedCustomHue === hue.hex
                        ? 'border-[#24201F] bg-[#F7EDE9] shadow-xs ring-1 ring-[#24201F]'
                        : 'border-[#E8CFC9] hover:border-[#8C827E] bg-white'
                    }`}
                  >
                    <div
                      className="w-6 h-6 rounded-full border border-black/10 shadow-inner"
                      style={{ backgroundColor: hue.hex }}
                    />
                    <span className="text-[10px] text-[#24201F] text-center font-medium line-clamp-1">
                      {hue.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ================= MODAL: CONSULT LOVE_E AI STYLIST ================= */}
      <AnimatePresence>
        {isAiModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#E8CFC9] shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setIsAiModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#F7EDE9] text-[#8C827E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#E87588] tracking-widest uppercase mb-2">
                <Sparkles className="w-4 h-4" />
                <span>LOVE_E AI STYLIST CONSULTATION</span>
              </div>

              <h2 className="font-editorial text-2xl text-[#24201F] mb-2">
                Curate by Occasion or Aesthetic Vibe
              </h2>
              <p className="text-xs text-[#8C827E] mb-6">
                Choose your mood below and our AI stylist will instantly configure the optimal nail silhouette, length, and lacquer formulation for your hand.
              </p>

              <div className="space-y-3">
                {[
                  {
                    name: 'Amalfi Sunset Summer Wedding',
                    desc: 'Almond • Medium • Glazed Donut Pearl on Warm Honey skin',
                    shape: 'Almond' as NailSilhouette,
                    length: 'Medium' as NailLengthOption,
                    finishId: 'glazed' as NailFinishType,
                    skinTone: 'warm' as SkinToneKey
                  },
                  {
                    name: 'Y2K Liquid Chrome Afterparty',
                    desc: 'Stiletto • Extra Long • Silver Chrome Starbursts',
                    shape: 'Stiletto' as NailSilhouette,
                    length: 'Extra Long' as NailLengthOption,
                    finishId: 'chrome-stars' as NailFinishType,
                    skinTone: 'golden' as SkinToneKey
                  },
                  {
                    name: 'Old Money Velvet Date Night',
                    desc: 'Coffin • Long • 9D Velvet Cat-Eye Silk',
                    shape: 'Coffin' as NailSilhouette,
                    length: 'Long' as NailLengthOption,
                    finishId: 'cat-eye' as NailFinishType,
                    skinTone: 'fair' as SkinToneKey
                  },
                  {
                    name: 'Clean Girl French Minimalist',
                    desc: 'Squoval • Short • Vintage Micro French Line',
                    shape: 'Squoval' as NailSilhouette,
                    length: 'Short' as NailLengthOption,
                    finishId: 'micro-french' as NailFinishType,
                    skinTone: 'warm' as SkinToneKey
                  },
                  {
                    name: 'Coquette Balletcore Paris Tea',
                    desc: 'Almond • Medium • 3D Ribbon Bows & Pearls',
                    shape: 'Almond' as NailSilhouette,
                    length: 'Medium' as NailLengthOption,
                    finishId: 'balletcore' as NailFinishType,
                    skinTone: 'fair' as SkinToneKey
                  }
                ].map((preset, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => applyAiStyle(preset)}
                    className="w-full p-3.5 rounded-2xl border border-[#E8CFC9] hover:border-[#E87588] bg-[#FFFDF9] hover:bg-[#FDEEF3] transition-all text-left flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-[#24201F] group-hover:text-[#E87588] transition-colors">
                        {preset.name}
                      </h4>
                      <p className="text-[11px] text-[#8C827E]">
                        {preset.desc}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#E87588] group-hover:translate-x-1 transition-transform">
                      Apply ➜
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MODAL: SIZING & MEASUREMENT GUIDE ================= */}
      <AnimatePresence>
        {isSizingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-[#E8CFC9] shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setIsSizingModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#F7EDE9] text-[#8C827E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#E87588] tracking-widest uppercase mb-2">
                <Ruler className="w-4 h-4" />
                <span>NAIL ATELIER SIZING MATRIX</span>
              </div>

              <h2 className="font-editorial text-2xl text-[#24201F] mb-3">
                How to Measure Your Natural Nail Beds
              </h2>

              <p className="text-xs text-[#4E4745] leading-relaxed mb-6">
                Every Nails by Love_e luxury press-on set comes with 10 handcrafted nails custom shaped to your fingertips or a full 24-piece universal sizing kit.
              </p>

              {/* Standard Sizes Chart */}
              <div className="space-y-2 mb-6">
                {[
                  { size: 'XS (Extra Small)', mm: '14mm • 11mm • 12mm • 10mm • 8mm', fingers: 'Thumb, Index, Middle, Ring, Pinky' },
                  { size: 'S (Small - Most Common)', mm: '15mm • 12mm • 13mm • 11mm • 8mm', fingers: 'Thumb, Index, Middle, Ring, Pinky' },
                  { size: 'M (Medium)', mm: '16mm • 12mm • 14mm • 12mm • 9mm', fingers: 'Thumb, Index, Middle, Ring, Pinky' },
                  { size: 'L (Large)', mm: '18mm • 13mm • 15mm • 12mm • 10mm', fingers: 'Thumb, Index, Middle, Ring, Pinky' }
                ].map((s, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-[#FFFDF9] border border-[#E8CFC9] flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#24201F]">{s.size}</span>
                      <p className="text-[10px] text-[#8C827E]">{s.fingers}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#E87588] font-semibold">{s.mm}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#FDEEF3] border border-[#FAD2E1] text-xs text-[#24201F] space-y-1.5">
                <p className="font-bold text-[#431B24]">💡 Complimentary Prep Kit Included with Every Order:</p>
                <p className="text-[11px] text-[#5C2532]">
                  Includes custom dehydrating prep pads, dual-grit glass file, cuticle orange wood stick, precision salon glue (2-3 week wear) + gentle adhesive tabs (1-2 day wear).
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsSizingModalOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#431B24] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#5C2532] transition-colors cursor-pointer"
                >
                  Got It, Back to Try-On
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MODAL: TRY-ON HAUL CHECKOUT ================= */}
      <AnimatePresence>
        {isCheckoutModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#E8CFC9] shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setIsCheckoutModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#F7EDE9] text-[#8C827E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#E87588] tracking-widest uppercase mb-2">
                <ShoppingBag className="w-4 h-4" />
                <span>TRY-ON HAUL BAG ({haulList.length} SETS)</span>
              </div>

              <h2 className="font-editorial text-2xl text-[#24201F] mb-4">
                Bespoke Atelier Order Summary
              </h2>

              <div className="space-y-2.5 max-h-60 overflow-y-auto mb-6 pr-1">
                {haulList.map((item) => (
                  <div key={item.id} className="p-3 rounded-2xl bg-[#FFFDF9] border border-[#E8CFC9] flex items-center justify-between text-xs">
                    <div>
                      <h4 className="font-bold text-[#24201F]">{item.title}</h4>
                      <p className="text-[11px] text-[#8C827E]">{item.notes}</p>
                    </div>
                    <span className="font-bold text-[#24201F]">${item.price}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#E8CFC9] pt-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#8C827E]">
                  <span>Subtotal</span>
                  <span>${haulTotal} USD</span>
                </div>
                <div className="flex justify-between text-[#8C827E]">
                  <span>Prep Kits & Sizing Guarantees</span>
                  <span className="text-[#E87588] font-semibold">FREE ($15 Value)</span>
                </div>
                <div className="flex justify-between text-[#8C827E]">
                  <span>Worldwide Tracked Shipping</span>
                  <span className="text-[#E87588] font-semibold">FREE</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-[#24201F] pt-2 border-t border-[#E8CFC9]">
                  <span>Total Due</span>
                  <span>${haulTotal} USD</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCheckoutModalOpen(false);
                    showToast('Thank you! Your bespoke atelier inquiry has been received. 💌');
                  }}
                  className="w-full py-3 rounded-full bg-[#431B24] hover:bg-[#5C2532] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                >
                  Proceed with Bespoke Atelier Order (${haulTotal})
                </button>
                <button
                  type="button"
                  onClick={() => setIsCheckoutModalOpen(false)}
                  className="text-xs text-[#8C827E] hover:text-[#24201F] text-center py-1 cursor-pointer"
                >
                  Continue Customizing in Virtual Studio
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= TOAST NOTIFICATION ================= */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-[#24201F] text-white px-5 py-3 rounded-2xl shadow-xl border border-white/10 text-xs font-semibold flex items-center gap-2.5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-[#E87588]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
