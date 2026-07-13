'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { ArtStyleBadge } from '@/components/ArtStyleBadge';
import { ShoppingBag, ArrowLeft, Heart, Shield, RefreshCw, Truck, Sparkles } from 'lucide-react';

export default function ProductDetail() {
  const { modernTheme } = useTheme();
  const { addToCart } = useCart();
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // Find target product
  const product = products.find(p => p.id === id);

  // Variant & Quantity selection state
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || '22kt Yellow Gold');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedPopup, setAddedPopup] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center py-24">
          <h2 className="text-xl font-heading font-semibold text-red-800">Jewelry item not found</h2>
          <Link href="/shop" className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent border-b border-accent pb-0.5">
            Return to Catalogue
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Find related products (same art style, excluding current product)
  const relatedProducts = products
    .filter(p => p.artStyle === product.artStyle && p.id !== product.id)
    .slice(0, 3);

  const handleAddToBag = () => {
    addToCart(product, quantity, selectedVariant);
    setAddedPopup(true);
    setTimeout(() => setAddedPopup(false), 3000);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // SVG art rendering helper for Product Detail main image
  const renderProductIllustrationLarge = () => {
    const bgClass = modernTheme ? 'bg-neutral-900' : 'bg-[#F4ECE1]';
    const strokeColor = modernTheme ? '#FAFAFA' : '#6B1E23';
    const accentColor = '#E5A93B';

    return (
      <div className={`relative w-full aspect-square flex items-center justify-center p-12 transition-colors duration-500 rounded-lg overflow-hidden border ${
        modernTheme ? 'border-neutral-900' : 'border-amber-900/10'
      } ${bgClass}`}>
        <svg viewBox="0 0 100 100" className="w-48 h-48 opacity-90" fill="none">
          {product.artStyle === 'Madhubani' && (
            <>
              {/* Detailed Peacock / Lotus Grid */}
              <circle cx="50" cy="50" r="44" stroke={strokeColor} strokeWidth="1" />
              <circle cx="50" cy="50" r="41" stroke={accentColor} strokeWidth="0.5" strokeDasharray="1,1" />
              <path d="M50 20 C62 20, 72 32, 70 50 C68 68, 56 75, 50 85 C44 75, 32 68, 30 50 C28 32, 38 20, 50 20 Z" stroke={strokeColor} strokeWidth="1.5" />
              <path d="M50 28 C57 28, 64 36, 62 48 C60 60, 53 66, 50 75 C47 66, 40 60, 38 48 C36 36, 43 28, 50 28 Z" stroke={accentColor} strokeWidth="1" />
              <circle cx="50" cy="42" r="6" fill={strokeColor} />
              <circle cx="50" cy="42" r="3" fill={accentColor} />
            </>
          )}
          {product.artStyle === 'Warli' && (
            <>
              {/* Detailed Tribal Sun & Dancer Loop */}
              <circle cx="50" cy="50" r="44" stroke={strokeColor} strokeWidth="1" />
              <circle cx="50" cy="50" r="30" stroke={strokeColor} strokeWidth="0.75" strokeDasharray="3,3" />
              {/* Sun in center */}
              <circle cx="50" cy="50" r="6" fill={accentColor} />
              <path d="M50 38 L50 42 M50 58 L50 62 M38 50 L42 50 M58 50 L62 50 M41 41 L44 44 M59 59 L62 62 M41 59 L44 56 M59 41 L62 44" stroke={accentColor} strokeWidth="1" />
              {/* Dancers holding hands around */}
              <circle cx="34" cy="50" r="3" fill={strokeColor} />
              <path d="M34 53 L34 60 L28 66 M34 60 L40 66 M31 56 L37 56" stroke={strokeColor} strokeWidth="1.5" />
              <circle cx="66" cy="50" r="3" fill={strokeColor} />
              <path d="M66 53 L66 60 L60 66 M66 60 L72 66 M63 56 L69 56" stroke={strokeColor} strokeWidth="1.5" />
            </>
          )}
          {product.artStyle === 'Kalamkari' && (
            <>
              {/* Kalamkari Floral Medallion */}
              <circle cx="50" cy="50" r="44" stroke={strokeColor} strokeWidth="1.5" />
              <path d="M50 15 C38 25, 30 35, 30 50 C30 65, 38 75, 50 85 C62 75, 70 65, 70 50 C70 35, 62 25, 50 15 Z" stroke={strokeColor} strokeWidth="1" />
              <path d="M15 50 C25 38, 35 30, 50 30 C65 30, 75 35, 85 50 C75 62, 65 70, 50 70 C35 70, 25 62, 15 50 Z" stroke={accentColor} strokeWidth="1" />
              <circle cx="50" cy="50" r="10" stroke={strokeColor} strokeWidth="1.5" />
              <circle cx="50" cy="50" r="5" fill={accentColor} />
            </>
          )}
          {product.artStyle === 'Gond' && (
            <>
              {/* Gond Tribal Bird & Foliage */}
              <path d="M20 70 C25 50, 45 40, 65 45 C75 48, 80 60, 80 75" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M45 40 C48 30, 58 20, 68 22 M55 35 C58 28, 68 25, 75 28" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
              <path d="M15 15 L85 85" stroke={strokeColor} strokeWidth="0.5" strokeDasharray="4,4" />
              <circle cx="50" cy="53" r="1" fill={accentColor} />
              <circle cx="45" cy="58" r="1" fill={accentColor} />
              <circle cx="55" cy="58" r="1" fill={accentColor} />
            </>
          )}
          {product.artStyle === 'Tanjore' && (
            <>
              {/* Tanjore Gilded Temple Arch */}
              <path d="M15 85 L15 45 C15 22, 85 22, 85 45 L85 85" stroke={strokeColor} strokeWidth="2.5" />
              <path d="M22 85 L22 47 C22 28, 78 28, 78 47 L78 85" stroke={accentColor} strokeWidth="1.5" />
              <circle cx="50" cy="48" r="12" stroke={accentColor} strokeWidth="2" />
              <circle cx="50" cy="48" r="6" fill={strokeColor} />
              <circle cx="32" cy="35" r="3" fill={strokeColor} />
              <circle cx="68" cy="35" r="3" fill={strokeColor} />
              <rect x="7" y="7" width="86" height="86" stroke={accentColor} strokeWidth="2" />
            </>
          )}
        </svg>
        {!modernTheme && <div className="absolute inset-0 traditional-texture pointer-events-none" />}
      </div>
    );
  };

  // Theme styling overrides
  const detailBgClass = modernTheme ? 'bg-[#0A0A0A] text-white' : 'bg-[#FBF4E8]';
  const nameStyle = modernTheme 
    ? 'text-white font-heading text-3xl sm:text-4xl font-light tracking-tight'
    : 'text-primary font-heading text-3xl sm:text-4xl font-bold tracking-wide';

  const storyBoxStyle = modernTheme
    ? 'bg-[#121212] border border-neutral-900 p-8 rounded-none text-white'
    : 'bg-[#FDFBF7] border border-amber-900/10 p-8 rounded-lg shadow-sm relative overflow-hidden';

  const primaryBtnStyle = modernTheme
    ? 'w-full sm:w-auto px-8 py-3.5 bg-white text-black text-xs tracking-widest uppercase hover:bg-[#E5A93B] hover:text-black transition-colors font-body rounded-none flex items-center justify-center gap-2'
    : 'w-full sm:w-auto px-8 py-4 bg-primary text-secondary text-xs tracking-wider uppercase hover:bg-accent hover:text-primary transition-all font-body rounded-md flex items-center justify-center gap-2 border border-accent/20 shadow-lg shadow-primary/10';

  const quantityBtnStyle = modernTheme
    ? 'border border-neutral-800 bg-neutral-900 rounded-none'
    : 'border border-accent/25 bg-[#FDFBF7] rounded-md';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${detailBgClass}`}>
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Back Link */}
        <div className="mb-8">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-neutral-400 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Collection</span>
          </button>
        </div>

        {/* Product Details Section Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Large Image Column */}
          <div className="md:col-span-6">
            {!imgError ? (
              <div className={`relative w-full aspect-square overflow-hidden rounded-lg border ${
                modernTheme ? 'border-neutral-900 bg-neutral-900' : 'border-amber-900/10 bg-[#F4ECE1]'
              }`}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  onError={() => setImgError(true)}
                />
              </div>
            ) : (
              renderProductIllustrationLarge()
            )}
          </div>

          {/* Core Info Details Column */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Category & Badge */}
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-body">
                  {product.category}
                </span>
                <ArtStyleBadge styleName={product.artStyle} />
              </div>

              {/* Title Name */}
              <h1 className={nameStyle}>{product.name}</h1>

              {/* Price */}
              <div className="text-2xl font-bold text-accent">
                {formatPrice(product.price)}
              </div>

              {/* Description */}
              <p className="text-sm text-neutral-500 leading-relaxed font-body">
                {product.description}
              </p>

              {/* Specifications List */}
              <div className={`border-t border-b py-4 space-y-2 text-xs font-body ${
                modernTheme ? 'border-neutral-900' : 'border-amber-900/10'
              }`}>
                {product.details.map((detail, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-neutral-450">{detail.split(':')[0]}:</span>
                    <span className={`font-medium ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{detail.split(':')[1]}</span>
                  </div>
                ))}
              </div>

              {/* Variant Selectors */}
              {product.variants && (
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-wider text-neutral-400 font-body block">Select Alloy Variant</span>
                  <div className="flex gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v}
                        onClick={() => setSelectedVariant(v)}
                        className={`text-xs px-4 py-2 border transition-all ${
                          selectedVariant === v
                            ? (modernTheme ? 'border-[#E5A93B] bg-[#E5A93B] text-black font-semibold rounded-none' : 'border-primary bg-primary text-secondary rounded-md')
                            : (modernTheme ? 'border-neutral-850 bg-neutral-900 text-neutral-400 rounded-none hover:text-white' : 'border-accent/25 bg-[#FDFBF7] text-[#2B1B14] rounded-md')
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-wider text-neutral-400 font-body">Qty:</span>
                <div className={`flex items-center ${quantityBtnStyle}`}>
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className={`px-3 py-1 text-sm font-bold ${modernTheme ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-neutral-900'}`}
                  >
                    -
                  </button>
                  <span className={`px-3 text-xs font-bold ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className={`px-3 py-1 text-sm font-bold ${modernTheme ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-neutral-900'}`}
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Action Bar (Add to Bag / wishlist) */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
              <button
                onClick={handleAddToBag}
                className={primaryBtnStyle}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag</span>
              </button>
              
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-3 border transition-colors rounded-md ${
                  isFavorite 
                    ? 'border-red-500 text-red-500 bg-red-50' 
                    : (modernTheme ? 'border-neutral-800 text-neutral-450 hover:text-white bg-neutral-900 rounded-none' : 'border-accent/20 text-[#2B1B14]/40 hover:text-accent')
                }`}
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500' : ''}`} />
              </button>

              {addedPopup && (
                <span className="text-xs text-green-600 font-semibold font-body animate-bounce">
                  ✓ Added to bag!
                </span>
              )}
            </div>

            {/* Micro value props */}
            <div className="mt-6 grid grid-cols-3 gap-4 text-[10px] text-neutral-400 font-body text-center sm:text-left">
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <Truck className="w-3.5 h-3.5 text-accent" />
                <span>Free Insured Delivery</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <RefreshCw className="w-3.5 h-3.5 text-accent" />
                <span>15-Day Exchange</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                <Shield className="w-3.5 h-3.5 text-accent" />
                <span>Hallmarked Gold Cert.</span>
              </div>
            </div>

          </div>
        </div>

        {/* Folk Art Story Origin Block */}
        <section className="mb-20">
          <div className={storyBoxStyle}>
            
            {/* Decorative background vectors for traditional mode */}
            {!modernTheme && (
              <div className="absolute inset-0 traditional-texture pointer-events-none opacity-5" />
            )}

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-350 pb-4 mb-6">
                <div>
                  <span className="text-[10px] tracking-widest uppercase text-accent font-body block mb-1">Tradition Chronicle</span>
                  <h2 className="text-2xl font-heading tracking-wide">The Story of {product.artStyle}</h2>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B4552F]">
                  <Sparkles className="w-4 h-4 text-accent animate-spin" style={{ animationDuration: '6s' }} />
                  <span>{product.heritageStory.origin}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed">
                <div>
                  <h3 className="font-heading font-semibold text-[#B4552F] uppercase text-xs tracking-wider mb-2">Historical Context</h3>
                  <p className="text-neutral-500 font-body text-xs">
                    {product.heritageStory.history}
                  </p>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-[#B4552F] uppercase text-xs tracking-wider mb-2">Visual Characteristics</h3>
                  <p className="text-neutral-500 font-body text-xs">
                    {product.heritageStory.characteristics}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t text-[11px] text-neutral-400 font-body text-center">
                Gehna collaborates directly with rural clusters in the <b>{product.heritageStory.origin.split(',')[0]}</b> to preserve and authorize these motifs.
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t pt-16">
            <h2 className="text-2xl font-heading tracking-wide mb-8 text-center sm:text-left">
              Related {product.artStyle} Works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

      </main>

      <Footer />
    </div>
  );
}
