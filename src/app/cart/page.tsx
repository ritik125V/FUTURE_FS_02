'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const { modernTheme } = useTheme();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Theme styling overrides
  const pageBgClass = modernTheme ? 'bg-[#0A0A0A] text-white' : 'bg-[#FBF4E8]';
  
  const summaryBoxClass = modernTheme
    ? 'bg-[#121212] border border-neutral-900 p-6 rounded-none text-white'
    : 'bg-[#FDFBF7] border border-amber-900/10 p-6 rounded-lg shadow-sm';

  const checkoutBtnStyle = modernTheme
    ? 'w-full py-3 bg-white text-black text-xs tracking-widest uppercase hover:bg-[#E5A93B] hover:text-black transition-colors font-body rounded-none flex items-center justify-center gap-2 mt-6'
    : 'w-full py-4 bg-primary text-secondary text-xs tracking-wider uppercase hover:bg-accent hover:text-primary transition-all font-body rounded-md flex items-center justify-center gap-2 mt-6 border border-accent/20 shadow-md';

  const lineItemBorderClass = modernTheme ? 'border-neutral-900' : 'border-amber-900/10';

  // Local static SVG renderer helper for mini thumbnails in cart
  const renderCartItemThumbnail = (artStyle: string) => {
    const strokeColor = modernTheme ? '#FAFAFA' : '#6B1E23';
    return (
      <div className={`w-20 h-20 flex items-center justify-center border rounded p-2 ${
        modernTheme ? 'bg-neutral-900 border-neutral-850' : 'bg-[#F4ECE1] border-amber-900/10'
      }`}>
        <svg viewBox="0 0 100 100" className="w-12 h-12 opacity-80" fill="none">
          {artStyle === 'Madhubani' && <path d="M50 20 C60 15, 75 25, 70 45 C65 60, 55 70, 50 85 C45 70, 35 60, 30 45 C25 25, 40 15, 50 20 Z" stroke={strokeColor} strokeWidth="2" />}
          {artStyle === 'Warli' && <circle cx="50" cy="50" r="15" stroke={strokeColor} strokeWidth="3" />}
          {artStyle === 'Kalamkari' && <rect x="30" y="30" width="40" height="40" rx="10" stroke={strokeColor} strokeWidth="2" />}
          {artStyle === 'Gond' && <path d="M20 50 C20 30, 80 30, 80 50" stroke={strokeColor} strokeWidth="2" />}
          {artStyle === 'Tanjore' && <rect x="25" y="25" width="50" height="50" stroke={strokeColor} strokeWidth="3" />}
        </svg>
      </div>
    );
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${pageBgClass}`}>
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-heading tracking-wide mb-10 text-center sm:text-left">Your Shopping Bag</h1>

        {cart.length === 0 ? (
          <div className={`text-center py-24 border border-dashed rounded-lg ${
            modernTheme ? 'border-neutral-900 bg-[#121212]' : 'border-neutral-250'
          }`}>
            <ShoppingBag className="w-12 h-12 text-neutral-500 mx-auto mb-4" />
            <h2 className={`text-lg font-heading font-semibold ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>Your shopping bag is empty</h2>
            <p className={`mt-2 text-xs font-body ${modernTheme ? 'text-neutral-400' : 'text-neutral-455'}`}>Browse our heritage collections and find your wearable art piece.</p>
            <Link
              href="/shop"
              className={`inline-block mt-6 px-6 py-3 text-xs font-semibold tracking-wider uppercase transition-all ${
                modernTheme
                  ? 'bg-white text-black hover:bg-[#E5A93B]'
                  : 'bg-primary text-secondary border border-accent/20 hover:bg-accent hover:text-primary rounded-md'
              }`}
            >
              Shop Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Cart Line Items Column (Left) */}
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div 
                  key={`${item.product.id}-${item.selectedVariant}`}
                  className={`flex flex-col sm:flex-row items-center justify-between p-4 border pb-6 sm:pb-4 gap-4 ${
                    modernTheme ? 'bg-[#121212] border-neutral-900 rounded-none' : 'bg-[#FDFBF7] border-amber-900/10 rounded-lg shadow-sm'
                  }`}
                >
                  {/* Thumbnail and Title */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    {renderCartItemThumbnail(item.product.artStyle)}
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#E5A93B] font-semibold block mb-0.5">
                        {item.product.artStyle} • {item.product.category}
                      </span>
                      <h3 className={`font-heading font-semibold text-sm leading-tight ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>
                        {item.product.name}
                      </h3>
                      <span className="text-[10px] text-neutral-500 font-body mt-1 block">
                        Alloy: {item.selectedVariant || '22kt Gold'}
                      </span>
                    </div>
                  </div>                  {/* Quantity Modifier */}
                  <div className="flex items-center gap-6 justify-between w-full sm:w-auto mt-4 sm:mt-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-neutral-450 font-body">Qty:</span>
                      <div className={`flex items-center border ${modernTheme ? 'bg-neutral-900 rounded-none border-neutral-800' : 'bg-[#FDFBF7] border-accent/20 rounded'}`}>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedVariant)}
                          className={`px-2 py-0.5 text-xs font-bold ${modernTheme ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-neutral-900'}`}
                        >
                          -
                        </button>
                        <span className={`px-2 text-xs font-bold ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedVariant)}
                          className={`px-2 py-0.5 text-xs font-bold ${modernTheme ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-neutral-900'}`}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Price and Subtotal */}
                    <div className="text-right sm:w-28">
                      <div className={`text-xs font-semibold ${modernTheme ? 'text-neutral-300' : 'text-neutral-700'}`}>
                        {formatPrice(item.product.price)}
                      </div>
                      <div className={`text-xs font-bold mt-0.5 ${modernTheme ? 'text-[#E5A93B]' : 'text-accent'}`}>
                        Total: {formatPrice(item.product.price * item.quantity)}
                      </div>
                    </div>

                    {/* Remove Action */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedVariant)}
                      className={`p-2 transition-colors ${modernTheme ? 'text-neutral-500 hover:text-[#E5A93B]' : 'text-neutral-400 hover:text-red-650'}`}
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Cart Summary Panel Column (Right) */}
            <div className="lg:col-span-4">
              <div className={summaryBoxClass}>
                <h3 className={`font-heading font-semibold text-base uppercase tracking-widest border-b pb-3 ${modernTheme ? 'text-white border-neutral-900' : 'text-neutral-800'}`}>
                  Order Summary
                </h3>
                
                <div className="space-y-3 mt-4 text-xs font-body">
                  <div className="flex justify-between text-neutral-400">
                    <span>Subtotal ({cartCount} items):</span>
                    <span className={`font-semibold ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Insured Premium Shipping:</span>
                    <span className="font-semibold text-green-500">FREE</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>GST (Including 3% Gold Tax):</span>
                    <span className={`font-semibold ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{formatPrice(cartTotal * 0.03)}</span>
                  </div>
                  
                  <div className={`border-t pt-3 flex justify-between text-sm font-semibold mt-4 border-dashed ${lineItemBorderClass}`}>
                    <span className={modernTheme ? 'text-white' : 'text-neutral-800'}>Est. Total:</span>
                    <span className={`${modernTheme ? 'text-[#E5A93B]' : 'text-accent'} text-base font-bold`}>{formatPrice(cartTotal * 1.03)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className={checkoutBtnStyle}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Secure Badge Info */}
                <div className={`border-t mt-6 pt-4 flex items-start gap-2.5 text-[10px] text-neutral-400 font-body ${lineItemBorderClass}`}>
                  <ShieldCheck className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-neutral-600 block">100% Secured Guarantee</span>
                    Your payment details are protected under bank-level encryption. Returns are managed under Gehna Hallmarked Protection policies.
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </main>
      
      <Footer />
    </div>
  );
}
