'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';
import { ArrowRight, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { modernTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  // Theme styling overrides
  const footerClass = modernTheme
    ? 'bg-[#1C1C1C] text-neutral-400 border-t border-neutral-800'
    : 'bg-[#6B1E23] text-[#EFE3D0] border-t-2 border-accent';

  const headingClass = modernTheme
    ? 'text-white font-heading font-medium tracking-widest text-xs uppercase'
    : 'text-accent font-heading font-bold tracking-widest text-sm uppercase';

  const inputClass = modernTheme
    ? 'bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-neutral-500'
    : 'bg-amber-950/20 border-accent/20 text-[#FBF4E8] placeholder-amber-200/40 focus:border-accent';

  const buttonClass = modernTheme
    ? 'bg-white hover:bg-neutral-200 text-neutral-900'
    : 'bg-accent hover:bg-accent/90 text-primary';

  const linkClass = modernTheme
    ? 'hover:text-white transition-colors duration-300'
    : 'hover:text-accent transition-colors duration-300';

  const brandLogoClass = modernTheme
    ? 'font-heading text-white tracking-widest text-lg font-light'
    : 'font-heading text-accent tracking-wider text-xl font-bold';

  return (
    <footer className={`w-full py-16 transition-colors duration-500 ${footerClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex flex-col items-start leading-none">
              <span className={brandLogoClass}>GEHNA</span>
              <span className={`text-[8px] tracking-[0.25em] font-medium opacity-80 ${modernTheme ? 'text-neutral-500' : 'text-[#EFE3D0]'}`}>गहना</span>
            </Link>
            <p className="text-xs leading-relaxed opacity-80">
              A premium design studio bridging the gap between India&apos;s ancient regional artisan crafts and contemporary fine jewelry. Every piece is wearable heritage, crafted in limited numbers.
            </p>
          </div>

          {/* Nav Links */}
          <div className="space-y-4">
            <h4 className={headingClass}>Boutique Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/" className={linkClass}>Home Page</Link></li>
              <li><Link href="/shop" className={linkClass}>Shop Collection</Link></li>
              <li><Link href="/about" className={linkClass}>Our Heritage Story</Link></li>
              <li><Link href="/contact" className={linkClass}>Visit Boutique</Link></li>
            </ul>
          </div>

          {/* Art Traditions */}
          <div className="space-y-4">
            <h4 className={headingClass}>Art Traditions</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/shop?style=Madhubani" className={linkClass}>Madhubani (Bihar)</Link></li>
              <li><Link href="/shop?style=Warli" className={linkClass}>Warli (Maharashtra)</Link></li>
              <li><Link href="/shop?style=Kalamkari" className={linkClass}>Kalamkari (Andhra Pradesh)</Link></li>
              <li><Link href="/shop?style=Gond" className={linkClass}>Gond (Madhya Pradesh)</Link></li>
              <li><Link href="/shop?style=Tanjore" className={linkClass}>Tanjore (Tamil Nadu)</Link></li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="space-y-4">
            <h4 className={headingClass}>Stay Enlightened</h4>
            <p className="text-xs opacity-80">
              Receive notifications of collection updates, heritage stories, and private viewings.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className={`w-full px-3 py-2 text-xs border rounded-none focus:outline-none transition-all ${inputClass}`}
              />
              <button
                type="submit"
                className={`px-3 py-2 transition-colors flex items-center justify-center ${buttonClass}`}
              >
                {subscribed ? 'Subscribed' : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-green-500 font-medium animate-pulse">
                Thank you! You are now subscribed to Gehna Chronicles.
              </p>
            )}
          </div>

        </div>

        {/* Footer Sub-bar */}
        <div className={`border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-70 ${
          modernTheme ? 'border-neutral-800' : 'border-amber-900/10'
        }`}>
          <div>
            &copy; {new Date().getFullYear()} Gehna Jewelry Studio Pvt. Ltd. All rights reserved.
          </div>
          
          {/* Socials & Love */}
          <div className="flex items-center space-x-6">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={linkClass} title="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className={linkClass} title="Pinterest">
              <span className="font-bold text-xs uppercase tracking-wider">Pinterest</span>
            </a>
            <span className="flex items-center gap-1">
              Celebrating Heritage with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> in India
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
export default Footer;
