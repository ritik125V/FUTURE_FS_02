'use client';

import React, { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const { modernTheme } = useTheme();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('general');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSent(false), 5000);
    }
  };

  // Theme styling overrides
  const pageBgClass = modernTheme ? 'bg-[#0A0A0A] text-white' : 'bg-[#FBF4E8]';
  const textMutedClass = modernTheme ? 'text-neutral-400 font-body text-xs' : 'text-neutral-800/80 font-body text-xs';
  
  const boxClass = modernTheme
    ? 'bg-[#121212] border border-neutral-900 p-8 rounded-none'
    : 'bg-[#FDFBF7] border border-amber-900/10 p-8 rounded-lg shadow-sm relative overflow-hidden';

  const headingClass = modernTheme
    ? 'text-white font-heading font-semibold text-lg border-b border-neutral-900 pb-2 mb-4 uppercase tracking-widest text-xs'
    : 'text-primary font-heading font-bold text-xl border-b border-accent/20 pb-2 mb-4 uppercase tracking-wider text-sm';

  const inputClass = modernTheme
    ? 'w-full px-3 py-2 border border-neutral-800 bg-neutral-900 rounded-none focus:outline-none focus:border-[#E5A93B] font-body text-xs text-white'
    : 'w-full px-3 py-2 border border-accent/20 bg-[#FDFBF7] rounded focus:outline-none focus:border-primary font-body text-xs text-[#2B1B14]';

  const submitBtnStyle = modernTheme
    ? 'w-full py-3 bg-white text-black text-xs tracking-widest uppercase hover:bg-[#E5A93B] hover:text-black transition-colors font-body rounded-none flex items-center justify-center gap-2 mt-4'
    : 'w-full py-3.5 bg-primary text-secondary text-xs tracking-wider uppercase hover:bg-accent hover:text-primary transition-all font-body rounded-md flex items-center justify-center gap-2 mt-4 border border-accent/20 shadow-md';

  const labelStyle = 'block text-[10px] uppercase tracking-wider text-neutral-450 font-body mb-1';

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${pageBgClass}`}>
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Contact Title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-semibold block mb-2 font-body">Connect with Us</span>
          <h1 className="text-4xl font-heading tracking-wide">Visit Our Boutiques</h1>
          <p className="mt-2 text-xs text-neutral-500 font-body max-w-md mx-auto leading-relaxed">
            Schedule a private viewing at our Colaba mansion, or send our curators details of your custom bridal requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-5 space-y-8">
            <div className={boxClass}>
              
              {!modernTheme && (
                <div className="absolute inset-0 traditional-texture pointer-events-none opacity-5" />
              )}

              <div className="relative z-10 space-y-6">
                <h2 className={headingClass}>The Colaba Flagship</h2>
                
                <div className="space-y-4 font-body text-xs">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <span className={`font-semibold block ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>Flagship Mansion Address:</span>
                      <p className={`mt-1 leading-relaxed ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>
                        Gehna Mansion, Ground Floor, 14 Shivaji Marg, Colaba, Mumbai, Maharashtra 400039
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <span className={`font-semibold block ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>Boutique Inquiries:</span>
                      <p className={`mt-1 leading-relaxed ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>+91 22 4920 4000 • concierge@gehna.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <span className={`font-semibold block ${modernTheme ? 'text-white' : 'text-neutral-800'}`}>Viewing Hours:</span>
                      <p className={`mt-1 leading-relaxed ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>Daily: 11:00 AM – 8:00 PM (Prior appointments advised)</p>
                    </div>
                  </div>
                </div>

                {/* Styled Map Placeholder */}
                <div className={`w-full aspect-[16/10] border mt-8 flex flex-col items-center justify-center p-4 relative ${
                  modernTheme ? 'bg-neutral-900 border-neutral-800' : 'bg-[#F4ECE1] border-amber-900/10'
                }`}>
                  <svg viewBox="0 0 100 60" className="w-full h-full opacity-60" fill="none" stroke="currentColor">
                    <path d="M10 20 H90 M10 40 H90 M30 10 V50 M70 10 V50" strokeWidth="0.5" strokeDasharray="2,2" />
                    <circle cx="50" cy="30" r="4" fill="#6B1E23" />
                    <circle cx="50" cy="30" r="1.5" fill="#C9971B" />
                  </svg>
                  <span className={`absolute text-[9px] uppercase tracking-widest font-bold px-3 py-1 shadow border rounded-sm ${
                    modernTheme ? 'bg-neutral-950 text-white border-neutral-800' : 'bg-white/95 text-neutral-900'
                  }`}>
                    Colaba, Mumbai Map Grid
                  </span>
                </div>

              </div>

            </div>
          </div>

          {/* Inquiry Form (Right Column) */}
          <div className="lg:col-span-7">
            <div className={boxClass}>
              
              {!modernTheme && (
                <div className="absolute inset-0 traditional-texture pointer-events-none opacity-5" />
              )}

              <div className="relative z-10">
                <h2 className={headingClass}>Consult a Curator</h2>

                {sent ? (
                  <div className="text-center py-12 space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                    <h3 className={`font-heading font-semibold ${modernTheme ? 'text-white' : 'text-neutral-850'}`}>Message Conveyed</h3>
                    <p className={`text-xs leading-relaxed font-body max-w-sm mx-auto ${modernTheme ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      Thank you. We have forwarded your credentials to our Colaba desk. A client consultant will respond within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className={labelStyle}>Your Full Name</label>
                      <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelStyle}>Your Email Address</label>
                      <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                    </div>

                    <div>
                      <label className={labelStyle}>Consultation Topic</label>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className={inputClass}
                      >
                        <option value="general">General Inquiries</option>
                        <option value="bridal">Custom Bridal Consultations (Meenakari/Gesso)</option>
                        <option value="viewing">Book Flagship Mansion Viewing</option>
                        <option value="press">Press / Collaborations</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelStyle}>Details of Inquiry</label>
                      <textarea
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={inputClass}
                        placeholder="Please include details like preferred gold alloy (22kt/18kt), metal color, or desired regional folk art styling..."
                      />
                    </div>

                    <button type="submit" className={submitBtnStyle}>
                      <Send className="w-3.5 h-3.5" />
                      <span>Convey Message</span>
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>

        </div>

      </main>
      
      <Footer />
    </div>
  );
}
