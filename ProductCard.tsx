"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductItem } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import {
  Star,
  ShoppingBag,
  Zap,
  Cpu,
  BatteryCharging,
  Eye,
  Check,
} from "lucide-react";

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = React.useState(false);

  const priceNum = parseFloat(product.price);
  const origPriceNum = product.originalPrice ? parseFloat(product.originalPrice) : null;
  const discountPercent = origPriceNum && origPriceNum > priceNum
    ? Math.round(((origPriceNum - priceNum) / origPriceNum) * 100)
    : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group relative rounded-2xl bg-[#0c1017] border border-cyan-500/20 hover:border-cyan-400 transition-all duration-300 flex flex-col overflow-hidden hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]">
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        {product.badge ? (
          <span className="px-2.5 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold tracking-wider backdrop-blur-md uppercase shadow-[0_0_10px_rgba(0,240,255,0.2)]">
            {product.badge}
          </span>
        ) : (
          <span className="px-2 py-0.5 rounded bg-slate-900/80 text-slate-400 text-[10px] font-mono backdrop-blur-sm uppercase">
            {product.category}
          </span>
        )}

        {discountPercent && (
          <span className="px-2 py-1 rounded-lg bg-red-950/80 border border-red-500/40 text-red-300 text-[11px] font-mono font-bold backdrop-blur-md">
            -{discountPercent}%
          </span>
        )}
      </div>

      {/* Image Preview Container */}
      <Link
        href={`/product/${product.slug}`}
        className="relative h-60 w-full bg-gradient-to-b from-[#111723] to-[#0a0d14] overflow-hidden flex items-center justify-center"
      >
        <Image
          src={product.primaryImage}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-108 transition-transform duration-500"
          unoptimized
        />

        {/* Cyber overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1017] via-transparent to-transparent opacity-80" />

        {/* Quick View Hover Prompt */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
          <span className="px-3.5 py-1.5 rounded-xl bg-cyan-500/90 text-black text-xs font-bold tracking-wider flex items-center space-x-1.5 shadow-[0_0_15px_rgba(0,240,255,0.5)]">
            <Eye className="w-3.5 h-3.5" />
            <span>Tafsilotlar</span>
          </span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Rating & Stock */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <div className="flex items-center space-x-1 text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold text-white text-[11px]">{product.rating || "4.9"}</span>
              <span className="text-slate-500 text-[10px]">({product.reviewCount || 12})</span>
            </div>

            <div className="flex items-center space-x-1">
              <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? "bg-emerald-400 animate-pulse" : "bg-red-400"}`} />
              <span className="text-[10px] text-slate-400 font-mono">
                {product.stock > 0 ? `${product.stock} dona qoldi` : "Tugagan"}
              </span>
            </div>
          </div>

          {/* Product Title */}
          <Link
            href={`/product/${product.slug}`}
            className="text-base font-bold text-white hover:text-cyan-300 transition-colors line-clamp-1 block"
          >
            {product.name}
          </Link>

          {/* Tagline / Subtitle */}
          <p className="text-xs text-slate-400 line-clamp-2 mt-1 min-h-[32px]">
            {product.tagline || product.description.slice(0, 80) + "..."}
          </p>

          {/* Micro Specs Badges HUD */}
          {product.specs && (
            <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-slate-800/80">
              {product.specs.aiChip && (
                <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-cyan-300 font-mono">
                  <Cpu className="w-2.5 h-2.5" />
                  <span className="truncate max-w-[120px]">{product.specs.aiChip.split(" ")[0]}</span>
                </span>
              )}
              {product.specs.batteryLife && (
                <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-mono">
                  <BatteryCharging className="w-2.5 h-2.5 text-emerald-400" />
                  <span>{product.specs.batteryLife.split(" ")[0]}h</span>
                </span>
              )}
              {product.specs.degreeOfFreedom && (
                <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-indigo-300 font-mono">
                  <Zap className="w-2.5 h-2.5" />
                  <span>{product.specs.degreeOfFreedom.split(" ")[0]} DoF</span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Pricing and Action */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div>
            <div className="text-lg sm:text-xl font-extrabold text-cyan-400 font-mono">
              ${priceNum.toFixed(2)}
            </div>
            {origPriceNum && origPriceNum > priceNum && (
              <div className="text-xs text-slate-500 line-through font-mono">
                ${origPriceNum.toFixed(2)}
              </div>
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            disabled={product.stock <= 0}
            className={`p-2.5 sm:px-3 sm:py-2.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer ${
              added
                ? "bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                : "bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-black border border-cyan-500/40 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]"
            } disabled:opacity-40 disabled:cursor-not-allowed`}
            aria-label="Savatchaga qo'shish"
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">Qo&apos;shildi</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Savatcha</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
