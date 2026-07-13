'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

const STORY_STEPS = [
  {
    title: "TRACING ANCESTRAL LINES",
    style: "Madhubani",
    region: "Mithila, Bihar",
    story: "From the mud-plastered walls of Mithila, our master artisans sketch intricate double-line motifs symbolizing prosperity and nature. Each brushstroke is preserved in 22kt gold coordinates.",
    svg: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-[#E5A93B] drop-shadow-[0_0_15px_rgba(229,169,59,0.3)]" fill="none">
        <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1" strokeDasharray="2,2" className="animate-spin-slow" />
        <path d="M50 20 C60 15, 75 25, 70 45 C65 60, 55 70, 50 85 C45 70, 35 60, 30 45 C25 25, 40 15, 50 20 Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M50 25 C56 20, 68 28, 65 42 C61 54, 53 62, 50 75 C47 62, 39 54, 35 42 C32 28, 44 20, 50 25 Z" stroke="#FAFAFA" strokeWidth="1" />
        <circle cx="50" cy="35" r="4" fill="currentColor" />
        <circle cx="50" cy="35" r="2" fill="#000" />
        <rect x="5" y="5" width="90" height="90" stroke="currentColor" strokeWidth="1" />
        <rect x="8" y="8" width="84" height="84" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3" />
      </svg>
    )
  },
  {
    title: "CHISELING SACRED GEOMETRY",
    style: "Warli",
    region: "Jawhar, Maharashtra",
    story: "Honoring the harvest and the cosmic circle. Our goldsmiths hand-carve the traditional Warli circles, triangles, and squares, representing the harmony between humanity and soil.",
    svg: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-[#E5A93B] drop-shadow-[0_0_15px_rgba(229,169,59,0.3)]" fill="none">
        <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1" />
        <circle cx="50" cy="50" r="32" stroke="#FAFAFA" strokeWidth="0.5" strokeDasharray="4,4" className="animate-spin-slow" />
        {/* Dancer 1 */}
        <circle cx="34" cy="50" r="3.5" fill="currentColor" />
        <path d="M34 53.5 L34 60.5 L28 66.5 M34 60.5 L40 66.5 M31 56.5 L37 56.5" stroke="currentColor" strokeWidth="1.5" />
        {/* Dancer 2 */}
        <circle cx="50" cy="34" r="3.5" fill="#FAFAFA" />
        <path d="M50 37.5 L50 44.5 L43 38.5 M50 44.5 L57 38.5 M46 41.5 L54 41.5" stroke="#FAFAFA" strokeWidth="1.5" />
        {/* Dancer 3 */}
        <circle cx="66" cy="50" r="3.5" fill="currentColor" />
        <path d="M66 53.5 L66 60.5 L60 66.5 M66 60.5 L72 66.5 M63 56.5 L69 56.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 75 L85 75" stroke="currentColor" strokeWidth="1" />
        <rect x="5" y="5" width="90" height="90" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
  {
    title: "SKETCHING ORGANIC CURVES",
    style: "Kalamkari",
    region: "Srikalahasti, Andhra Pradesh",
    story: "Inspired by the pen-crafted temple scrolls. Natural floral sweeps and flowing lines are carefully chiseled onto sheet gold, preserving ancient folklore on luxury coordinates.",
    svg: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-[#E5A93B] drop-shadow-[0_0_15px_rgba(229,169,59,0.3)]" fill="none">
        <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="1.5" />
        <path d="M50 15 C38 25, 30 35, 30 50 C30 65, 38 75, 50 85 C62 75, 70 65, 70 50 C70 35, 62 25, 50 15 Z" stroke="currentColor" strokeWidth="1" />
        <path d="M15 50 C25 38, 35 30, 50 30 C65 30, 75 35, 85 50 C75 62, 65 70, 50 70 C35 70, 25 62, 15 50 Z" stroke="#FAFAFA" strokeWidth="1" />
        <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="1" />
        <circle cx="50" cy="50" r="5" fill="currentColor" />
        <rect x="5" y="5" width="90" height="90" rx="4" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
  {
    title: "ENGRAVING SPIRITUAL TEXTURES",
    style: "Gond",
    region: "Mandla, Madhya Pradesh",
    story: "Connecting with the forest spirits. The distinctive Gond dots and stippling represent nature's rhythm, painstakingly hand-punched onto gold to catch light elegantly.",
    svg: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-[#E5A93B] drop-shadow-[0_0_15px_rgba(229,169,59,0.3)]" fill="none">
        <path d="M20 70 C25 50, 45 40, 65 45 C75 48, 80 60, 80 75" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M45 40 C48 30, 58 20, 68 22 M55 35 C58 28, 68 25, 75 28" stroke="#FAFAFA" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="50" cy="53" r="1.5" fill="currentColor" />
        <circle cx="45" cy="58" r="1.5" fill="currentColor" />
        <circle cx="55" cy="58" r="1.5" fill="currentColor" />
        <circle cx="40" cy="63" r="1.5" fill="currentColor" />
        <circle cx="60" cy="63" r="1.5" fill="currentColor" />
        <circle cx="50" cy="63" r="1.5" fill="#FAFAFA" />
        <circle cx="45" cy="68" r="1.5" fill="#FAFAFA" />
        <circle cx="55" cy="68" r="1.5" fill="#FAFAFA" />
        <rect x="5" y="5" width="90" height="90" stroke="currentColor" strokeWidth="1" strokeDasharray="4,4" />
      </svg>
    )
  },
  {
    title: "GILDING THE ROYAL HEIRLOOM",
    style: "Tanjore",
    region: "Thanjavur, Tamil Nadu",
    story: "The final touch of divinity. Layering genuine 22-karat gold leaf and setting hand-cut ruby stones, recreating the 3D relief temple grandeur of historical art collections.",
    svg: (
      <svg viewBox="0 0 100 100" className="w-48 h-48 text-[#E5A93B] drop-shadow-[0_0_15px_rgba(229,169,59,0.3)]" fill="none">
        <path d="M15 85 L15 45 C15 22, 85 22, 85 45 L85 85" stroke="currentColor" strokeWidth="2.5" />
        <path d="M22 85 L22 47 C22 28, 78 28, 78 47 L78 85" stroke="#FAFAFA" strokeWidth="1.5" />
        <circle cx="50" cy="48" r="12" stroke="#FAFAFA" strokeWidth="2" />
        <circle cx="50" cy="48" r="6" fill="currentColor" />
        <circle cx="32" cy="35" r="3.5" fill="currentColor" />
        <circle cx="68" cy="35" r="3.5" fill="currentColor" />
        <rect x="7" y="7" width="86" height="86" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  }
];

export const BeautifulLoader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    // 1 second total. Increase progress by 1 every 10ms (100 * 10ms = 1000ms)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          onComplete(); // Transition immediately upon completion
          return 100;
        }
        const nextProgress = prev + 1;
        
        // Slide changes every 20% progress (200ms per slide)
        const nextSlide = Math.min(Math.floor(nextProgress / 20), STORY_STEPS.length - 1);
        setCurrentSlideIndex(nextSlide);
        
        return nextProgress;
      });
    }, 10);

    return () => clearInterval(interval);
  }, [onComplete]);

  const activeSlide = STORY_STEPS[currentSlideIndex];

  return (
    <div className="fixed inset-0 z-100 flex flex-col justify-between bg-[#070707] text-[#E5E5E5] font-body overflow-hidden">
      
      {/* Decorative Gold particles backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[10%] left-[20%] w-[300px] h-[300px] rounded-full bg-[#E5A93B]/5 blur-[80px] animate-gold-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#E5A93B]/3 blur-[100px] animate-gold-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Subtle grid vector */}
        <div className="absolute inset-0 modern-grid-bg opacity-40" />
      </div>

      {/* Top Bar: Brand & Accent */}
      <div className="relative z-10 px-8 py-8 md:px-16 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-heading text-xl tracking-[0.2em] font-light text-white uppercase">GEHNA</span>
          <span className="text-[9px] tracking-[0.3em] font-medium text-[#E5A93B] uppercase">गहना • WEAR THE HERITAGE</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-[#E5A93B]" />
          <span className="text-[9px] font-semibold tracking-widest text-[#E5A93B] uppercase">CINEMATIC INTRO</span>
        </div>
      </div>

      {/* Main Content Area: Slides & SVGs */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 max-w-4xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlideIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            {/* SVG Motif Graphic */}
            <div className="mb-10 w-48 h-48 flex items-center justify-center">
              {activeSlide.svg}
            </div>

            {/* Folk Art Detail Badges */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#E5A93B] px-3 py-1 border border-[#E5A93B]/25">
                {activeSlide.style}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-neutral-400">
                {activeSlide.region}
              </span>
            </div>

            {/* Storytelling Title */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-heading font-light tracking-[0.2em] text-white uppercase mb-4 max-w-2xl leading-relaxed">
              {activeSlide.title}
            </h2>

            {/* Paragraph Narrative */}
            <p className="text-xs text-neutral-400 leading-relaxed font-body max-w-xl">
              {activeSlide.story}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Area: Controls & Progress */}
      <div className="relative z-10 px-8 py-8 md:px-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/5 bg-[#090909]/40 backdrop-blur-sm">
        
        {/* Progress percent & slide indices */}
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-4">
            <span className="text-4xl md:text-5xl font-heading font-light text-white tracking-tighter">
              {progress}<span className="text-lg text-[#E5A93B] font-body">%</span>
            </span>
            <span className="text-[10px] tracking-widest text-neutral-500 uppercase">
              Phase 0{currentSlideIndex + 1} of 05
            </span>
          </div>
          <span className="text-[10px] tracking-wider text-neutral-400 italic">
            Preparing regional 22kt art pieces...
          </span>
        </div>

        {/* Skip button */}
        <button
          onClick={onComplete}
          className="group px-6 py-2.5 bg-[#E5A93B] text-black font-semibold text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 rounded-none shadow-lg shadow-[#E5A93B]/10 self-start md:self-end cursor-pointer"
        >
          Skip Intro
        </button>

        {/* Linear progress bar spanning across bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
          <div 
            className="h-full bg-gradient-to-r from-[#E5A93B] to-[#ffcf67] transition-all duration-300 relative shadow-[0_0_8px_#E5A93B]"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
          </div>
        </div>

      </div>

    </div>
  );
};

export default BeautifulLoader;
