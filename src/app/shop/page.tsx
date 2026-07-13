'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { products, Product } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useTheme } from '@/context/ThemeContext';
import { SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';

function ShopContent() {
  const { modernTheme } = useTheme();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read URL search params
  const initialStyle = searchParams.get('style') || 'All';
  const initialCategory = searchParams.get('category') || 'All';
  const initialGender = searchParams.get('gender') || 'All';

  // Filters State
  const [selectedStyle, setSelectedStyle] = useState(initialStyle);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedGender, setSelectedGender] = useState(initialGender);
  const [sortBy, setSortBy] = useState('featured');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state with URL parameter changes
  useEffect(() => {
    setSelectedStyle(searchParams.get('style') || 'All');
    setSelectedCategory(searchParams.get('category') || 'All');
    setSelectedGender(searchParams.get('gender') || 'All');
  }, [searchParams]);

  // Handle filter changes and update URL/state
  const updateFilters = (style: string, category: string, gender: string) => {
    const params = new URLSearchParams();
    if (style !== 'All') params.set('style', style);
    if (category !== 'All') params.set('category', category);
    if (gender !== 'All') params.set('gender', gender);
    
    router.push(`/shop?${params.toString()}`);
    setSelectedStyle(style);
    setSelectedCategory(category);
    setSelectedGender(gender);
  };

  // Perform client-side filter and sorting logic
  useEffect(() => {
    let result = [...products];

    // Filter by Art Style
    if (selectedStyle !== 'All') {
      result = result.filter(p => p.artStyle === selectedStyle);
    }

    // Filter by Jewelry Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Gender
    if (selectedGender !== 'All') {
      result = result.filter(p => p.gender === selectedGender || p.gender === 'Gender-Neutral');
    }

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'alphabetical') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(result);
  }, [selectedStyle, selectedCategory, selectedGender, sortBy]);

  const artStyles = ['All', 'Madhubani', 'Warli', 'Kalamkari', 'Gond', 'Tanjore'];
  const categories = ['All', 'Haar', 'Drops', 'Kada', 'Headpiece', 'Anklet', 'Waist Sash', 'Chain', 'Ring', 'Nose Accent', 'Choker'];
  const genders = ['All', 'Women', 'Men', 'Gender-Neutral'];

  // Theme styling overrides
  const pageBgClass = modernTheme ? 'bg-[#0A0A0A] text-white' : 'bg-[#FBF4E8]';
  const sidebarClass = modernTheme 
    ? 'bg-[#121212] border border-neutral-900 rounded-none text-white' 
    : 'bg-[#FDFBF7] border border-amber-900/10 rounded-lg shadow-sm';

  const filterHeadingClass = modernTheme
    ? 'text-xs font-semibold tracking-widest uppercase text-white font-heading mb-4 border-b border-neutral-800 pb-2'
    : 'text-xs font-bold tracking-widest uppercase text-primary font-heading mb-4 border-b border-accent/20 pb-2';

  const buttonActiveStyle = modernTheme
    ? 'bg-[#E5A93B] text-black font-semibold rounded-none border border-[#E5A93B]'
    : 'bg-primary text-secondary font-semibold rounded-md border border-accent/20';

  const buttonInactiveStyle = modernTheme
    ? 'text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-none'
    : 'text-[#2B1B14] hover:text-accent hover:bg-amber-900/5 rounded-md';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${pageBgClass}`}>
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Collection Page Header */}
        <div className="border-b border-neutral-200/60 pb-8 mb-10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-heading tracking-wide">
              {selectedStyle === 'All' ? 'The Craft Heritage Catalogue' : `${selectedStyle} Collection`}
            </h1>
            <p className="mt-2 text-xs text-neutral-500 font-body max-w-2xl leading-relaxed">
              Explore limited series designs translating ancestral motifs into 22-karat gold coordinates. Hand-chiselled and certified for origin.
            </p>
          </div>
          
          {/* Sorting / Filter Controls */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
            <button
              onClick={() => setShowMobileFilters(true)}
              className={`md:hidden flex items-center gap-2 px-4 py-2 border text-xs tracking-wider uppercase font-semibold ${
                modernTheme ? 'border-neutral-900 rounded-none bg-[#121212] text-white hover:border-[#E5A93B]/40' : 'border-accent/30 rounded-md bg-[#FDFBF7]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`text-xs p-2.5 focus:outline-none ${
                  modernTheme 
                    ? 'border border-neutral-900 rounded-none bg-[#121212] text-white focus:border-[#E5A93B]' 
                    : 'border border-accent/20 rounded-md bg-[#FDFBF7] text-[#2B1B14]'
                }`}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="alphabetical">Alphabetical: A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Dual Layout: Sidebar Filters + Product Cards Grid */}
        <div className="flex gap-8 relative">
          
          {/* Desktop Left Sidebar Filters */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className={`p-6 sticky top-28 ${sidebarClass}`}>
              
              <div className="mb-8">
                <h3 className={filterHeadingClass}>Regional Art Form</h3>
                <div className="flex flex-col gap-1.5">
                  {artStyles.map((style) => (
                    <button
                      key={style}
                      onClick={() => updateFilters(style, selectedCategory, selectedGender)}
                      className={`text-left text-xs px-3 py-2 transition-all ${
                        selectedStyle === style ? buttonActiveStyle : buttonInactiveStyle
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Jewelry Category Filter */}
              <div className="mb-8">
                <h3 className={filterHeadingClass}>Jewelry Category</h3>
                <div className="flex flex-col gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateFilters(selectedStyle, cat, selectedGender)}
                      className={`text-left text-xs px-3 py-2 transition-all ${
                        selectedCategory === cat ? buttonActiveStyle : buttonInactiveStyle
                      }`}
                    >
                      {cat === 'All' ? 'All Jewelry' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gender Alignment Filter */}
              <div>
                <h3 className={filterHeadingClass}>Gender Inclusivity</h3>
                <div className="flex flex-col gap-1.5">
                  {genders.map((gen) => (
                    <button
                      key={gen}
                      onClick={() => updateFilters(selectedStyle, selectedCategory, gen)}
                      className={`text-left text-xs px-3 py-2 transition-all ${
                        selectedGender === gen ? buttonActiveStyle : buttonInactiveStyle
                      }`}
                    >
                      {gen === 'All' ? 'All Adornments' : gen}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Right Product Grid */}
          <div className="flex-grow">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-neutral-300 rounded-lg">
                <p className="text-sm text-neutral-400 font-body">No jewelry coordinates found matching the active criteria.</p>
                <button
                  onClick={() => updateFilters('All', 'All', 'All')}
                  className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent border-b border-accent pb-0.5"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Mobile Drawer Slide-out Filters */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-black/55 backdrop-blur-sm">
          <div className={`ml-auto w-80 max-w-full h-full flex flex-col justify-between p-6 transition-colors duration-500 overflow-y-auto ${
            modernTheme ? 'bg-[#0E0E0E] border-l border-neutral-900 text-white' : 'bg-[#FBF4E8]'
          }`}>
            <div>
              <div className="flex items-center justify-between border-b pb-4 mb-6 border-neutral-800">
                <span className="font-heading font-semibold text-base uppercase tracking-wider">Catalogue Filters</span>
                <button onClick={() => setShowMobileFilters(false)} className="text-neutral-450 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Art Styles for Mobile */}
              <div className="mb-6">
                <h3 className={filterHeadingClass}>Regional Art Form</h3>
                <div className="grid grid-cols-2 gap-2">
                  {artStyles.map((style) => (
                    <button
                      key={style}
                      onClick={() => {
                        updateFilters(style, selectedCategory, selectedGender);
                        setShowMobileFilters(false);
                      }}
                      className={`text-center text-xs py-2 px-3 transition-all border ${
                        selectedStyle === style 
                          ? (modernTheme ? 'bg-[#E5A93B] border-[#E5A93B] text-black font-semibold' : 'bg-primary border-primary text-secondary')
                          : (modernTheme ? 'border-neutral-800 text-neutral-400 bg-neutral-900' : 'border-neutral-250 text-neutral-500')
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories for Mobile */}
              <div className="mb-6">
                <h3 className={filterHeadingClass}>Jewelry Category</h3>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        updateFilters(selectedStyle, cat, selectedGender);
                        setShowMobileFilters(false);
                      }}
                      className={`text-center text-xs py-2 px-3 transition-all border ${
                        selectedCategory === cat 
                          ? (modernTheme ? 'bg-[#E5A93B] border-[#E5A93B] text-black font-semibold' : 'bg-primary border-primary text-secondary')
                          : (modernTheme ? 'border-neutral-800 text-neutral-400 bg-neutral-900' : 'border-neutral-250 text-neutral-500')
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Genders for Mobile */}
              <div>
                <h3 className={filterHeadingClass}>Gender Inclusivity</h3>
                <div className="grid grid-cols-2 gap-2">
                  {genders.map((gen) => (
                    <button
                      key={gen}
                      onClick={() => {
                        updateFilters(selectedStyle, selectedCategory, gen);
                        setShowMobileFilters(false);
                      }}
                      className={`text-center text-xs py-2 px-3 transition-all border ${
                        selectedGender === gen 
                          ? (modernTheme ? 'bg-[#E5A93B] border-[#E5A93B] text-black font-semibold' : 'bg-primary border-primary text-secondary')
                          : (modernTheme ? 'border-neutral-800 text-neutral-400 bg-neutral-900' : 'border-neutral-250 text-neutral-500')
                      }`}
                    >
                      {gen}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <button
              onClick={() => {
                updateFilters('All', 'All', 'All');
                setShowMobileFilters(false);
              }}
              className={`w-full py-3 font-semibold uppercase tracking-widest text-xs mt-8 text-center ${
                modernTheme ? 'bg-red-950/40 text-red-400 border border-red-900/30' : 'bg-red-700/10 text-red-950'
              }`}
            >
              Reset All Filters
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-white text-neutral-500">
        <span className="animate-pulse tracking-widest text-xs uppercase font-semibold">Loading Collection...</span>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
