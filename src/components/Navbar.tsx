'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { styra } from '@/lib/styra';

export const Navbar: React.FC = () => {
  const { modernTheme, toggleTheme } = useTheme();
  const { cartCount } = useCart();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Styra discount configuration state
  const [discountConfig, setDiscountConfig] = useState({ banner_enale: false, discount: '' });
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    // Check if dismissed in this session
    const dismissed = sessionStorage.getItem('gehna_banner_dismissed');
    if (dismissed === 'true') {
      setBannerDismissed(true);
    }

   // ...existing code...
    async function fetchDiscount() {
      try {
        const config = await styra.getVariable('discount_config', { banner_enale: false, discount: '' });
        if (config) {
          // handle both boolean and string values for banner_enale
          const bannerEnable =
            typeof config.banner_enale === 'string'
              ? config.banner_enale === 'true'
              : Boolean(config.banner_enale);
          setDiscountConfig({ banner_enale: bannerEnable, discount: String(config.discount || '') });
        }
      } catch (e) {
        console.error("Failed to load discount_config from Styra", e);
      }
    }
    fetchDiscount();
// ...existing code...
  }, []);

  const dismissBanner = () => {
    sessionStorage.setItem('gehna_banner_dismissed', 'true');
    setBannerDismissed(true);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Collection', path: '/shop' },
    { name: 'Our Heritage', path: '/about' },
    { name: 'Contact Boutique', path: '/contact' },
  ];

  // Theme styling overrides for high-contrast dark Modern mode
  const navClass = modernTheme
    ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-neutral-900 text-white font-body'
    : 'bg-[#FBF4E8] border-b border-amber-900/10 text-[#2B1B14] font-body';

  const logoFontClass = modernTheme
    ? 'font-heading text-white tracking-[0.2em] text-xl font-light group-hover:text-[#E5A93B] transition-colors'
    : 'font-heading text-primary tracking-wide text-2xl font-bold';

  const linkActiveStyle = modernTheme
    ? 'text-[#E5A93B] font-semibold border-b border-[#E5A93B]'
    : 'text-[#B4552F] font-semibold border-b-2 border-accent';

  const linkHoverStyle = modernTheme
    ? 'text-white hover:text-[#E5A93B] hover:border-b hover:border-[#E5A93B]'
    : 'text-[#B4552F] hover:text-accent';

  // Render Discount Banner under Header if enabled and not dismissed
  const showBanner = !bannerDismissed && (discountConfig.banner_enale  || (discountConfig as any).banner_enable);

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col">
      {/* Navbar Container */}
      <nav className={`w-full transition-colors duration-500 ${navClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* Brand Logo */}
            <div className="flex-shrink-0 flex flex-col items-start justify-center">
              <Link href="/" className="flex flex-col items-start leading-none group">
                <span className={logoFontClass}>GEHNA</span>
                <span className={`text-[9px] tracking-[0.25em] font-medium transition-colors ${
                  modernTheme ? 'text-neutral-500 group-hover:text-[#E5A93B]' : 'text-primary'
                }`}>
                  ग ह ना
                </span>
              </Link>
            </div>
            

            {/* Desktop Nav Links */}
            <div className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`text-xs uppercase tracking-widest py-1 transition-all ${
                      isActive ? linkActiveStyle : 'text-neutral-400 ' + linkHoverStyle
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Action Area (Theme Switcher + Cart) */}
            <div className="hidden md:flex items-center space-x-6">
              {/* Elegant Theme Switcher */}
              <div className={`flex items-center space-x-1 p-1 rounded-full border ${
                modernTheme 
                  ? 'bg-neutral-900 border-neutral-800' 
                  : 'bg-neutral-200/40 border-neutral-355/30'
              }`}>
                <button
                  onClick={() => !modernTheme && toggleTheme()}
                  className={`p-1.5 px-3 rounded-full transition-all duration-350 ${
                    !modernTheme
                      ? 'bg-amber-700/10 text-amber-900 shadow-sm border border-amber-950/10'
                      : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                  title="Traditional Theme"
                >
                  <span className="text-[9px] font-bold tracking-widest font-heading">TRADITIONAL</span>
                </button>
                <button
                  onClick={() => modernTheme && toggleTheme()}
                  className={`p-1.5 px-3 rounded-full transition-all duration-350 ${
                    modernTheme
                      ? 'bg-white text-black shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-700'
                  }`}
                  title="Modern Theme"
                >
                  <span className="text-[9px] font-bold tracking-widest">MODERN</span>
                </button>
              </div>

              {/* Cart Icon Link */}
              <Link href="/cart" className="relative p-2 hover:opacity-85 transition-opacity">
                <ShoppingBag className={`w-5 h-5 ${modernTheme ? 'text-white' : 'text-neutral-800'}`} />
                {cartCount > 0 && (
                  <span className={`absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white shadow-sm animate-pulse ${
                    modernTheme ? 'bg-[#E5A93B] text-black' : 'bg-accent'
                  }`}>
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              {/* Cart for Mobile */}
              <Link href="/cart" className="relative p-2">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold text-white ${
                    modernTheme ? 'bg-[#E5A93B] text-black' : 'bg-accent'
                  }`}>
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t py-4 px-4 space-y-3 transition-colors duration-500 ${
            modernTheme ? 'bg-[#0E0E0E] border-neutral-900 text-white' : 'bg-[#FBF4E8] border-amber-900/10'
          }`}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-xs uppercase tracking-widest py-2 px-3 rounded-md font-medium ${
                    isActive
                      ? (modernTheme ? 'bg-neutral-900 text-[#E5A93B]' : 'bg-[#EFE3D0] text-[#B4552F]')
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            <div className="border-t pt-4 px-3 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-neutral-500">Preview Theme:</span>
              
              {/* Mobile Theme Toggle */}
              <button
                onClick={() => {
                  toggleTheme();
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-semibold transition-all ${
                  modernTheme
                    ? 'bg-white text-black'
                    : 'bg-primary text-secondary border border-accent/20'
                }`}
              >
                {modernTheme ? (
                  <>
                    <Moon className="w-3 h-3 text-black" />
                    <span>Modern Mode</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3 h-3" />
                    <span>Traditional Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Discount Banner under Header */}
      {showBanner && (
        <div className={`relative w-full z-40 overflow-hidden py-3 border-b flex items-center transition-all duration-500 ${
          modernTheme 
            ? 'bg-gradient-to-r from-[#E5A93B] via-[#ffd983] to-[#E5A93B] border-neutral-900 text-[#070707] font-body'
            : 'bg-[#B4552F] border-accent/25 text-[#EFE3D0] font-heading'
        }`}>
          {modernTheme ? (
            /* Modern Theme - Rolling Marquee discount text */
            <div className="w-full flex items-center relative pr-10">
              <div className="w-full overflow-hidden whitespace-nowrap">
                <div className="animate-marquee uppercase text-[10px] tracking-[0.2em] font-bold py-0.5 flex items-center gap-8">
                  <span>✦ EXCLUSIVE BOUTIQUE DISCOUNTS: GET {discountConfig.discount || '10%'} OFF YOUR HEIRLOOM PURCHASE ✦</span>
                  <span>✦ WEAR THE ARTISTRY OF BHARAT ✦</span>
                  <span>✦ SPECIAL DISCOUNT APPLIED: {discountConfig.discount || '10% OFF'} AT CHECKOUT ✦</span>
                  <span>✦ HAND-CHISELED CERTIFIED GOLD COORDINATES ✦</span>
                  {/* Duplicate for infinite effect */}
                  <span>✦ EXCLUSIVE BOUTIQUE DISCOUNTS: GET {discountConfig.discount || '10%'} OFF YOUR HEIRLOOM PURCHASE ✦</span>
                  <span>✦ WEAR THE ARTISTRY OF BHARAT ✦</span>
                  <span>✦ SPECIAL DISCOUNT APPLIED: {discountConfig.discount || '10% OFF'} AT CHECKOUT ✦</span>
                  <span>✦ HAND-CHISELED CERTIFIED GOLD COORDINATES ✦</span>
                </div>
              </div>
            </div>
          ) : (
            /* Traditional Theme - Centered ornate text with sparkles */
            <div className="w-full text-center px-8 pr-12 text-xs tracking-wider flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
              <span>
                CELEBRATING OUR HERITAGE: Enjoy a special <b>{discountConfig.discount || '10%'} off</b> on all traditional folk art jewelry coordinates today!
              </span>
              <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
            </div>
          )}

          {/* Dismiss button */}
          <button 
            onClick={dismissBanner}
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 transition-opacity opacity-75 hover:opacity-100 ${
              modernTheme ? 'text-black' : 'text-[#EFE3D0]'
            }`}
            title="Dismiss Announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
