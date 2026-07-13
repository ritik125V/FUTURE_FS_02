'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { artisans } from '@/data/artisans';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Star, ShieldCheck, Heart, Sparkles, Users } from 'lucide-react';

export default function About() {
  const { modernTheme } = useTheme();


  // Page classes
  const pageBgClass = modernTheme ? 'bg-[#0A0A0A] text-white' : 'bg-[#FBF4E8]';
  const textMutedClass = modernTheme ? 'text-neutral-450' : 'text-neutral-800/80';
  
  const accentCardStyle = modernTheme
    ? 'bg-[#121212] border border-neutral-900 rounded-none p-6 text-white'
    : 'bg-[#FDFBF7] border border-amber-900/10 rounded-lg p-6 shadow-sm relative overflow-hidden';

  const spotlightHeaderStyle = modernTheme
    ? 'text-white font-heading font-medium text-lg border-b border-neutral-900 pb-2 mb-3'
    : 'text-primary font-heading font-bold text-xl border-b border-accent/20 pb-2 mb-3';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${pageBgClass}`}>
      <Navbar />
      
      <main className="flex-grow">
        
        {/* About Header */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-body font-semibold block mb-4">The Chronicles</span>
          <h1 className="text-4xl sm:text-5xl font-heading tracking-wide max-w-3xl mx-auto leading-tight">
            Preserving India&apos;s Regional Folk Lore Through Wearable Art
          </h1>
          <p className="mt-6 text-sm max-w-xl mx-auto leading-relaxed text-neutral-500 font-body">
            Gehna was born out of a simple question: How can India&apos;s oldest regional painting schools survive in the 21st century without being reduced to cheap museum souvenirs?
          </p>
        </section>

        {/* Brand Founding Narrative Section */}
        <section className="py-16 border-t border-b border-neutral-200/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Column 1: Graphic Vector representing craftsmanship */}
            <div className={`relative aspect-square flex items-center justify-center p-12 rounded-lg border ${
              modernTheme ? 'bg-neutral-900 border-neutral-800 rounded-none' : 'bg-[#F4ECE1] border-amber-900/15'
            }`}>
              <svg viewBox="0 0 100 100" className="w-48 h-48 opacity-80" fill="none" stroke="currentColor">
                <circle cx="50" cy="50" r="44" strokeWidth="1" />
                <circle cx="50" cy="50" r="38" strokeWidth="0.5" strokeDasharray="3,3" />
                <path d="M50 12 C30 25, 20 40, 20 50 C20 60, 30 75, 50 88 C70 75, 80 60, 80 50 C80 40, 70 25, 50 12 Z" strokeWidth="1.5" />
                <circle cx="50" cy="50" r="8" fill="#C9971B" />
                <path d="M50 6 L50 94 M6 50 L94 50" strokeWidth="0.25" />
              </svg>
              {!modernTheme && <div className="absolute inset-0 traditional-texture pointer-events-none" />}
            </div>

            {/* Column 2: Text Story */}
            <div className="space-y-6">
              <h2 className={`text-2xl font-heading tracking-wide ${modernTheme ? 'text-[#E5A93B]' : 'text-[#B4552F]'}`}>A Bridge Across Eras</h2>
              <div className={`text-xs space-y-4 leading-relaxed font-body ${textMutedClass}`}>
                <p>
                  India&apos;s regional painting lineages have historically served as sacred chronicles of life. From the double-line peacock paintings of Jitwarpur to the geometric stick figures drawn by the Warlis of Western Maharashtra, each strokes carries spiritual coordinates.
                </p>
                <p>
                  But as plaster gives way to brick and ancestral villages adapt to digital layouts, these practices risk fading. Gehna bridges this gap. We partner directly with master artisans to translate these complex visual symbols into gold alloys, rubies, and precious enamelling (Meenakari).
                </p>
                <p>
                  This is not transient ethnic costume wear. This is elevated luxury craftsmanship. When you wear a Gehna piece, you are literally wearing a piece of certified national history.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Mission & Values Grid */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-heading tracking-wide">Our Sacred Tenets</h2>
            <p className="mt-2 text-xs text-neutral-500 font-body">We maintain three foundational principles in our creation workflow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={accentCardStyle}>
              <div className="flex items-center gap-3 mb-4">
                <Star className="w-5 h-5 text-accent" />
                <h3 className="font-heading font-semibold text-lg">Artisan Attribution</h3>
              </div>
              <p className={`text-xs leading-relaxed font-body ${modernTheme ? 'text-neutral-450' : 'text-neutral-500'}`}>
                We believe in full visual credit. Every piece is packaged alongside an educational card profiling the specific master artist and the geographical origin of the art form, detailing the family history of the design.
              </p>
            </div>
            
            <div className={accentCardStyle}>
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <h3 className="font-heading font-semibold text-lg">Fair Royalties</h3>
              </div>
              <p className={`text-xs leading-relaxed font-body ${modernTheme ? 'text-neutral-450' : 'text-neutral-500'}`}>
                Beyond standard material costs, a fixed 10% royalty from the retail price of every single piece of jewelry sold goes directly to the design clusters and family guilds responsible for the motifs.
              </p>
            </div>

            <div className={accentCardStyle}>
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-5 h-5 text-accent" />
                <h3 className="font-heading font-semibold text-lg">Zero Mass Casting</h3>
              </div>
              <p className={`text-xs leading-relaxed font-body ${modernTheme ? 'text-neutral-450' : 'text-neutral-500'}`}>
                Mass production kills character. We restrict our catalog runs. Every single piece is chiseled by hand, making sure no two items are mathematically identical, maintaining individual soul.
              </p>
            </div>
          </div>
        </section>

        {/* Artisan Spotlight Section */}
        <section className={`py-20 transition-colors duration-500 ${
          modernTheme ? 'bg-[#0E0E0E]' : 'bg-[#EFE3D0]/20'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] tracking-widest uppercase text-neutral-450 font-body block mb-2">Our Partnerships</span>
              <h2 className="text-3xl font-heading tracking-wide">Artisan Spotlight</h2>
              <p className="mt-2 text-xs text-neutral-500 font-body leading-relaxed">
                Meet the master designers and co-operatives that author the lines of Gehna.
              </p>
            </div>

            {/* Grid of Artisan Profiles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {artisans.map((artisan) => (
                <div 
                  key={artisan.id}
                  className={`p-6 border flex flex-col justify-between transition-all duration-500 ${
                    modernTheme
                      ? 'bg-[#121212] border-neutral-900 rounded-none'
                      : 'bg-[#FDFBF7] border-amber-900/10 rounded-lg shadow-sm'
                  }`}
                >
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#E5A93B] font-semibold font-body block mb-1">
                      {artisan.artStyle} • {artisan.region}
                    </span>
                    <h3 className={spotlightHeaderStyle}>
                      {artisan.name}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-[#B4552F] font-semibold mb-4">
                      <span>Lead: {artisan.leadArtisan}</span>
                    </div>
                    <p className={`text-xs leading-relaxed font-body mb-6 ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {artisan.story}
                    </p>
                  </div>

                  <div className={`border-t pt-4 mt-4 flex items-center justify-between text-xs font-body ${
                    modernTheme ? 'border-neutral-900' : 'border-amber-900/10'
                  }`}>
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>Cluster Reach:</span>
                    </span>
                    <span className="font-semibold text-accent">{artisan.impactFamilies} Artisan Families</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Narrative Statistics / Milestones */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-semibold text-accent">5+</div>
              <div className="text-[10px] uppercase tracking-wider text-neutral-400 font-body mt-2">Regional Traditions Saved</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-semibold text-accent">460+</div>
              <div className="text-[10px] uppercase tracking-wider text-neutral-400 font-body mt-2">Artisans Impacted</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-semibold text-accent">22kt</div>
              <div className="text-[10px] uppercase tracking-wider text-neutral-400 font-body mt-2">Authentic Gold Purity</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-heading font-semibold text-accent">50</div>
              <div className="text-[10px] uppercase tracking-wider text-neutral-400 font-body mt-2">Limited Run Serialized Coordinates</div>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}
