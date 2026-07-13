'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/products';
import { ArtStyleBadge } from './ArtStyleBadge';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { modernTheme } = useTheme();
  const { addToCart } = useCart();
  const [imgError, setImgError] = React.useState(false);

  // Custom inline SVG rendering to guarantee gorgeous luxury artwork representation
  const renderArtPlaceholder = () => {
    const bgClass = modernTheme 
      ? 'bg-neutral-900 border-b border-neutral-800' 
      : 'bg-[#F4ECE1] border-b border-amber-900/10';

    const strokeColor = modernTheme ? '#FAFAFA' : '#6B1E23';
    const accentColor = '#E5A93B';

    switch (product.artStyle) {
      case 'Madhubani':
        return (
          <div className={`relative w-full h-full flex items-center justify-center p-8 transition-colors duration-500 ${bgClass}`}>
            <svg viewBox="0 0 100 100" className="w-24 h-24 opacity-80" fill="none">
              {/* Madhubani Peacock Outline */}
              <path d="M50 20 C60 15, 75 25, 70 45 C65 60, 55 70, 50 85 C45 70, 35 60, 30 45 C25 25, 40 15, 50 20 Z" stroke={strokeColor} strokeWidth="1.5" strokeDasharray="1,1" />
              <path d="M50 25 C56 20, 68 28, 65 42 C61 54, 53 62, 50 75 C47 62, 39 54, 35 42 C32 28, 44 20, 50 25 Z" stroke={accentColor} strokeWidth="1" />
              <circle cx="50" cy="35" r="4" fill={strokeColor} />
              <circle cx="50" cy="35" r="2" fill={accentColor} />
              {/* Double line border */}
              <rect x="5" y="5" width="90" height="90" stroke={strokeColor} strokeWidth="1" />
              <rect x="8" y="8" width="84" height="84" stroke={accentColor} strokeWidth="0.5" strokeDasharray="2,2" />
            </svg>
            {!modernTheme && <div className="absolute inset-0 traditional-texture pointer-events-none" />}
          </div>
        );
      case 'Warli':
        return (
          <div className={`relative w-full h-full flex items-center justify-center p-8 transition-colors duration-500 ${bgClass}`}>
            <svg viewBox="0 0 100 100" className="w-24 h-24 opacity-80" fill="none">
              {/* Warli Dancers */}
              {/* Dancer 1 */}
              <circle cx="35" cy="38" r="4" fill={strokeColor} />
              <path d="M35 42 L35 48 L28 44 M35 48 L42 44 M35 48 L35 58 L28 64 M35 58 L42 64" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
              {/* Dancer 2 */}
              <circle cx="50" cy="32" r="4" fill={accentColor} />
              <path d="M50 36 L50 44 L43 38 M50 44 L57 38 M50 44 L50 56 L42 62 M50 56 L58 62" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
              {/* Dancer 3 */}
              <circle cx="65" cy="38" r="4" fill={strokeColor} />
              <path d="M65 42 L65 48 L58 44 M65 48 L72 44 M65 48 L65 58 L58 64 M65 58 L72 64" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
              {/* Ground line */}
              <path d="M10 70 L90 70" stroke={strokeColor} strokeWidth="1" />
              {/* Thin border */}
              <rect x="5" y="5" width="90" height="90" stroke={strokeColor} strokeWidth="1" />
            </svg>
          </div>
        );
      case 'Kalamkari':
        return (
          <div className={`relative w-full h-full flex items-center justify-center p-8 transition-colors duration-500 ${bgClass}`}>
            <svg viewBox="0 0 100 100" className="w-24 h-24 opacity-80" fill="none">
              {/* Kalamkari Lotus/Floral pattern */}
              <path d="M50 75 C30 75, 20 60, 20 45 C20 30, 35 25, 50 15 C65 25, 80 30, 80 45 C80 60, 70 75, 50 75 Z" stroke={strokeColor} strokeWidth="1.5" />
              <path d="M50 70 C38 70, 30 60, 30 48 C30 36, 40 32, 50 22 C60 32, 70 36, 70 48 C70 60, 62 70, 50 70 Z" stroke={accentColor} strokeWidth="1" />
              <path d="M50 75 L50 85 M40 80 C40 80, 50 82, 60 80" stroke={strokeColor} strokeWidth="1" />
              <circle cx="50" cy="48" r="6" stroke={strokeColor} strokeWidth="1" />
              {/* Ornate border frame */}
              <rect x="5" y="5" width="90" height="90" rx="4" stroke={strokeColor} strokeWidth="1" />
            </svg>
            {!modernTheme && <div className="absolute inset-0 traditional-texture pointer-events-none" />}
          </div>
        );
      case 'Gond':
        return (
          <div className={`relative w-full h-full flex items-center justify-center p-8 transition-colors duration-500 ${bgClass}`}>
            <svg viewBox="0 0 100 100" className="w-24 h-24 opacity-85" fill="none">
              {/* Gond Deer / Nature lines */}
              <path d="M30 65 C30 55, 45 45, 55 45 L65 35 M55 45 C65 48, 70 60, 70 70" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
              {/* Antlers */}
              <path d="M65 35 C60 25, 50 20, 45 22 M65 35 C70 28, 80 25, 85 30" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
              {/* Gond dots texture inside deer shape representation */}
              <circle cx="50" cy="50" r="1" fill={strokeColor} />
              <circle cx="46" cy="54" r="1" fill={strokeColor} />
              <circle cx="54" cy="54" r="1" fill={strokeColor} />
              <circle cx="42" cy="58" r="1" fill={strokeColor} />
              <circle cx="58" cy="58" r="1" fill={strokeColor} />
              <circle cx="50" cy="62" r="1" fill={strokeColor} />
              <circle cx="46" cy="66" r="1" fill={strokeColor} />
              <circle cx="54" cy="66" r="1" fill={strokeColor} />
              {/* Border */}
              <rect x="5" y="5" width="90" height="90" stroke={strokeColor} strokeWidth="1" strokeDasharray="3,3" />
            </svg>
          </div>
        );
      case 'Tanjore':
        return (
          <div className={`relative w-full h-full flex items-center justify-center p-8 transition-colors duration-500 ${bgClass}`}>
            <svg viewBox="0 0 100 100" className="w-24 h-24 opacity-80" fill="none">
              {/* Tanjore Gilded Arch Frame */}
              <path d="M20 80 L20 45 C20 28, 80 28, 80 45 L80 80" stroke={strokeColor} strokeWidth="2" />
              <path d="M25 80 L25 46 C25 32, 75 32, 75 46 L75 80" stroke={accentColor} strokeWidth="1" />
              <circle cx="50" cy="50" r="10" stroke={accentColor} strokeWidth="1.5" />
              {/* Gemstone dots */}
              <circle cx="50" cy="50" r="3" fill={strokeColor} />
              <circle cx="40" cy="35" r="2" fill={strokeColor} />
              <circle cx="60" cy="35" r="2" fill={strokeColor} />
              <circle cx="50" cy="32" r="2.5" fill={accentColor} />
              {/* Ornate border */}
              <rect x="5" y="5" width="90" height="90" stroke={accentColor} strokeWidth="1.5" />
              <rect x="9" y="9" width="82" height="82" stroke={strokeColor} strokeWidth="0.5" />
            </svg>
            {!modernTheme && <div className="absolute inset-0 traditional-texture pointer-events-none" />}
          </div>
        );
      default:
        return <div className={`w-full h-full ${bgClass}`} />;
    }
  };

  // Theme styling overrides for high contrast dark modern look
  const cardContainerStyle = modernTheme
    ? 'bg-[#121212] border border-neutral-900 hover:border-[#E5A93B]/40 hover:shadow-[0_0_15px_rgba(229,169,59,0.1)] transition-all duration-350 rounded-none group relative text-white'
    : 'bg-[#FDFBF7] border border-amber-900/10 hover:border-accent/40 shadow-sm hover:shadow-md transition-all duration-500 rounded-lg overflow-hidden group relative';

  const titleStyle = modernTheme
    ? 'text-white font-medium tracking-tight text-base font-heading group-hover:text-[#E5A93B]'
    : 'text-primary font-semibold tracking-wide text-lg font-heading';

  const priceStyle = modernTheme
    ? 'text-[#E5A93B] font-semibold text-sm'
    : 'text-accent font-bold text-base';

  const actionButtonStyle = modernTheme
    ? 'w-full py-2 bg-white text-black text-xs tracking-widest uppercase hover:bg-[#E5A93B] hover:text-black transition-colors font-body rounded-none flex items-center justify-center gap-2 mt-4'
    : 'w-full py-2.5 bg-primary text-secondary text-xs tracking-wider uppercase hover:bg-accent hover:text-primary transition-all font-body rounded-md flex items-center justify-center gap-2 mt-4 border border-accent/20';

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className={cardContainerStyle}>
      {modernTheme && (
        <div className="absolute top-0 inset-x-0 h-[2px] bg-[#E5A93B] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 z-20" />
      )}
      {/* Product Image Wrapper */}
      <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-neutral-100">
        {!imgError ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          renderArtPlaceholder()
        )}
        <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className={`text-[10px] tracking-widest uppercase px-3 py-1 shadow-md ${
            modernTheme 
              ? 'bg-[#121212] text-white rounded-none border border-neutral-800' 
              : 'bg-white/95 text-neutral-900 rounded-full'
          }`}>
            View Details
          </span>
        </div>
        {/* Absolute badge */}
        <div className="absolute top-3 left-3 z-10">
          <ArtStyleBadge styleName={product.artStyle} />
        </div>
      </Link>

      {/* Description Coordinates */}
      <div className="p-4 flex flex-col justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-body">
            {product.category}
          </span>
          <Link href={`/product/${product.id}`} className="block mt-1">
            <h3 className={`${titleStyle} line-clamp-1 transition-colors`}>
              {product.name}
            </h3>
          </Link>
          <div className="mt-1.5 flex items-center justify-between">
            <span className={priceStyle}>{formatPrice(product.price)}</span>
            <span className="text-[10px] text-neutral-500 font-body">22kt Gold</span>
          </div>
        </div>

        <button
          onClick={() => addToCart(product, 1)}
          className={actionButtonStyle}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add to Bag</span>
        </button>
      </div>
    </div>
  );
};
export default ProductCard;
