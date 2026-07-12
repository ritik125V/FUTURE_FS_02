'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Menu, X, Sun, Moon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { modernTheme, toggleTheme } = useTheme();
  const { cartCount } = useCart();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Collection', path: '/shop' },
    { name: 'Our Heritage', path: '/about' },
    { name: 'Contact Boutique', path: '/contact' },
  ];

  // Theme styling overrides
  const navClass = modernTheme
    ? 'bg-white border-b border-neutral-100 text-neutral-800 font-body'
    : 'bg-[#FBF4E8] border-b border-amber-900/10 text-[#2B1B14] font-body';

  const logoFontClass = modernTheme
    ? 'font-heading text-neutral-900 tracking-wider text-xl font-light'
    : 'font-heading text-primary tracking-wide text-2xl font-bold';

  const linkActiveStyle = modernTheme
    ? 'text-neutral-900 font-semibold border-b border-neutral-900'
    : 'text-[#B4552F] font-semibold border-b-2 border-accent';

  const linkHoverStyle = modernTheme
    ? 'text-neutral-900 hover:border-b hover:border-neutral-400'
    : 'text-[#B4552F] hover:text-accent';

  return (
    <nav className={`sticky top-0 z-50 w-full transition-colors duration-500 ${navClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex flex-col items-start justify-center">
            <Link href="/" className="flex flex-col items-start leading-none group">
              <span className={logoFontClass}>GEHNA</span>
              <span className={`text-[9px] tracking-[0.25em] font-medium opacity-70 group-hover:text-accent transition-colors ${modernTheme ? 'text-neutral-500' : 'text-primary'}`}>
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
                    isActive ? linkActiveStyle : 'text-neutral-500 ' + linkHoverStyle
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Action Area (Theme Switcher + Cart) */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Elegant Live Theme Switcher */}
            <div className="flex items-center space-x-2 bg-neutral-200/40 dark:bg-neutral-800/10 p-1 rounded-full border border-neutral-300/30">
              <button
                onClick={() => !modernTheme && toggleTheme()}
                className={`p-1.5 rounded-full transition-all duration-300 ${
                  !modernTheme
                    ? 'bg-amber-700/10 text-amber-900 shadow-sm border border-amber-950/10'
                    : 'text-neutral-400 hover:text-neutral-600'
                }`}
                title="Traditional Theme"
              >
                <span className="text-[10px] px-1 font-semibold tracking-wider font-heading">TRADITIONAL</span>
              </button>
              <button
                onClick={() => modernTheme && toggleTheme()}
                className={`p-1.5 rounded-full transition-all duration-300 ${
                  modernTheme
                    ? 'bg-neutral-900 text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-700'
                }`}
                title="Modern Theme"
              >
                <span className="text-[10px] px-1 font-semibold tracking-wider">MODERN</span>
              </button>
            </div>

            {/* Cart Icon Link */}
            <Link href="/cart" className="relative p-2 hover:opacity-85 transition-opacity">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className={`absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white shadow-sm animate-pulse ${
                  modernTheme ? 'bg-neutral-950' : 'bg-accent'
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
                  modernTheme ? 'bg-neutral-950' : 'bg-accent'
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
          modernTheme ? 'bg-white border-neutral-100' : 'bg-[#FBF4E8] border-amber-900/10'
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
                    ? (modernTheme ? 'bg-neutral-50 text-neutral-900' : 'bg-[#EFE3D0] text-[#B4552F]')
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          <div className="border-t pt-4 px-3 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-neutral-400">Preview Theme:</span>
            
            {/* Mobile Theme Toggle */}
            <button
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-semibold transition-all ${
                modernTheme
                  ? 'bg-neutral-950 text-white'
                  : 'bg-primary text-secondary border border-accent/20'
              }`}
            >
              {modernTheme ? (
                <>
                  <Moon className="w-3 h-3" />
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
  );
};
export default Navbar;
