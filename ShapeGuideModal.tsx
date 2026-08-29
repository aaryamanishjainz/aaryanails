import React, { useState } from 'react';
import { X, Sparkles, Ruler, CheckCircle2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAIL_SHAPES_INFO } from '../data/nailData';

interface ShapeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShapeGuideModal: React.FC<ShapeGuideModalProps> = ({ isOpen, onClose }) => {
  const [selectedShapeId, setSelectedShapeId] = useState<string>('almond');

  const selectedShape = NAIL_SHAPES_INFO.find(s => s.id === selectedShapeId) || NAIL_SHAPES_INFO[0];

  const sizingChart = [
    { size: 'XS (Extra Small)', thumb: '14mm', index: '10mm', middle: '11mm', ring: '10mm', pinky: '7mm' },
    { size: 'S (Small)', thumb: '15mm', index: '11mm', middle: '12mm', ring: '11mm', pinky: '8mm' },
    { size: 'M (Medium - Most Popular)', thumb: '16mm', index: '12mm', middle: '13mm', ring: '12mm', pinky: '9mm' },
    { size: 'L (Large)', thumb: '18mm', index: '13mm', middle: '14mm', ring: '13mm', pinky: '10mm' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="shape-guide-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#24201F]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            id="shape-guide-modal-content"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 260 }}
            className="bg-[#FFFDF9] border border-[#E8CFC9] rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              id="btn-close-shape-guide"
              type="button"
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full text-[#4A4341] hover:text-[#24201F] hover:bg-[#F7EDE9] transition-colors"
              aria-label="Close shape guide"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-2 mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7EDE9] text-[#C89088]">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#4A4341]">
                  THE ANATOMY OF SILHOUETTES
                </span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#24201F]">
                Nail Shape & Sizing Guide
              </h3>
              <p className="text-sm sm:text-base text-[#8C827E] font-light">
                Explore each silhouette to discover which cut complements your natural hand shape and daily lifestyle.
              </p>
            </div>

            {/* Shape Selector Tabs */}
            <div className="flex flex-wrap gap-2.5 mb-8 pb-4 border-b border-[#E8CFC9]/60">
              {NAIL_SHAPES_INFO.map((shape) => (
                <button
                  key={shape.id}
                  id={`btn-shape-tab-${shape.id}`}
                  type="button"
                  onClick={() => setSelectedShapeId(shape.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                    selectedShapeId === shape.id
                      ? 'bg-[#24201F] text-white shadow-sm'
                      : 'bg-[#F7EDE9] text-[#4A4341] hover:bg-[#E8CFC9]'
                  }`}
                >
                  {shape.name}
                </button>
              ))}
            </div>

            {/* Selected Shape Feature Card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#F7EDE9]/50 rounded-2xl p-6 sm:p-8 border border-[#E8CFC9] mb-10">
              
              {/* Silhouette SVG Visualization */}
              <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-[#FFFDF9] rounded-xl border border-[#E8CFC9]/70 shadow-xs">
                <div className="w-24 h-32 relative flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full stroke-[#C89088] fill-[#F6E3DF] stroke-[2.5]">
                    <path d={selectedShape.svgPath} />
                  </svg>
                </div>
                <span className="font-editorial text-2xl font-medium text-[#24201F] mt-3">
                  {selectedShape.name}
                </span>
                <span className="text-[11px] text-[#C89088] font-script-accent text-lg">
                  {selectedShape.subtitle}
                </span>
              </div>

              {/* Shape Details */}
              <div className="md:col-span-8 space-y-4">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C827E] mb-1">
                    Silhouette Character
                  </h4>
                  <p className="text-sm sm:text-base text-[#24201F] leading-relaxed font-light">
                    {selectedShape.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-3.5 bg-white rounded-xl border border-[#E8CFC9]/60">
                    <span className="text-[10px] uppercase font-semibold text-[#C89088] tracking-wider block mb-1">
                      Flattering For
                    </span>
                    <p className="text-xs text-[#4A4341] leading-relaxed">
                      {selectedShape.flatteringFor}
                    </p>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E8CFC9]/60">
                    <span className="text-[10px] uppercase font-semibold text-[#C89088] tracking-wider block mb-1">
                      Aesthetic Vibe
                    </span>
                    <p className="text-xs text-[#4A4341] leading-relaxed">
                      {selectedShape.vibe}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* How to Measure Natural Nails */}
            <div className="space-y-6 pt-4 border-t border-[#E8CFC9]/70">
              <div className="flex items-center gap-2 text-[#24201F]">
                <Ruler className="w-4 h-4 text-[#C89088]" />
                <h4 className="font-editorial text-2xl font-normal">
                  How to Measure for Perfect Sizing
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#4A4341]">
                <div className="p-4 bg-white rounded-xl border border-[#E8CFC9]/60 space-y-1.5">
                  <span className="font-semibold text-[#C89088] block text-sm">Step 1 — Tape</span>
                  <p className="leading-relaxed">Place a piece of clear adhesive tape across the widest part of your natural nail bed.</p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#E8CFC9]/60 space-y-1.5">
                  <span className="font-semibold text-[#C89088] block text-sm">Step 2 — Mark</span>
                  <p className="leading-relaxed">Use a fine-tip pen to mark the left and right sidewall edges on the tape.</p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#E8CFC9]/60 space-y-1.5">
                  <span className="font-semibold text-[#C89088] block text-sm">Step 3 — Measure</span>
                  <p className="leading-relaxed">Peel off the tape and measure the millimeters (mm) between lines with a ruler.</p>
                </div>
              </div>

              {/* Sizing Chart Table */}
              <div className="overflow-x-auto rounded-xl border border-[#E8CFC9] bg-white">
                <table className="w-full text-left text-xs text-[#4A4341]">
                  <thead className="bg-[#F7EDE9] text-[#24201F] font-semibold border-b border-[#E8CFC9]">
                    <tr>
                      <th className="p-3">Standard Size</th>
                      <th className="p-3">Thumb</th>
                      <th className="p-3">Index</th>
                      <th className="p-3">Middle</th>
                      <th className="p-3">Ring</th>
                      <th className="p-3">Pinky</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F7EDE9]">
                    {sizingChart.map((row) => (
                      <tr key={row.size} className="hover:bg-[#FFFDF9]">
                        <td className="p-3 font-medium text-[#24201F]">{row.size}</td>
                        <td className="p-3">{row.thumb}</td>
                        <td className="p-3">{row.index}</td>
                        <td className="p-3">{row.middle}</td>
                        <td className="p-3">{row.ring}</td>
                        <td className="p-3">{row.pinky}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal Footer Note */}
            <div className="mt-8 pt-4 text-center border-t border-[#E8CFC9]/50">
              <span className="text-xs text-[#8C827E]">Every Nailsbylove_ set includes 24–30 custom nail sizes to ensure an exact tailored fit for every hand.</span>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
