'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArrowRight, Compass, ShieldCheck, Sparkles, Feather } from 'lucide-react';

export default function Home() {
  const { modernTheme } = useTheme();

  // Get a few featured products (1 from each style to show variety)
  const featuredProducts = products.slice(0, 4);

  const artForms = [
    {
      name: 'Madhubani',
      region: 'Bihar',
      desc: 'Intricate double lines, hatching, and nature motifs representing abundance and union.',
      colorClass: 'from-amber-500/10 to-amber-600/5',
      accentColor: 'border-amber-500/40 text-amber-800'
    },
    {
      name: 'Warli',
      region: 'Maharashtra',
      desc: 'Sacred geometry of circles, triangles, and squares depicting tribal life and harvest.',
      colorClass: 'from-red-800/10 to-red-900/5',
      accentColor: 'border-red-800/40 text-red-900'
    },
    {
      name: 'Kalamkari',
      region: 'Andhra Pradesh',
      desc: 'Flowing natural curves, floral scrolls, and organic pigments sketched with bamboo pens.',
      colorClass: 'from-orange-800/10 to-orange-950/5',
      accentColor: 'border-orange-800/40 text-orange-900'
    },
    {
      name: 'Gond',
      region: 'Madhya Pradesh',
      desc: 'Repeating patterns of dots and scales conveying local animal spirits and folklore.',
      colorClass: 'from-emerald-800/10 to-emerald-950/5',
      accentColor: 'border-emerald-800/40 text-emerald-900'
    },
    {
      name: 'Tanjore',
      region: 'Tamil Nadu',
      desc: '3D gesso relief temple iconography layered with genuine gold leaf and rubies.',
      colorClass: 'from-yellow-500/10 to-yellow-600/5',
      accentColor: 'border-yellow-600/40 text-yellow-800'
    }
  ];

  const [currentSlide, setCurrentSlide] = React.useState(0);

  const slides = [
    {
      title: "Rooted in Bharat. Reimagined in Gold.",
      subtitle: "Introducing Wearable Heritage",
      description: "Each limited collection translates a distinct regional painting school—Madhubani, Warli, Kalamkari, Gond, and Tanjore—into hand-chiseled precious gold coordinates from the soil of Bharat.",
      tradImg: "/images/gehna_traditional_hero.jpg",
      modImg: "/images/gehna_modern_hero.jpg",
      link: "/shop",
      btnText: "Explore Collection"
    },
    {
      title: "The Hands of Jitwarpur to Jawhar",
      subtitle: "The Handcrafted Process",
      description: "We steer clear of sterile machine casting. Every leaf scroll, scale boundary, and tribal dancer figure is hand-engraved and enameled by certified master Indian goldsmiths.",
      tradImg: "/images/tanjore_pendant.webp",
      modImg: "/images/warli_cuff.webp",
      link: "/about",
      btnText: "Our Craft Process"
    },
    {
      title: "Limited Series Heirloom Coordinates",
      subtitle: "Artisan Partnership",
      description: "Limited to 50 runs worldwide. We partner directly with family guilds, ensuring a fixed 10% royalty from every retail purchase goes directly to rural designers, preserving our artistic soul.",
      tradImg: "/images/kalamkari_choker.webp",
      modImg: "/images/madhubani_earrings.webp",
      link: "/about",
      btnText: "Meet the Artisans"
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        
        {/* Dynamic Storytelling Hero Banner */}
        <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden py-16">
          
          {/* Background slider with AnimatePresence */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentSlide}-${modernTheme}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="relative w-full h-full"
              >
                <Image
                  src={modernTheme ? slides[currentSlide].modImg : slides[currentSlide].tradImg}
                  alt={slides[currentSlide].title}
                  fill
                  priority
                  className="object-cover object-center filter brightness-[0.85]"
                />
                <div className={`absolute inset-0 ${
                  modernTheme ? 'bg-[#0A0A0A]/85 backdrop-blur-[1.5px]' : 'bg-black/55'
                }`} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center flex-grow">
            
            {/* Visual Motif Icon / Bharat Watermark */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 0.8, y: 0 }}
              className="mb-4 flex flex-col items-center"
            >
              <span className={`text-[10px] tracking-[0.4em] uppercase block font-body font-bold mb-2 ${
                modernTheme ? 'text-neutral-700' : 'text-accent'
              }`}>
                BHARAT • भारत
              </span>
              {!modernTheme && (
                <div className="w-10 h-10 rounded-full border border-accent/40 flex items-center justify-center text-accent">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
              )}
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <span className={`text-[10px] tracking-[0.3em] uppercase block mb-3 font-body font-semibold ${
                  modernTheme ? 'text-[#E5A93B]' : 'text-accent'
                }`}>
                  {slides[currentSlide].subtitle}
                </span>

                <h1 className={`text-3xl sm:text-5xl md:text-6xl font-heading font-light tracking-wide leading-tight max-w-3xl ${
                  modernTheme ? 'text-white' : 'text-secondary'
                }`}>
                  {slides[currentSlide].title}
                </h1>

                <p className={`mt-6 text-xs sm:text-sm max-w-xl leading-relaxed font-body ${
                  modernTheme ? 'text-neutral-300' : 'text-secondary/85'
                }`}>
                  {slides[currentSlide].description}
                </p>

                <div className="mt-8">
                  <Link 
                    href={slides[currentSlide].link}
                    className={`px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 inline-block ${
                      modernTheme 
                        ? 'bg-white text-black hover:bg-[#E5A93B] hover:text-black rounded-none' 
                        : 'bg-accent text-primary border border-accent hover:bg-primary hover:text-secondary rounded-md shadow-lg shadow-accent/15'
                    }`}
                  >
                    {slides[currentSlide].btnText}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Timeline progress indicators */}
            <div className="flex justify-center gap-4 mt-12 z-20">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className="group flex flex-col items-center focus:outline-none cursor-pointer"
                >
                  <div className={`h-[3px] w-12 transition-all duration-300 relative overflow-hidden ${
                    modernTheme ? 'bg-neutral-800' : 'bg-white/20'
                  }`}>
                    {currentSlide === index && (
                      <motion.div
                        layoutId="activeBar"
                        initial={{ left: '-100%' }}
                        animate={{ left: '0%' }}
                        transition={{ duration: 7, ease: 'linear' }}
                        className={`absolute inset-0 ${
                          modernTheme ? 'bg-[#E5A93B]' : 'bg-accent'
                        }`}
                      />
                    )}
                  </div>
                  <span className={`text-[9px] font-body mt-2 tracking-wider ${
                    currentSlide === index
                      ? (modernTheme ? 'text-[#E5A93B] font-semibold' : 'text-accent font-semibold')
                      : 'text-neutral-500 hover:text-neutral-350'
                  }`}>
                    0{index + 1}
                  </span>
                </button>
              ))}
            </div>

          </div>

          {/* Bottom curve separator for Traditional theme */}
          {!modernTheme && (
            <div className="absolute bottom-0 inset-x-0 h-12 bg-[#FBF4E8] rounded-t-[50%] scale-x-110 pointer-events-none border-t border-accent/20" />
          )}
        </section>

        {/* Brand Values Block */}
        <section className={`py-16 transition-colors duration-500 ${
          modernTheme ? 'bg-[#121212] border-t border-b border-neutral-900' : 'bg-[#EFE3D0]/30'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
              <div className="p-6 flex flex-col md:flex-row items-center md:items-start gap-4">
                <div className={`p-3 rounded-full border ${modernTheme ? 'bg-neutral-950 text-[#E5A93B] border-neutral-800' : 'bg-primary/5 text-primary border-primary/20'}`}>
                  <Feather className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg">Hand-Chiseled Detailing</h3>
                  <p className={`mt-2 text-xs leading-relaxed font-body ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    We steer clear of sterile machine casting. Every leaf scroll, scale boundary, and stick boundary is hand-engraved by master goldsmiths.
                  </p>
                </div>
              </div>
              <div className="p-6 flex flex-col md:flex-row items-center md:items-start gap-4">
                <div className={`p-3 rounded-full border ${modernTheme ? 'bg-neutral-950 text-[#E5A93B] border-neutral-800' : 'bg-primary/5 text-primary border-primary/20'}`}>
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg">Authentic Sourcing</h3>
                  <p className={`mt-2 text-xs leading-relaxed font-body ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    We partner with national craft councils to source motifs directly from ancestral clusters, ensuring full attribution and royalties to rural artists.
                  </p>
                </div>
              </div>
              <div className="p-6 flex flex-col md:flex-row items-center md:items-start gap-4">
                <div className={`p-3 rounded-full border ${modernTheme ? 'bg-neutral-950 text-[#E5A93B] border-neutral-800' : 'bg-primary/5 text-primary border-primary/20'}`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg">Limited Edition Heritage</h3>
                  <p className={`mt-2 text-xs leading-relaxed font-body ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    Each design is logged and limited to a run of 50 serialized items worldwide to preserve exclusivity and heirloom worth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Art Form Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] tracking-widest uppercase text-neutral-400 font-body block mb-2">Heritage Categories</span>
            <h2 className="text-3xl sm:text-4xl font-heading tracking-wide">Shop by Folk Art Form</h2>
            <p className="mt-3 text-xs text-neutral-500 leading-relaxed font-body">
              Every jewelry piece belongs to a dedicated lineage. Select a style to view its collection and understand its regional origin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {artForms.map((art) => (
              <Link
                key={art.name}
                href={`/shop?style=${art.name}`}
                className={`group border relative p-6 flex flex-col justify-between aspect-[3/4] transition-all duration-500 overflow-hidden ${
                  modernTheme
                    ? 'bg-[#121212] border-neutral-900 rounded-none hover:bg-neutral-950 hover:border-[#E5A93B]/45 hover:text-white'
                    : 'bg-[#FDFBF7] border-amber-900/10 rounded-lg hover:border-accent/40 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Subtle traditional texture in card */}
                {!modernTheme && (
                  <div className="absolute inset-0 traditional-texture pointer-events-none group-hover:opacity-10 transition-opacity" />
                )}

                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-[10px] tracking-widest uppercase border px-2 py-0.5 rounded-full ${
                      modernTheme ? 'border-neutral-800 text-neutral-400 group-hover:text-[#E5A93B] group-hover:border-[#E5A93B]/40' : art.accentColor
                    }`}>
                      {art.region}
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold tracking-wide group-hover:text-[#E5A93B] transition-colors">
                    {art.name}
                  </h3>
                  <p className="mt-3 text-xs text-neutral-400 leading-relaxed font-body group-hover:text-neutral-300">
                    {art.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest group-hover:translate-x-2 transition-transform mt-8">
                  <span>Explore Art</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className={`py-20 transition-colors duration-500 ${
          modernTheme ? 'bg-[#0A0A0A]' : 'bg-[#FBF4E8]'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-12 text-center sm:text-left gap-4">
              <div>
                <span className="text-[10px] tracking-widest uppercase text-neutral-455 font-body block mb-2">Curated Highlights</span>
                <h2 className="text-3xl font-heading tracking-wide">The Heirloom Gallery</h2>
              </div>
              <Link 
                href="/shop"
                className={`text-xs uppercase tracking-widest font-semibold flex items-center gap-2 group ${
                  modernTheme ? 'text-white hover:text-[#E5A93B]' : 'text-primary hover:text-accent'
                }`}
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Brand Story Teaser */}
        <section className="relative py-24 overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="text-[10px] tracking-[0.25em] uppercase text-accent font-body block mb-4">Our Narrative Creed</span>
            <h2 className="text-3xl sm:text-4xl font-heading tracking-wide mb-6">A Legacy of Adornment</h2>
            <blockquote className={`text-base sm:text-lg italic font-serif leading-relaxed mb-8 ${
              modernTheme ? 'text-neutral-300' : 'text-primary/90'
            }`}>
              &ldquo;Gehna was founded not to replicate old patterns, but to ensure that the delicate lines painted on Jitwarpur mud walls or block-printed with indigo are kept alive on fine 22-karat gold. We build jewelry that honors the hands that drew the stories first.&rdquo;
            </blockquote>
            <p className="text-xs text-neutral-400 max-w-xl mx-auto leading-relaxed font-body mb-8">
              Every year, we establish rural craft camps in partner districts. Our design coordinates are fine-tuned alongside local traditional artists to make sure each earring, necklace, and ring carries the specific, uncompromised spiritual weight of its origins.
            </p>
            <Link
              href="/about"
              className={`inline-block px-8 py-3.5 text-xs font-semibold tracking-widest uppercase transition-all ${
                modernTheme
                  ? 'bg-white text-black hover:bg-[#E5A93B] hover:text-black rounded-none'
                  : 'bg-primary text-secondary border border-accent/20 hover:bg-accent hover:text-primary rounded-md'
              }`}
            >
              Read Gehna Chronicles
            </Link>
          </div>
          {/* Decorative mandala backdrop for traditional theme */}
          {!modernTheme && (
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none scale-125 select-none">
              <svg viewBox="0 0 100 100" className="w-96 h-96" fill="none" stroke="currentColor">
                <circle cx="50" cy="50" r="40" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="30" strokeWidth="0.5" strokeDasharray="2,2" />
                <circle cx="50" cy="50" r="20" strokeWidth="0.5" />
                <path d="M50 10 L50 90 M10 50 L90 50 M22 22 L78 78 M22 78 L78 22" strokeWidth="0.25" />
              </svg>
            </div>
          )}
        </section>

      </main>
      <Footer />
    </>
  );
}
