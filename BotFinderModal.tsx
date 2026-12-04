"use client";

import React, { useState } from "react";
import { Bot, Sparkles, CheckCircle, ArrowRight, X, Shield, RefreshCw } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ProductItem } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface BotFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProductItem[];
}

export default function BotFinderModal({ isOpen, onClose, products }: BotFinderModalProps) {
  const { addToCart } = useCart();
  const [step, setStep] = useState(1);
  const [purpose, setPurpose] = useState<string>("");
  const [mobility, setMobility] = useState<string>("");
  const [matchedBot, setMatchedBot] = useState<ProductItem | null>(null);

  if (!isOpen) return null;

  const handlePurposeSelect = (val: string) => {
    setPurpose(val);
    setStep(2);
  };

  const handleMobilitySelect = (val: string) => {
    setMobility(val);
    // Find matching robot based on selection
    let match = products.find((p) => {
      if (val === "bipedal" || purpose === "humanoid") return p.category === "humanoids";
      if (val === "quadruped" || purpose === "patrol") return p.category === "quadrupeds";
      if (val === "aerial" || purpose === "recon") return p.category === "drones";
      if (val === "desktop" || purpose === "companion") return p.category === "companions";
      if (val === "prosthetic" || purpose === "bionic") return p.category === "bionics";
      return true;
    });

    if (!match && products.length > 0) {
      match = products[0];
    }

    setMatchedBot(match || null);
    setStep(3);
  };

  const resetQuiz = () => {
    setStep(1);
    setPurpose("");
    setMobility("");
    setMatchedBot(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#0b0f17] border border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_60px_rgba(0,240,255,0.3)] text-slate-100 overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step Indicator */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">AI ROBOT TANLASH YORDAMCHISI</h3>
            <p className="text-xs text-slate-400">Vazifangiz uchun eng munosib robotni aniqlang</p>
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-cyan-300 font-mono">
              1-Bosqich: Robotdan asosiy foydalanish maqsadingiz nima?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: "humanoid", title: "Avtonom Bionik Gumanoid", desc: "Tadqiqot, ko'p qirrali uy va laboratoriya yordami" },
                { id: "patrol", title: "Patrul & Xavfsizlik", desc: "Qiyin yerlarda harakatlanish va hudud nazorati" },
                { id: "companion", title: "Stol Ustidagi AI Hamroh", desc: "Suhbat, kun tartibi, dasturlash va kayfiyat" },
                { id: "recon", title: "Havo Razvedkasi & Dron", desc: "8K video, xaritalash va uzoq masofali parvoz" },
                { id: "bionic", title: "Bionik Protez & Kuch", desc: "Neyron sezgir protez va manipulyator" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handlePurposeSelect(opt.id)}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-400 hover:bg-cyan-950/30 text-left transition-all group cursor-pointer"
                >
                  <p className="text-xs font-bold text-white group-hover:text-cyan-300">{opt.title}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-cyan-300 font-mono">
              2-Bosqich: Harakatlanish form-faktori qanday bo&apos;lishi kerak?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: "bipedal", title: "Gumanoid (2 Oyoqda Yurguvchi)", desc: "28 DoF bo'g'inlar va bionik qo'llar" },
                { id: "quadruped", title: "To'rt Oyoqli (Kiber It)", desc: "18.5 km/h tezlik va zinadan chiqish" },
                { id: "aerial", title: "VTOL & Dron Parvozi", desc: "65 daqiqa uzluksiz uchish vaqti" },
                { id: "desktop", title: "Kompakt Stol Robot", desc: "OLED emotsiyalar va ovozli muloqot" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleMobilitySelect(opt.id)}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-400 hover:bg-cyan-950/30 text-left transition-all group cursor-pointer"
                >
                  <p className="text-xs font-bold text-white group-hover:text-cyan-300">{opt.title}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="text-xs text-slate-400 hover:text-cyan-300 underline"
            >
              ← Orqaga qaytish
            </button>
          </div>
        )}

        {step === 3 && matchedBot && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/40 flex items-center space-x-2 text-cyan-300 text-xs font-mono">
              <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span>Sizning talablaringizga 99.4% mos keluvchi model aniqlandi!</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-cyan-500/30 flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-28 h-28 rounded-xl bg-black border border-cyan-500/20 overflow-hidden relative flex-shrink-0">
                <Image
                  src={matchedBot.primaryImage}
                  alt={matchedBot.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono uppercase">
                  {matchedBot.category}
                </span>
                <h4 className="text-base font-bold text-white mt-1">{matchedBot.name}</h4>
                <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">{matchedBot.description}</p>
                <p className="text-lg font-mono font-extrabold text-cyan-400 mt-2">
                  ${parseFloat(matchedBot.price).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Link
                href={`/product/${matchedBot.slug}`}
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold text-center transition-all"
              >
                Batafsil Ko&apos;rish
              </Link>
              <button
                onClick={() => {
                  addToCart(matchedBot, 1);
                  onClose();
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)] cursor-pointer"
              >
                Savatchaga Qo&apos;shish
              </button>
            </div>

            <div className="text-center pt-2">
              <button
                onClick={resetQuiz}
                className="text-xs text-slate-500 hover:text-slate-300 inline-flex items-center space-x-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Qaytadan boshlash</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
