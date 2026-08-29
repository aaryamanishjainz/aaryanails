import React from 'react';
import { motion } from 'motion/react';
import { 
  SkinToneKey, 
  NailSilhouette, 
  NailLengthOption, 
  NailFinishType 
} from '../types';
import { SKIN_TONES } from '../data/virtualTryOnData';

interface VirtualHandCanvasProps {
  skinTone: SkinToneKey;
  shape: NailSilhouette;
  length: NailLengthOption;
  finishId: NailFinishType;
  baseColor: string;
  accentColor: string;
  magneticAngle: number;
  ringStyle?: 'gold-band' | 'croissant' | 'none';
  showJewelry?: boolean;
}

export const VirtualHandCanvas: React.FC<VirtualHandCanvasProps> = ({
  skinTone,
  shape,
  length,
  finishId,
  baseColor,
  accentColor,
  magneticAngle,
  showJewelry = true
}) => {
  // Current skin color scheme
  const currentSkin = SKIN_TONES.find((s) => s.id === skinTone) || SKIN_TONES[1];
  const skinHex = currentSkin.hex;
  const shadowHex = currentSkin.secondaryHex;

  // Length extension multiplier in pixels
  const lengthExtension = 
    length === 'Short' ? 8 :
    length === 'Medium' ? 18 :
    length === 'Long' ? 32 : 46; // Extra Long

  // Finger coordinates for 5 fingers on hand:
  // [Thumb, Index, Middle, Ring, Pinky]
  const fingers = [
    { name: 'Thumb', x: 74, y: 154, width: 26, baseHeight: 28, rotation: -28, nailBedY: 142 },
    { name: 'Index', x: 130, y: 84, width: 23, baseHeight: 30, rotation: -7, nailBedY: 70 },
    { name: 'Middle', x: 176, y: 64, width: 24, baseHeight: 32, rotation: 0, nailBedY: 50 },
    { name: 'Ring', x: 222, y: 82, width: 22, baseHeight: 30, rotation: 6, nailBedY: 68 },
    { name: 'Pinky', x: 264, y: 122, width: 19, baseHeight: 26, rotation: 16, nailBedY: 110 }
  ];

  // Helper to generate dynamic SVG nail path for any finger
  const getNailPath = (fingerWidth: number, ext: number, silhouette: NailSilhouette) => {
    const w = fingerWidth;
    const hw = w / 2;
    const baseW = w * 0.9;
    const baseHw = baseW / 2;
    const topY = -ext;

    switch (silhouette) {
      case 'Almond': {
        const apexW = w * 0.38;
        return `
          M ${-baseHw} 14 
          C ${-baseHw} 2, ${-hw * 0.9} ${topY * 0.4}, ${-apexW / 2} ${topY}
          Q 0 ${topY - 4}, ${apexW / 2} ${topY}
          C ${hw * 0.9} ${topY * 0.4}, ${baseHw} 2, ${baseHw} 14
          C ${baseHw * 0.8} 24, ${-baseHw * 0.8} 24, ${-baseHw} 14
          Z
        `;
      }
      case 'Coffin': {
        const flatTipW = w * 0.54;
        return `
          M ${-baseHw} 14 
          L ${-flatTipW / 2} ${topY}
          L ${flatTipW / 2} ${topY}
          L ${baseHw} 14
          C ${baseHw * 0.8} 24, ${-baseHw * 0.8} 24, ${-baseHw} 14
          Z
        `;
      }
      case 'Stiletto': {
        return `
          M ${-baseHw} 14 
          L ${-w * 0.15} ${topY * 0.85}
          Q 0 ${topY - 5}, ${w * 0.15} ${topY * 0.85}
          L ${baseHw} 14
          C ${baseHw * 0.8} 24, ${-baseHw * 0.8} 24, ${-baseHw} 14
          Z
        `;
      }
      case 'Square': {
        return `
          M ${-baseHw} 14 
          L ${-baseHw} ${topY}
          L ${baseHw} ${topY}
          L ${baseHw} 14
          C ${baseHw * 0.8} 24, ${-baseHw * 0.8} 24, ${-baseHw} 14
          Z
        `;
      }
      case 'Squoval': {
        const topHw = baseHw * 0.92;
        return `
          M ${-baseHw} 14 
          L ${-topHw} ${topY + 3}
          Q ${-topHw} ${topY}, ${-topHw + 3} ${topY}
          L ${topHw - 3} ${topY}
          Q ${topHw} ${topY}, ${topHw} ${topY + 3}
          L ${baseHw} 14
          C ${baseHw * 0.8} 24, ${-baseHw * 0.8} 24, ${-baseHw} 14
          Z
        `;
      }
      case 'Oval':
      default: {
        return `
          M ${-baseHw} 14 
          C ${-baseHw} ${topY * 0.2}, ${-hw * 0.8} ${topY * 0.7}, 0 ${topY - 3}
          C ${hw * 0.8} ${topY * 0.7}, ${baseHw} ${topY * 0.2}, ${baseHw} 14
          C ${baseHw * 0.8} 24, ${-baseHw * 0.8} 24, ${-baseHw} 14
          Z
        `;
      }
    }
  };

  // Magnetic angle conversion to radian coordinate for linearGradient
  const rad = (magneticAngle * Math.PI) / 180;
  const x1 = Math.round(50 - 50 * Math.cos(rad));
  const y1 = Math.round(50 - 50 * Math.sin(rad));
  const x2 = Math.round(50 + 50 * Math.cos(rad));
  const y2 = Math.round(50 + 50 * Math.sin(rad));

  return (
    <div className="relative w-full aspect-[4/5] max-w-[420px] mx-auto flex items-center justify-center select-none overflow-hidden rounded-3xl bg-radial-[circle_at_center] from-[#FFFDF9] via-[#FAF3ED] to-[#F3E8E1] p-4 shadow-[inset_0_2px_12px_rgba(232,207,201,0.4)]">
      
      {/* Background Soft Studio Aura */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accentColor} 0%, transparent 65%)`
        }}
      />

      <svg
        viewBox="0 0 350 440"
        className="w-full h-full drop-shadow-[0_12px_28px_rgba(36,32,31,0.12)] transition-transform duration-500 hover:scale-[1.02]"
      >
        <defs>
          {/* Skin Gradients */}
          <linearGradient id="skinBaseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={skinHex} />
            <stop offset="70%" stopColor={skinHex} />
            <stop offset="100%" stopColor={shadowHex} />
          </linearGradient>

          <radialGradient id="palmShadow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={shadowHex} stopOpacity="0.18" />
            <stop offset="85%" stopColor={shadowHex} stopOpacity="0.4" />
            <stop offset="100%" stopColor={shadowHex} stopOpacity="0.6" />
          </radialGradient>

          {/* 9D Velvet Cat-Eye Magnetic Gradient */}
          <linearGradient id="magneticCatEye" x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`}>
            <stop offset="0%" stopColor={baseColor} />
            <stop offset="42%" stopColor={baseColor} />
            <stop offset="50%" stopColor="#FFF4E6" />
            <stop offset="53%" stopColor={accentColor} />
            <stop offset="60%" stopColor={baseColor} />
            <stop offset="100%" stopColor={baseColor} />
          </linearGradient>

          {/* Glazed Donut Pearlescent Gradient */}
          <linearGradient id="glazedPearlGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#FFF0F5" />
            <stop offset="50%" stopColor="#FDE2E8" />
            <stop offset="75%" stopColor="#E6F2FF" />
            <stop offset="100%" stopColor="#FFF5E6" />
          </linearGradient>

          {/* Liquid Chrome Gradient */}
          <linearGradient id="liquidChrome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="30%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>

          {/* Micro French Base */}
          <linearGradient id="frenchNudeBase" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F7DFD8" />
            <stop offset="70%" stopColor="#F2C7BA" />
            <stop offset="100%" stopColor="#E5B2A3" />
          </linearGradient>

          {/* Latte Agate Marble */}
          <linearGradient id="latteAgate" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3C2115" />
            <stop offset="35%" stopColor="#6A3B22" />
            <stop offset="50%" stopColor="#D49A6A" />
            <stop offset="65%" stopColor="#4A2A1A" />
            <stop offset="100%" stopColor="#25130A" />
          </linearGradient>

          {/* High Gloss Curvature Reflection */}
          <linearGradient id="nailGlossHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="95%" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>

          {/* Gold Rings */}
          <linearGradient id="goldJewelry" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE8A3" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#997A15" />
          </linearGradient>
        </defs>

        {/* ================= 1. HAND BASE SILHOUETTE & ANATOMY ================= */}
        <g id="hand-silhouette">
          {/* Main Palm & Wrist Extension */}
          <path
            d="
              M 115 440 
              C 112 370, 110 320, 114 270
              C 98 250, 78 220, 72 170
              C 68 140, 84 135, 96 150
              C 106 165, 118 195, 122 225
              C 126 185, 126 140, 127 100
              C 128 75, 148 74, 150 98
              C 152 130, 154 175, 157 215
              C 161 170, 172 110, 174 80
              C 176 56, 196 55, 198 78
              C 200 120, 201 165, 203 218
              C 207 175, 218 125, 222 100
              C 224 78, 242 78, 244 100
              C 245 130, 246 175, 247 228
              C 252 195, 262 155, 267 140
              C 272 122, 286 126, 284 145
              C 280 180, 275 220, 268 265
              C 260 315, 256 370, 252 440
              Z
            "
            fill="url(#skinBaseGradient)"
            stroke={shadowHex}
            strokeWidth="1.2"
          />

          {/* Palm Creases & Natural Muscle Contours */}
          <path
            d="M 135 270 Q 185 285 240 260"
            stroke={shadowHex}
            strokeWidth="1.2"
            strokeOpacity="0.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 140 295 Q 180 325 210 355"
            stroke={shadowHex}
            strokeWidth="1"
            strokeOpacity="0.35"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 115 230 Q 145 255 170 250"
            stroke={shadowHex}
            strokeWidth="0.9"
            strokeOpacity="0.3"
            fill="none"
            strokeLinecap="round"
          />

          {/* Knuckle Wrinkles on Fingers */}
          {/* Index Knuckle */}
          <path d="M 133 135 Q 140 137 147 135" stroke={shadowHex} strokeWidth="0.8" strokeOpacity="0.35" fill="none" />
          <path d="M 132 175 Q 141 177 150 175" stroke={shadowHex} strokeWidth="0.8" strokeOpacity="0.3" fill="none" />
          {/* Middle Knuckle */}
          <path d="M 180 120 Q 188 122 196 120" stroke={shadowHex} strokeWidth="0.8" strokeOpacity="0.35" fill="none" />
          <path d="M 179 165 Q 188 167 197 165" stroke={shadowHex} strokeWidth="0.8" strokeOpacity="0.3" fill="none" />
          {/* Ring Knuckle */}
          <path d="M 226 135 Q 234 137 242 135" stroke={shadowHex} strokeWidth="0.8" strokeOpacity="0.35" fill="none" />
          <path d="M 225 178 Q 234 180 243 178" stroke={shadowHex} strokeWidth="0.8" strokeOpacity="0.3" fill="none" />
          {/* Pinky Knuckle */}
          <path d="M 268 172 Q 275 174 282 172" stroke={shadowHex} strokeWidth="0.8" strokeOpacity="0.35" fill="none" />
        </g>

        {/* ================= 2. LUXURY GOLD JEWELRY ACCESSORIES ================= */}
        {showJewelry && (
          <g id="atelier-jewelry">
            {/* Croissant / Chunky Dome Ring on Index Lower Knuckle */}
            <g transform="translate(131, 185) rotate(-5)">
              <ellipse cx="9" cy="6" rx="11" ry="5.5" fill="url(#goldJewelry)" stroke="#8A6E10" strokeWidth="0.7" />
              <path d="M 1 6 Q 9 9 17 6" stroke="#FFFFFF" strokeWidth="0.9" fill="none" strokeOpacity="0.6" />
            </g>

            {/* Solitaire Thin Band on Ring Finger */}
            <g transform="translate(225, 188) rotate(5)">
              <rect x="0" y="3" width="18" height="3" rx="1.5" fill="url(#goldJewelry)" stroke="#8A6E10" strokeWidth="0.5" />
              {/* Petite Diamond Accent */}
              <polygon points="9,1 12,4 9,7 6,4" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="0.5" />
            </g>
          </g>
        )}

        {/* ================= 3. RENDERED NAILS ON ALL 5 FINGERTIPS ================= */}
        <g id="nails-rendered-group">
          {fingers.map((finger, idx) => {
            const nailPath = getNailPath(finger.width, lengthExtension, shape);
            
            // Choose fill styling based on finish
            let nailFill = baseColor;
            if (finishId === 'cat-eye') {
              nailFill = 'url(#magneticCatEye)';
            } else if (finishId === 'glazed') {
              nailFill = 'url(#glazedPearlGradient)';
            } else if (finishId === 'chrome-stars') {
              nailFill = 'url(#liquidChrome)';
            } else if (finishId === 'micro-french') {
              nailFill = 'url(#frenchNudeBase)';
            } else if (finishId === 'latte-swirl') {
              nailFill = 'url(#latteAgate)';
            }

            return (
              <g
                key={finger.name}
                transform={`translate(${finger.x}, ${finger.nailBedY}) rotate(${finger.rotation})`}
                className="transition-all duration-300"
              >
                {/* Nail Drop Shadow behind tip */}
                <path
                  d={nailPath}
                  fill="#000000"
                  opacity="0.2"
                  transform="translate(0, 3)"
                />

                {/* Main Nail Layer */}
                <path
                  d={nailPath}
                  fill={nailFill}
                  stroke="#FFFFFF"
                  strokeWidth="0.5"
                  strokeOpacity="0.6"
                />

                {/* --- ART OVERLAYS PER FINISH TYPE --- */}

                {/* Micro French Tip */}
                {finishId === 'micro-french' && (
                  <path
                    d={`M ${-finger.width * 0.45} ${-lengthExtension + 4} Q 0 ${-lengthExtension + 7} ${finger.width * 0.45} ${-lengthExtension + 4} L ${finger.width * 0.45} ${-lengthExtension} L ${-finger.width * 0.45} ${-lengthExtension} Z`}
                    fill="#FFFFFF"
                    stroke="#EAE5DE"
                    strokeWidth="0.3"
                  />
                )}

                {/* Silver Starburst Decals (Index & Ring Fingers) */}
                {finishId === 'chrome-stars' && (idx === 1 || idx === 3) && (
                  <g transform={`translate(0, ${-lengthExtension * 0.4}) scale(0.7)`}>
                    {/* 4-point Star */}
                    <path
                      d="M 0 -8 Q 0 0 8 0 Q 0 0 0 8 Q 0 0 -8 0 Q 0 0 0 -8 Z"
                      fill="#FFFFFF"
                    />
                    <circle cx="0" cy="0" r="1.5" fill="#1C1817" />
                  </g>
                )}

                {/* Balletcore 3D Ribbon Bow (on Ring & Thumb) */}
                {finishId === 'balletcore' && (idx === 0 || idx === 3) && (
                  <g transform={`translate(0, ${-lengthExtension * 0.3}) scale(0.65)`}>
                    {/* Bow Loop Left */}
                    <path d="M 0 0 C -6 -6, -9 0, 0 3 Z" fill="#FFFFFF" stroke="#E87588" strokeWidth="0.6" />
                    {/* Bow Loop Right */}
                    <path d="M 0 0 C 6 -6, 9 0, 0 3 Z" fill="#FFFFFF" stroke="#E87588" strokeWidth="0.6" />
                    {/* Center Knot Pearl */}
                    <circle cx="0" cy="1.5" r="2.2" fill="#FFF9F9" stroke="#E87588" strokeWidth="0.5" />
                    {/* Ribbons Tails */}
                    <path d="M -1 3 Q -4 10 -7 12" stroke="#FFFFFF" strokeWidth="1" fill="none" />
                    <path d="M 1 3 Q 4 10 7 12" stroke="#FFFFFF" strokeWidth="1" fill="none" />
                  </g>
                )}

                {/* Robin Egg Speckles */}
                {finishId === 'speckled-robin' && (
                  <g opacity="0.75" fill="#302636">
                    <circle cx="-3" cy="-4" r="0.8" />
                    <circle cx="2" cy="-8" r="1.1" />
                    <circle cx="-1" cy="4" r="0.9" />
                    <circle cx="4" cy="2" r="0.7" />
                    <circle cx="-4" cy="8" r="1.2" />
                    <circle cx="1" cy="9" r="0.6" />
                  </g>
                )}

                {/* High-Gloss Light Curved Sheen Reflection */}
                <path
                  d={nailPath}
                  fill="url(#nailGlossHighlight)"
                  pointerEvents="none"
                />

                {/* Cuticle Line Shadow for natural seamless embed */}
                <path
                  d={`M ${-finger.width * 0.44} 14 C ${-finger.width * 0.4} 21, ${finger.width * 0.4} 21, ${finger.width * 0.44} 14`}
                  stroke={shadowHex}
                  strokeWidth="1.2"
                  fill="none"
                  strokeOpacity="0.45"
                />
              </g>
            );
          })}
        </g>
      </svg>
      
      {/* Floating Interactive Lens Indicator */}
      <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-[#8C827E] uppercase border border-[#E8CFC9]/60 shadow-xs flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E87588] animate-pulse" />
        <span>LIVE ATELIER 3D VIEW</span>
      </div>

    </div>
  );
};
