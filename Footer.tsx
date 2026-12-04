"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bot, Shield, Zap, Send, CheckCircle2, Lock, Cpu, Radio, Sparkles } from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";

export default function Footer() {
  const { setIsAuthModalOpen } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#05070c] border-t border-cyan-500/20 text-slate-400 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Cyber Newsletter Banner */}
      <div className="border-b border-cyan-500/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-r from-cyan-950/40 via-[#0b1220] to-blue-950/40 border border-cyan-500/30 p-8 sm:p-12 relative overflow-hidden shadow-[0_0_40px_rgba(0,240,255,0.1)]">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ROBOTIKA KLUBI MAXSUS IMTIYOZI</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Birinchi buyurtmangiz uchun <span className="text-cyan-400">15% chegirma</span> oling!
            </h3>
            <p className="text-sm text-slate-300 mt-2 mb-6">
              Yangi bionik texnologiyalar, eksklyuziv chegirmalar va yangi robot relizlari haqida birinchi bo&apos;lib xabardor bo&apos;ling.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-sm flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span>Rahmat! Sizning maxsus kodingiz: <strong className="font-mono text-white bg-black/60 px-2 py-0.5 rounded border border-cyan-500/40">NEON15</strong></span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Elektron pochtangizni kiriting..."
                  required
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950/90 border border-cyan-500/30 focus:border-cyan-400 text-sm text-white placeholder-slate-500 outline-none font-mono"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-sm tracking-wide transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>A&apos;zo bo&apos;lish</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <Bot className="w-6 h-6 text-cyan-400" />
              </div>
              <span className="text-xl font-extrabold text-white">
                ROBO<span className="text-cyan-400">VERSE</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Sun&apos;iy intellekt va bionik robotlar platformasi. O&apos;zbekiston va butun dunyo bo&apos;ylab ilg&apos;or avtonom robotlar, kiber hamrohlar va dronlar yetkazib berish markazi.
            </p>
            <div className="flex items-center space-x-3 text-xs text-cyan-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Barcha tizimlar barqaror faoliyat yuritmoqda</span>
            </div>
          </div>

          {/* Col 1 */}
          <div>
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-4">
              Robotlar
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/catalog?category=humanoids" className="hover:text-cyan-400 transition-colors">
                  Bionik Gumanoidlar
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=quadrupeds" className="hover:text-cyan-400 transition-colors">
                  Kiber To&apos;rt Oyoqli Itlar
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=companions" className="hover:text-cyan-400 transition-colors">
                  AI Hamroh Stol Robotlari
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=drones" className="hover:text-cyan-400 transition-colors">
                  Avtonom VTOL Dronlar
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=bionics" className="hover:text-cyan-400 transition-colors">
                  Bionik Protez & Qo&apos;llar
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-4">
              Xizmatlar & Kafolat
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-slate-400">3 Yillik CyberCare Kafolati</span>
              </li>
              <li>
                <span className="text-slate-400">24/7 Dasturiy Yangilanish (OTA)</span>
              </li>
              <li>
                <span className="text-slate-400">Maxsus Laboratoriya Sozlamasi</span>
              </li>
              <li>
                <span className="text-slate-400">ROS2 & Python Dasturlash API</span>
              </li>
              <li>
                <span className="text-slate-400">Tezyurar Xavfsiz Transport</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Admin & Quick Links */}
          <div>
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-4">
              Boshqaruv & Aloqa
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center space-x-1.5 text-left font-mono"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Admin Kirish (2013404)</span>
                </button>
              </li>
              <li>
                <span className="text-slate-400">Toshkent Cyber Hub, Navoiy 42</span>
              </li>
              <li>
                <span className="text-slate-400">+998 (71) 200-40-40</span>
              </li>
              <li>
                <span className="text-slate-400">support@roboshop.tech</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} ROBOVERSE Next-Gen Robotics. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center space-x-4">
            <span className="font-mono text-[11px] text-cyan-400/80">CyberOS v5.2 Ready</span>
            <span>•</span>
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="text-slate-400 hover:text-cyan-400 transition-colors text-xs font-mono"
            >
              Admin Kod: 2013404
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
