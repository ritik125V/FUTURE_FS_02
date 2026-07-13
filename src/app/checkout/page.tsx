'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sparkles, CheckCircle2, ShieldCheck, CreditCard, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Checkout() {
  const { cart, cartTotal, clearCart, cartCount } = useCart();
  const { modernTheme } = useTheme();

  // Form State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [zip, setZip] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Checkout flow state: 'form' | 'success'
  const [flowState, setFlowState] = useState<'form' | 'success'>('form');
  const [orderId, setOrderId] = useState('');

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !address) return;

    // Generate mock order ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const generatedId = `GH-2026-${randomNum}`;
    
    setOrderId(generatedId);
    setFlowState('success');
    
    // Clear cart upon successful order submission
    clearCart();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Theme styling overrides
  const pageBgClass = modernTheme ? 'bg-[#0A0A0A] text-white' : 'bg-[#FBF4E8]';
  
  const formBoxClass = modernTheme
    ? 'bg-[#121212] border border-neutral-900 p-6 sm:p-8 rounded-none space-y-6 text-white'
    : 'bg-[#FDFBF7] border border-amber-900/10 p-6 sm:p-8 rounded-lg shadow-sm space-y-6 relative overflow-hidden';

  const orderSummaryBoxClass = modernTheme
    ? 'bg-[#121212] border border-neutral-900 p-6 rounded-none text-white'
    : 'bg-[#FDFBF7] border border-amber-900/10 p-6 rounded-lg shadow-sm';

  const inputClass = modernTheme
    ? 'w-full px-3 py-2 text-xs border border-neutral-800 bg-neutral-900 rounded-none focus:outline-none focus:border-[#E5A93B] font-body text-white'
    : 'w-full px-3 py-2 text-xs border border-accent/20 bg-[#FDFBF7] rounded focus:outline-none focus:border-primary font-body text-[#2B1B14]';

  const placeOrderBtnStyle = modernTheme
    ? 'w-full py-3.5 bg-white text-black text-xs tracking-widest uppercase hover:bg-[#E5A93B] hover:text-black transition-colors font-body rounded-none flex items-center justify-center gap-2 mt-6'
    : 'w-full py-4 bg-primary text-secondary text-xs tracking-wider uppercase hover:bg-accent hover:text-primary transition-all font-body rounded-md flex items-center justify-center gap-2 mt-6 border border-accent/20 shadow-md';

  const labelStyle = 'block text-[10px] uppercase tracking-wider text-neutral-450 font-body mb-1';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${pageBgClass}`}>
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        
        {flowState === 'form' ? (
          <>
            {/* Header */}
            <div className="border-b border-neutral-200/60 pb-6 mb-10">
              <Link href="/cart" className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-900 font-semibold uppercase tracking-widest mb-4">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Bag</span>
              </Link>
              <h1 className="text-3xl font-heading tracking-wide">Secure Checkout</h1>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-sm text-neutral-400 font-body">No items in cart to checkout.</p>
                <Link href="/shop" className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-accent border-b border-accent pb-0.5">
                  Shop Collection
                </Link>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Form fields (Left) */}
                <div className="lg:col-span-8">
                  <div className={formBoxClass}>
                    
                    {/* Section: Shipping Address */}
                    <div className="space-y-4">
                      <h3 className={`font-heading font-semibold text-sm uppercase tracking-widest border-b pb-2 ${
                        modernTheme ? 'text-[#E5A93B] border-neutral-800' : 'text-[#B4552F] border-dashed border-neutral-200'
                      }`}>
                        1. Shipping Coordinates
                      </h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelStyle}>First Name</label>
                          <input required type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelStyle}>Last Name</label>
                          <input required type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className={inputClass} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelStyle}>Email Address</label>
                          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelStyle}>Contact Number</label>
                          <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
                        </div>
                      </div>

                      <div>
                        <label className={labelStyle}>Boutique Delivery Address</label>
                        <input required type="text" value={address} onChange={(e) => setAddress(e.target.value)} className={inputClass} placeholder="Suite, Flat, Street Address" />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                          <label className={labelStyle}>City</label>
                          <input required type="text" value={city} onChange={(e) => setCity(e.target.value)} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelStyle}>State</label>
                          <input required type="text" value={stateName} onChange={(e) => setStateName(e.target.value)} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelStyle}>PIN Code</label>
                          <input required type="text" value={zip} onChange={(e) => setZip(e.target.value)} className={inputClass} />
                        </div>
                      </div>
                    </div>

                    {/* Section: Payment Method */}
                    <div className="space-y-4 pt-4">
                      <h3 className={`font-heading font-semibold text-sm uppercase tracking-widest border-b pb-2 ${
                        modernTheme ? 'text-[#E5A93B] border-neutral-800' : 'text-[#B4552F] border-dashed border-neutral-200'
                      }`}>
                        2. Heritage Insurance Payment
                      </h3>

                      <div className="space-y-3 font-body text-xs">
                        <label className={`flex items-center gap-3 p-3 border cursor-pointer transition-colors ${
                          paymentMethod === 'card' 
                            ? (modernTheme ? 'bg-neutral-950 border-neutral-850 text-white' : 'bg-amber-900/5 border-primary')
                            : (modernTheme ? 'bg-[#121212] border-neutral-900 text-neutral-450' : 'bg-white border-neutral-200')
                        }`}>
                          <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="text-primary focus:ring-0" />
                          <CreditCard className="w-4 h-4 text-accent" />
                          <div className="text-left">
                            <span className={`font-semibold block ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>Credit / Debit Card (Mock)</span>
                            <span className="text-[10px] text-neutral-400">Secure digital transit visa, Master, Rupay, Amex</span>
                          </div>
                        </label>

                        <label className={`flex items-center gap-3 p-3 border cursor-pointer transition-colors ${
                          paymentMethod === 'upi'
                            ? (modernTheme ? 'bg-neutral-950 border-neutral-850 text-white' : 'bg-amber-900/5 border-primary')
                            : (modernTheme ? 'bg-[#121212] border-neutral-900 text-neutral-450' : 'bg-white border-neutral-200')
                        }`}>
                          <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="text-primary focus:ring-0" />
                          <span className="font-bold text-xs text-accent">UPI</span>
                          <div className="text-left">
                            <span className={`font-semibold block ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>Instant PhonePe / GooglePay / BHIM</span>
                            <span className="text-[10px] text-neutral-400">Zero surcharge, dynamic scan voucher</span>
                          </div>
                        </label>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Summary Column */}
                <div className="lg:col-span-4">
                  <div className={orderSummaryBoxClass}>
                    <h3 className={`font-heading font-semibold text-base uppercase tracking-widest border-b pb-3 ${modernTheme ? 'text-white border-neutral-900' : 'text-neutral-800'}`}>
                      Bag Summary
                    </h3>

                    {/* Compact Item Review List */}
                    <div className="mt-4 divide-y max-h-60 overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div key={`${item.product.id}-${item.selectedVariant}`} className="py-2.5 flex justify-between items-center text-xs font-body">
                          <div>
                            <span className={`font-semibold line-clamp-1 ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{item.product.name}</span>
                            <span className="text-[10px] text-neutral-450 block mt-0.5">Qty: {item.quantity} • {item.selectedVariant}</span>
                          </div>
                          <span className={`font-semibold ${modernTheme ? 'text-neutral-300' : 'text-neutral-700'}`}>{formatPrice(item.product.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Summary Math Block */}
                    <div className="border-t pt-4 mt-4 space-y-2 text-xs font-body text-neutral-500">
                      <div className="flex justify-between">
                        <span>Items Subtotal:</span>
                        <span className={`font-semibold ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{formatPrice(cartTotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST & Custom Duty (3%):</span>
                        <span className={`font-semibold ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{formatPrice(cartTotal * 0.03)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping & Transit Insur:</span>
                        <span className="font-semibold text-green-600">FREE</span>
                      </div>

                      <div className={`border-t pt-3 flex justify-between text-sm font-semibold mt-4 border-dashed ${modernTheme ? 'text-white border-neutral-900' : 'text-neutral-800'}`}>
                        <span>Grand Total:</span>
                        <span className={`${modernTheme ? 'text-[#E5A93B]' : 'text-accent'} text-base font-bold`}>{formatPrice(cartTotal * 1.03)}</span>
                      </div>
                    </div>

                    <button type="submit" className={placeOrderBtnStyle}>
                      <span>Place Secure Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                  </div>
                </div>

              </form>
            )}
          </>
        ) : (
          /* Order Confirmation Screen */
          <div className="max-w-2xl mx-auto py-16 text-center">
            <div className="flex justify-center mb-6 text-green-600">
              <CheckCircle2 className="w-16 h-16 animate-bounce" />
            </div>

            <span className="text-[10px] tracking-[0.25em] uppercase text-accent font-semibold block mb-2 font-body">Order Confirmed</span>
            <h1 className="text-3xl sm:text-4xl font-heading tracking-wide mb-4">Your Adornment Awaits</h1>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-md mx-auto font-body mb-8">
              Thank you for supporting regional heritage. We have logged your order under id <b>{orderId}</b>. A custom packaging and authenticity certificate is being compiled by our designers.
            </p>

            <div className={`p-6 border mb-10 text-left font-body text-xs ${
              modernTheme ? 'bg-[#121212] border-neutral-900 rounded-none text-white' : 'bg-[#FDFBF7] border-amber-900/10 rounded-lg'
            }`}>
              <div className={`flex justify-between font-semibold border-b pb-3 ${modernTheme ? 'text-white border-neutral-900' : 'text-neutral-800'}`}>
                <span>Summary Coordinate</span>
                <span>Details</span>
              </div>
              <div className="space-y-2.5 mt-3">
                <div className="flex justify-between">
                  <span className="text-neutral-450">Customer Name:</span>
                  <span className={`font-medium ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{firstName} {lastName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-450">Shipping Destination:</span>
                  <span className={`font-medium line-clamp-1 text-right max-w-xs ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{address}, {city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-450">Reference ID:</span>
                  <span className="font-mono font-bold text-accent">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-450">Contact Email:</span>
                  <span className={`font-medium ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>{email}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/shop"
                className={`px-8 py-3.5 text-xs font-semibold tracking-wider uppercase transition-all ${
                  modernTheme
                    ? 'bg-white text-black hover:bg-[#E5A93B] rounded-none'
                    : 'bg-primary text-secondary border border-accent/20 hover:bg-accent hover:text-primary rounded-md shadow-md'
                }`}
              >
                Continue Browsing
              </Link>
              <Link
                href="/"
                className={`px-8 py-3.5 text-xs font-semibold tracking-wider uppercase border transition-all ${
                  modernTheme
                    ? 'border-neutral-900 text-white hover:bg-neutral-900 rounded-none'
                    : 'border-primary/40 text-primary hover:bg-white/5 rounded-md'
                }`}
              >
                Go to Homepage
              </Link>
            </div>
          </div>
        )}

      </main>
      
      <Footer />
    </div>
  );
}
