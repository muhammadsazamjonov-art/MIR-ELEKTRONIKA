"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  CheckCircle,
  Truck,
  Sparkles,
} from "lucide-react";

export default function SlideOutCart() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    grandTotal,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;

    setIsApplying(true);
    setPromoMsg(null);
    const result = await applyPromoCode(promoInput);
    setIsApplying(false);

    if (result.success) {
      setPromoMsg({ type: "success", text: result.message });
      setPromoInput("");
    } else {
      setPromoMsg({ type: "error", text: result.message });
    }
  };

  const freeShippingThreshold = 500;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0a0d14] border-l border-cyan-500/30 text-slate-100 flex flex-col shadow-[0_0_50px_rgba(0,240,255,0.2)]">
          {/* Header */}
          <div className="p-5 border-b border-cyan-500/20 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">CYBER SAVATCHA</h2>
                <p className="text-xs text-slate-400">
                  {cart.length === 0 ? "Savatingiz bo'sh" : `${cart.length} xil robot mahsuloti`}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free shipping progress bar */}
          {cart.length > 0 && (
            <div className="px-5 py-3 bg-cyan-950/20 border-b border-cyan-500/15">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="flex items-center space-x-1.5 text-slate-300">
                  <Truck className="w-4 h-4 text-cyan-400" />
                  <span>
                    {remainingForFreeShipping > 0
                      ? `Bepul yetkazish uchun yana $${remainingForFreeShipping.toFixed(2)} kerak`
                      : "🎉 Bepul tezyurar yetkazib berish faollashdi!"}
                  </span>
                </span>
                <span className="text-cyan-400 font-mono font-bold text-[11px]">
                  {progressToFreeShipping >= 100 ? "100%" : `${Math.round(progressToFreeShipping)}%`}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          )}

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400/60 shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-200">Savatchangiz bo&apos;sh</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Eng so&apos;nggi AI bionik robotlar va kiber dronlarni ko&apos;rish uchun do&apos;konimizga marhamat qiling.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wide transition-all"
                >
                  Robotlarni Ko&apos;rish
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 transition-all flex space-x-3 relative group"
                >
                  <div className="w-20 h-20 rounded-lg bg-slate-950 border border-cyan-500/20 overflow-hidden relative flex-shrink-0">
                    <Image
                      src={item.product.primaryImage}
                      alt={item.product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between pr-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-xs font-semibold text-white hover:text-cyan-400 transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-500 hover:text-red-400 transition-colors p-1"
                          title="O'chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-400 capitalize mt-0.5">
                        {item.product.category} • {item.selectedColor || "Titanium"}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center space-x-1 border border-cyan-500/30 rounded-lg bg-slate-950/80 px-1 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-slate-400 hover:text-cyan-400 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold text-white px-2">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-slate-400 hover:text-cyan-400 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-mono font-bold text-cyan-400">
                          ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-[10px] text-slate-500">
                            ${parseFloat(item.product.price).toFixed(2)} / dona
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-cyan-500/20 bg-slate-900/80 space-y-4">
              {/* Promo code form */}
              <div>
                {appliedPromo ? (
                  <div className="p-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2 text-cyan-300">
                      <Tag className="w-4 h-4 text-cyan-400" />
                      <div>
                        <span className="font-mono font-bold">{appliedPromo.code}</span>
                        <span className="text-slate-400 ml-1.5">
                          (-{appliedPromo.discountPercent}% / -${discountAmount.toFixed(2)})
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={removePromoCode}
                      className="text-xs text-red-400 hover:text-red-300 underline font-mono"
                    >
                      Bekor qilish
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="space-y-2">
                    <div className="flex space-x-2">
                      <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                          <Tag className="w-3.5 h-3.5" />
                        </div>
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                          placeholder="Promokod (masalan: ROBO2026)"
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-cyan-400 text-xs text-white placeholder-slate-500 font-mono outline-none uppercase"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isApplying || !promoInput.trim()}
                        className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold transition-all disabled:opacity-40 cursor-pointer"
                      >
                        {isApplying ? "..." : "Qo'llash"}
                      </button>
                    </div>

                    {promoMsg && (
                      <p
                        className={`text-[11px] ${
                          promoMsg.type === "success" ? "text-emerald-400" : "text-red-400"
                        }`}
                      >
                        {promoMsg.text}
                      </p>
                    )}
                  </form>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Oraliq summa (Subtotal):</span>
                  <span className="font-mono text-slate-200">${subtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span className="flex items-center space-x-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Promokod chegirmasi:</span>
                    </span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Cyber Yetkazish:</span>
                  <span className="font-mono text-slate-200">
                    {shippingFee === 0 ? (
                      <span className="text-cyan-400 font-semibold">BEPUL</span>
                    ) : (
                      `$${shippingFee.toFixed(2)}`
                    )}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-white">
                  <span>Jami (Total):</span>
                  <span className="font-mono text-cyan-400 text-base">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Checkout button */}
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center justify-center space-x-2 text-center"
              >
                <span>Buyurtmani Rasmiylashtirish</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
