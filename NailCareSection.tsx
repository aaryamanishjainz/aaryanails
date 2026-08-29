import React, { useState } from 'react';
import { Sparkles, Clock, CheckCircle2, XCircle, ChevronRight, Droplet, Sparkle, ShieldCheck, HeartHandshake, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAIL_CARE_STEPS } from '../data/nailData';

export const NailCareSection: React.FC = () => {
  const [activeStepId, setActiveStepId] = useState<string>('prep');

  const activeStep = NAIL_CARE_STEPS.find(s => s.id === activeStepId) || NAIL_CARE_STEPS[0];

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return Sparkles;
      case 'HeartHandshake': return HeartHandshake;
      case 'Droplet': return Droplet;
      case 'ShieldCheck': return ShieldCheck;
      case 'Sun': return Sun;
      default: return Sparkles;
    }
  };

  return (
    <section id="nail-care" className="py-24 sm:py-32 bg-[#F7EDE9]/30 border-b border-[#E8CFC9]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8CFC9] shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C89088]" />
            <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#4A4341]">
              SIMPLE RITUALS
            </span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24201F] leading-tight">
            NAIL CARE,
            <br />
            <span className="italic font-normal text-[#C89088]">MADE SIMPLE.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#8C827E] font-light">
            Everything you need to know — without making it complicated. Gentle rituals for resilient natural nails and long-lasting press-on beauty.
          </p>
        </div>

        {/* 5 Step Progress Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-12">
          {NAIL_CARE_STEPS.map((step) => {
            const isCurrent = activeStepId === step.id;
            const Icon = getStepIcon(step.iconName);

            return (
              <button
                key={step.id}
                id={`care-step-tab-${step.id}`}
                type="button"
                onClick={() => setActiveStepId(step.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                  isCurrent
                    ? 'bg-[#24201F] text-white border-[#24201F] shadow-lg -translate-y-1'
                    : 'bg-white text-[#4A4341] border-[#E8CFC9]/80 hover:border-[#C89088] hover:bg-[#FFFDF9]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono tracking-widest ${isCurrent ? 'text-[#E8CFC9]' : 'text-[#8C827E]'}`}>
                    STEP {step.stepNumber}
                  </span>
                  <Icon className={`w-4 h-4 ${isCurrent ? 'text-[#E8CFC9]' : 'text-[#C89088]'}`} />
                </div>

                <div>
                  <span className={`font-editorial text-xl font-normal block leading-tight ${isCurrent ? 'text-white' : 'text-[#24201F]'}`}>
                    {step.title}
                  </span>
                  <span className={`text-[10px] tracking-wider uppercase block mt-1 ${isCurrent ? 'text-white/70' : 'text-[#8C827E]'}`}>
                    {step.duration}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="bg-[#FFFDF9] rounded-3xl border border-[#E8CFC9] p-6 sm:p-10 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left: Step Image & Duration Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden shadow-md border border-[#E8CFC9] bg-[#F7EDE9]">
                <img
                  src={activeStep.image}
                  alt={activeStep.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute top-4 left-4 bg-[#24201F]/80 backdrop-blur-xs text-white px-3 py-1 rounded-full text-xs flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#E8CFC9]" />
                  <span>{activeStep.duration}</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#FFFDF9]/95 backdrop-blur-md p-3.5 rounded-xl border border-[#E8CFC9] shadow-xs">
                  <span className="text-[10px] font-semibold text-[#C89088] uppercase tracking-wider block">
                    Core Objective
                  </span>
                  <p className="text-xs text-[#24201F] font-light leading-snug">
                    {activeStep.summary}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Step Instructions & Dos / Don'ts */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-semibold text-[#C89088] uppercase tracking-[0.2em] block mb-1">
                  STEP {activeStep.stepNumber} RITUAL
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#24201F]">
                  {activeStep.title} — {activeStep.subtitle}
                </h3>
              </div>

              {/* Actionable Tips List */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8C827E]">
                  Actionable Steps
                </h4>
                <div className="space-y-2.5">
                  {activeStep.tips.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#F7EDE9]/40 border border-[#E8CFC9]/60">
                      <span className="w-5 h-5 rounded-full bg-[#C89088] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-[#24201F] leading-relaxed font-light">
                        {tip}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dos and Don'ts Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E8CFC9]/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-[#4A7C59]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Do</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#4A4341]">
                    {activeStep.doList.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#4A7C59]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E8CFC9]/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-[#B9474F]">
                    <XCircle className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Avoid</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#4A4341]">
                    {activeStep.dontList.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#B9474F]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
