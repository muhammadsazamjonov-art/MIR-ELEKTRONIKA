"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAdminAuth } from "@/context/AdminAuthContext";
import {
  Bot,
  ShoppingBag,
  Shield,
  Search,
  Menu,
  X,
  Zap,
  Tag,
  Cpu,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const { setIsAuthModalOpen, isAdminAuthenticated, currentAdmin } = useAdminAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#07090e]/85 backdrop-blur-xl border-b border-cyan-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      {/* Top Cyber Telemetry Bar */}
      <div className="bg-[#0b101a] border-b border-cyan-500/10 px-4 py-1.5 text-[11px] text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <span className="flex items-center space-x-1.5 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00f0ff]" />
              <span className="font-mono uppercase tracking-wider font-semibold text-[10px]">
                NEURAL NET ONLINE v5.2
              </span>
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400">
              ⚡ Bepul Hyperloop yetkazib berish ($500+)
            </span>
            <span className="hidden lg:inline text-slate-600">|</span>
            <span className="hidden lg:inline text-cyan-300 font-mono">
              🎁 Promokod: <strong className="text-white bg-cyan-500/20 px-1 py-0.2 rounded border border-cyan-500/30">ROBO2026</strong> (-20%)
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Quick Admin Access Key Trigger */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="group flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 text-[11px] transition-all cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.15)]"
              title="Admin Panelga Kirish (Kodi: 2013404)"
            >
              <Shield className="w-3 h-3 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="font-mono font-medium">
                {isAdminAuthenticated ? (
                  <span className="text-emerald-300">Admin ({currentAdmin?.username || "Active"})</span>
                ) : (
                  <span>Admin Panel <span className="text-[10px] text-cyan-400/80 font-bold bg-cyan-950/80 px-1 py-0.2 rounded border border-cyan-500/40">2013404</span></span>
                )}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-cyan-500 via-sky-600 to-blue-800 p-0.5 shadow-[0_0_20px_rgba(0,240,255,0.4)] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] transition-all">
              <div className="w-full h-full bg-[#07090e] rounded-[10px] flex items-center justify-center">
                <Bot className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  ROBO<span className="text-cyan-400">VERSE</span>
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  AI TECH
                </span>
              </div>
              <p className="text-[10px] font-mono tracking-widest text-slate-400 hidden sm:block">
                NEXT-GEN ROBOTICS STORE
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <Link
              href="/"
              className="px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
            >
              Bosh Sahifa
            </Link>
            <Link
              href="/catalog"
              className="px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all flex items-center space-x-1"
            >
              <span>Robotlar</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            </Link>
            <Link
              href="/#categories"
              className="px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
            >
              Kategoriyalar
            </Link>
            <Link
              href="/#specs-hud"
              className="px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all"
            >
              Texnik HUD
            </Link>
            <Link
              href="/#promos"
              className="px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all flex items-center space-x-1 text-cyan-400"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Promokodlar</span>
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3">
            {/* Quick Admin Button */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-xs font-medium text-cyan-300 hover:bg-cyan-950/40 transition-all shadow-[0_0_15px_rgba(0,240,255,0.15)]"
            >
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Admin Panel</span>
            </button>

            {/* Slide-out Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 sm:px-4 sm:py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs flex items-center space-x-2 transition-all shadow-[0_0_20px_rgba(0,240,255,0.35)] cursor-pointer"
              aria-label="Savatcha"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Savatcha</span>
              <span className="w-5 h-5 rounded-full bg-black text-cyan-300 flex items-center justify-center font-mono font-bold text-[11px] shadow-inner">
                {totalItems}
              </span>
            </button>

            {/* Mobile burger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
              aria-label="Menyu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-cyan-500/20 bg-[#090c13] px-4 pt-3 pb-6 space-y-3 animate-fade-in">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-400"
          >
            Bosh Sahifa
          </Link>
          <Link
            href="/catalog"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-400"
          >
            Barcha Robotlar Katalogi
          </Link>
          <Link
            href="/#categories"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-400"
          >
            Robot Kategoriyalari
          </Link>
          <Link
            href="/#specs-hud"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-400"
          >
            Texnik Xususiyatlar HUD
          </Link>
          <Link
            href="/#promos"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-cyan-400 hover:bg-cyan-500/10"
          >
            Promokodlar va Chegirmalar
          </Link>
          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAuthModalOpen(true);
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center justify-center space-x-2"
            >
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Admin Panelga Kirish (Kodi: 2013404)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
