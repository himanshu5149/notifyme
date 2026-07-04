/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, 
  ArrowRight, 
  Search, 
  Mail, 
  Smartphone, 
  CheckCircle2, 
  Share2, 
  TrendingDown, 
  Package, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Globe,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db, OperationType, handleFirestoreError } from './lib/firebase';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';

const SEOKeywords = {
  heroTitle: "Notify Me — Price Drop & Restock Alerts for Any Website",
  heroSubtitle: "Set price drop alerts for any product on Amazon, Nike, or your local store. The ultimate price drop alert tool and restock notification service.",
  trackAny: "Track price drop any website",
  backInStock: "Back in stock alert",
  saasShoppers: "Price tracking SaaS for shoppers",
  software: "Price drop tracking software",
  outOfStock: "Out-of-stock monitoring alerts",
  dealAlert: "Deal alert for online shopping",
  extensionAlt: "Price drop alert Chrome extension alternative"
};

export default function App() {
  const [url, setUrl] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [condition, setCondition] = useState<'price_drop' | 'restock'>('price_drop');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) setIsSubmitted(true);
  };

  const handleSaveAlert = async () => {
    setIsSaving(true);
    const alertId = Math.random().toString(36).substring(2, 15);
    const alertData = {
      url,
      email,
      phone: phone || null,
      targetPrice: condition === 'price_drop' ? Number(targetPrice) : null,
      condition,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      const alertRef = doc(db, 'alerts', alertId);
      await setDoc(alertRef, alertData);
      setSaveSuccess(true);
      
      // Simulate sending a confirmation email/SMS
      await fetch('/api/send-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          phone,
          productUrl: url,
          condition: `Created: ${condition}`,
          price: condition === 'price_drop' ? targetPrice : 'In Stock'
        })
      });

    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `alerts/${alertId}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1e293b] font-sans selection:bg-[#fbbf24] selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#6366f1] rounded-full" />
              <span className="text-2xl font-black tracking-tighter text-[#1e293b]">NOTIFY ME</span>
            </div>
            <div className="hidden md:flex items-center gap-10 text-[13px] font-bold text-[#64748b]">
              <a href="#how" className="hover:text-[#6366f1] transition-colors tracking-wider uppercase">How it Works</a>
              <a href="#features" className="hover:text-[#6366f1] transition-colors tracking-wider uppercase">Features</a>
              <a href="#pricing" className="hover:text-[#6366f1] transition-colors tracking-wider uppercase">Pricing</a>
              <button className="text-[#0f172a] border-2 border-[#0f172a] px-6 py-2 rounded-lg hover:bg-[#0f172a] hover:text-white transition-all duration-300 font-bold uppercase tracking-tight">
                Log In
              </button>
              <button className="bg-[#0f172a] text-white px-6 py-2.5 rounded-lg hover:bg-[#6366f1] transition-all duration-300 font-bold uppercase tracking-tight">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
            <div className="hero-section">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-[64px] md:text-[84px] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0f172a] mb-8">
                  Price Drop Alert Tool for <span className="text-[#6366f1]">Any Website.</span>
                </h1>
                <p className="text-xl text-[#64748b] mb-12 max-w-xl leading-relaxed">
                  Track price drops on any website. No integrations needed. Paste a link, set a target price, and get <strong className="text-[#0f172a]">restock notification service</strong> alerts instantly.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <form onSubmit={handleSubmit} className="flex p-2 bg-[#f1f5f9] border-2 border-[#e2e8f0] rounded-2xl max-w-2xl">
                  <input 
                    type="url" 
                    placeholder="https://www.nike.com/t/air-max-plus-shoes..." 
                    className="flex-1 bg-transparent px-6 py-4 focus:outline-none text-[#1e293b] font-medium"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                  />
                  <button type="submit" className="bg-[#0f172a] text-white px-10 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-[#6366f1] transition-colors flex items-center gap-2">
                    Get Alerts
                  </button>
                </form>
              </motion.div>
            </div>

            <aside className="bg-[#f8fafc] border border-[#e2e8f0] rounded-[32px] p-10 flex flex-col gap-10">
              <AnimatePresence>
                {isSubmitted && !saveSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-8 bg-[#6366f1] text-white rounded-[24px] shadow-2xl relative overflow-hidden"
                  >
                    <div className="relative z-10">
                      <div className="text-[10px] font-black uppercase tracking-[2px] mb-6 opacity-60">Setup Alert</div>
                      <h3 className="text-2xl font-black mb-8 leading-tight">Where should we send your notifications?</h3>
                      
                      <div className="space-y-6">
                        <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                          <label className="block text-[10px] font-black uppercase tracking-wider mb-2 opacity-60">Email Address</label>
                          <div className="flex items-center gap-3">
                            <Mail className="w-4 h-4 opacity-40" />
                            <input 
                              type="email" 
                              placeholder="you@email.com" 
                              className="bg-transparent w-full focus:outline-none placeholder:text-white/30 font-bold"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                          <label className="block text-[10px] font-black uppercase tracking-wider mb-2 opacity-60">Phone Number (Optional)</label>
                          <div className="flex items-center gap-3">
                            <Smartphone className="w-4 h-4 opacity-40" />
                            <input 
                              type="tel" 
                              placeholder="+1 (555) 000-0000" 
                              className="bg-transparent w-full focus:outline-none placeholder:text-white/30 font-bold"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <button 
                            onClick={() => setCondition('price_drop')}
                            className={`p-4 rounded-xl font-bold text-xs uppercase tracking-widest border-2 transition-all ${condition === 'price_drop' ? 'bg-white text-[#6366f1] border-white' : 'bg-transparent border-white/20 text-white'}`}
                          >
                            Price Drop
                          </button>
                          <button 
                            onClick={() => setCondition('restock')}
                            className={`p-4 rounded-xl font-bold text-xs uppercase tracking-widest border-2 transition-all ${condition === 'restock' ? 'bg-white text-[#6366f1] border-white' : 'bg-transparent border-white/20 text-white'}`}
                          >
                            Restock
                          </button>
                        </div>

                        {condition === 'price_drop' && (
                          <div className="bg-white/10 p-4 rounded-xl border border-white/20">
                            <label className="block text-[10px] font-black uppercase tracking-wider mb-2 opacity-60">Target price ($)</label>
                            <input 
                              type="number" 
                              placeholder="99.99" 
                              className="bg-transparent w-full focus:outline-none placeholder:text-white/30 font-bold"
                              value={targetPrice}
                              onChange={(e) => setTargetPrice(e.target.value)}
                            />
                          </div>
                        )}

                        <button 
                          onClick={handleSaveAlert}
                          disabled={!email || isSaving}
                          className="w-full bg-[#0f172a] text-white py-5 rounded-2xl font-black uppercase tracking-[2px] text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                          {isSaving ? <Loader2 className="animate-spin" /> : <Bell className="w-5 h-5" />}
                          Start Monitoring
                        </button>
                      </div>
                    </div>
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[60px] translate-x-12 -translate-y-12" />
                  </motion.div>
                )}

                {saveSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-10 bg-emerald-500 text-white rounded-[24px] shadow-2xl text-center"
                  >
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-black mb-4">Alert Created!</h3>
                    <p className="text-emerald-100 font-bold mb-8">We'll send your first <strong>restock notification service</strong> or price alert to {email} shortly.</p>
                    <button 
                      onClick={() => { setIsSubmitted(false); setSaveSuccess(false); setUrl(''); setEmail(''); }}
                      className="bg-[#0f172a] px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs"
                    >
                      Track Another
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <section className="pain-point">
                <div className="text-[11px] font-bold uppercase tracking-[2px] text-[#6366f1] mb-4">The Problem</div>
                <h2 className="text-[28px] font-extrabold text-[#0f172a] leading-tight mb-4 tracking-[-0.02em]">Stop missing price drops.</h2>
                <p className="text-[15px] text-[#334155] leading-relaxed">
                  Stop manually checking pages. Most <strong>price drop tracking software</strong> is locked to one site. We monitor everything.
                </p>
              </section>

              <section className="pricing">
                <div className="text-[11px] font-bold uppercase tracking-[2px] text-[#6366f1] mb-6">Simple Pricing</div>
                <div className="grid gap-4">
                  <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] flex justify-between items-center">
                    <div>
                      <div className="font-bold text-[#0f172a]">Free Plan</div>
                      <div className="text-xs text-[#64748b]">3 Price Drop Alerts</div>
                    </div>
                    <div className="text-2xl font-extrabold text-[#0f172a]">$0</div>
                  </div>
                  <div className="bg-[#eef2ff] p-6 rounded-2xl border border-[#6366f1] flex justify-between items-center ring-1 ring-[#6366f1]">
                    <div>
                      <div className="font-bold text-[#0f172a]">Pro Subscription</div>
                      <div className="text-xs text-[#64748b]">Unlimited Restock Alerts</div>
                    </div>
                    <div className="text-2xl font-extrabold text-[#0f172a]">$9<span className="text-sm font-normal opacity-50">/mo</span></div>
                  </div>
                </div>
              </section>

              <section className="viral">
                <div className="text-[11px] font-bold uppercase tracking-[2px] text-[#6366f1] mb-4">Viral Features</div>
                <p className="text-[14px] text-[#475569]">Share your <strong>out-of-stock monitoring alerts</strong> with friends. Turn shopping into a shared team sport.</p>
              </section>
            </aside>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how" className="py-24 border-t border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { num: "01", text: "Paste any product URL from Amazon, Nike, or local stores." },
              { num: "02", text: "Set your price drop or back in stock alert condition." },
              { num: "03", text: "Get real-time deal alerts for online shopping direct to you." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="font-serif italic text-6xl text-[#e2e8f0] leading-none mb-2">{step.num}</div>
                <div className="text-base font-bold text-[#1e293b] leading-snug">{step.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Detail */}
      <section id="features" className="py-24 bg-[#0f172a] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-white/10">
                <Zap className="w-3 h-3 text-[#6366f1]" /> All-in-one Toolkit
              </div>
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-[-0.03em] mb-12">
                Price tracking SaaS for shoppers.
              </h2>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-[#6366f1] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#6366f1]/20">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Back in stock alert for any product</h3>
                    <p className="text-slate-400">Never wait for restocks again. Get instant restock notification service updates for high-demand items.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 border border-white/10">
                    <TrendingDown className="w-6 h-6 text-[#6366f1]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Price drop alert for any product</h3>
                    <p className="text-slate-400">Our deal alert for online shopping captures historical data to show you if it's truly a good deal.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-[32px] p-10 shadow-3xl text-[#0f172a] rotate-2 relative z-20 border border-[#e2e8f0]">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#eef2ff] rounded-xl flex items-center justify-center text-[#6366f1]">
                      <Bell className="w-5 h-5" />
                    </div>
                    <div className="font-black text-sm uppercase tracking-tight">Price Drop Alert</div>
                  </div>
                  <div className="text-[10px] bg-emerald-100 text-emerald-700 font-black px-2 py-1 rounded">MATCH FOUND</div>
                </div>
                <div className="space-y-8">
                  <div className="flex gap-5 items-center">
                    <div className="w-24 h-24 bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] flex items-center justify-center">
                      <Smartphone className="text-[#6366f1] w-8 h-8 opacity-20" />
                    </div>
                    <div className="flex-1">
                      <div className="text-lg font-black text-[#0f172a] leading-tight">iPhone 15 Pro Max</div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-2xl font-black text-[#6366f1]">$999</span>
                        <span className="text-sm line-through text-[#64748b]">$1199</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-[#0f172a] text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#6366f1] transition-all">
                    View Deal
                  </button>
                </div>
              </div>
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#6366f1]/20 rounded-full blur-[100px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Branding & SEO Pills */}
      <footer className="py-24 bg-white border-t border-[#e2e8f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 bg-[#6366f1] rounded-full" />
                <span className="text-2xl font-black tracking-tighter text-[#1e293b]">NOTIFY ME</span>
              </div>
              <p className="text-[#64748b] text-sm font-medium leading-relaxed">
                Empowering shoppers with real-time **price tracking SaaS** data. Never overpay again.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:max-w-xl justify-end">
              {[
                "price drop alert tool",
                "track price drop any website",
                "restock notification service",
                "back in stock alert",
                "price tracking SaaS for shoppers",
                "deal alert for online shopping",
                "out-of-stock monitoring alerts"
              ].map(pill => (
                <span key={pill} className="bg-[#f1f5f9] border border-[#e2e8f0] rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#64748b]">
                  {pill}
                </span>
              ))}
            </div>
          </div>
          <div className="pt-8 border-t border-[#e2e8f0] flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-[#64748b]">
              <a href="#" className="hover:text-[#6366f1]">Privacy</a>
              <a href="#" className="hover:text-[#6366f1]">Terms</a>
              <a href="#" className="hover:text-[#6366f1]">Cookie Policy</a>
            </div>
            <p className="text-[#a8a29e] text-[11px] font-bold">© 2026 NOTIFY ME LABS. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
