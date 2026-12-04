"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bot,
  Sparkles,
  Zap,
  Cpu,
  ShieldCheck,
  Radio,
  ArrowRight,
  Search,
  Filter,
  Star,
  CheckCircle2,
  Copy,
  Check,
  Eye,
  ShoppingBag,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import BotFinderModal from "@/components/BotFinderModal";
import { useCart } from "@/context/CartContext";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { ProductItem } from "@/lib/types";

export default function HomePage() {
  const { addToCart } = useCart();
  const { setIsAuthModalOpen } = useAdminAuth();

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [isBotFinderOpen, setIsBotFinderOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, sortBy]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = `/api/products?sort=${sortBy}`;
      if (selectedCategory !== "all") {
        url += `&category=${selectedCategory}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (e) {
      console.error("Error fetching products:", e);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      (p.tagline && p.tagline.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const featuredRobot = products.find((p) => p.slug === "nexus-v9-humanoid") || products[0];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const categoriesList = [
    { id: "all", label: "Barcha Robotlar", icon: "🌌" },
    { id: "humanoids", label: "Bionik Gumanoidlar", icon: "🤖" },
    { id: "quadrupeds", label: "Kiber Itlar (Quadrupeds)", icon: "🐕" },
    { id: "companions", label: "AI Hamroh Stol Botlari", icon: "✨" },
    { id: "drones", label: "Avtonom VTOL Dronlar", icon: "🛸" },
    { id: "bionics", label: "Bionik Protez & Qo'llar", icon: "🦾" },
  ];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 cyber-grid-bg">
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-8 sm:pt-16 pb-16 sm:pb-24 overflow-hidden border-b border-cyan-500/20">
        {/* Glow ambient background elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 text-xs font-mono shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-semibold tracking-wider">NEXT-GEN AI ROBOTICS STORE</span>
                <span className="hidden sm:inline text-slate-500">|</span>
                <span className="hidden sm:inline text-slate-300 font-sans">2026 Nashri</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Kelajakning <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 neon-text-blue">Bionik Robotlari</span> va AI Hamrohlari
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Avtonom gumanoidlar, to&apos;rt oyoqli kiber itlar, aqlli stol hamrohlari va VTOL dronlar. 320 TOPS neyron hisoblash kuchi va 3 yillik kafolat bilan.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  href="/catalog"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-extrabold text-sm tracking-wide transition-all shadow-[0_0_30px_rgba(0,240,255,0.45)] flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Robotlarni Ko&apos;rish</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => setIsBotFinderOpen(true)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-cyan-950/40 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 font-bold text-sm tracking-wide transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.15)]"
                >
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>AI Robot Tanlash</span>
                </button>

                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="w-full sm:w-auto px-4 py-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-300 text-xs font-mono transition-all flex items-center justify-center space-x-1.5"
                  title="Admin Passcode: 2013404"
                >
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>Admin (2013404)</span>
                </button>
              </div>

              {/* Telemetry quick indicators */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-800/80 text-left max-w-lg mx-auto lg:mx-0">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-cyan-500/15">
                  <div className="text-cyan-400 font-mono font-bold text-sm sm:text-base">320 TOPS</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Neural AI Core</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-cyan-500/15">
                  <div className="text-cyan-400 font-mono font-bold text-sm sm:text-base">3 YIL</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">CyberCare Kafolat</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-cyan-500/15">
                  <div className="text-cyan-400 font-mono font-bold text-sm sm:text-base">99.9%</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Avtonom Ish</div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Showcase */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-b from-cyan-500/15 via-[#0b111c] to-black p-1 border border-cyan-500/40 shadow-[0_0_50px_rgba(0,240,255,0.25)] overflow-hidden group">
                <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#07090e]">
                  <Image
                    src="/images/hero-robot.png"
                    alt="NEXUS Bionic Humanoid"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    priority
                    unoptimized
                  />

                  {/* Cyber Scanline effect */}
                  <div className="scanline-effect absolute inset-0 pointer-events-none" />

                  {/* HUD Overlay Tags */}
                  <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-black/75 border border-cyan-500/40 backdrop-blur-md text-xs font-mono space-y-1">
                    <div className="flex items-center space-x-1.5 text-cyan-300 font-bold">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      <span>NEXUS-V9 CORTEX</span>
                    </div>
                    <div className="text-[10px] text-slate-400">STATUS: CALIBRATED 100%</div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#0c111b]/85 border border-cyan-500/40 backdrop-blur-md flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">NEXUS-V9 Bionic Humanoid</p>
                      <p className="text-[11px] text-cyan-400 font-mono font-bold">$4,999.00 <span className="line-through text-slate-500 text-[10px] ml-1">$5,899</span></p>
                    </div>

                    <Link
                      href="/product/nexus-v9-humanoid"
                      className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                    >
                      Ko&apos;rish
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROMO CODES PERKS BANNER ================= */}
      <section id="promos" className="py-8 bg-gradient-to-r from-[#09111c] via-[#0d1726] to-[#09111c] border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-center md:text-left">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 flex-shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Faol Promokodlar & Maxsus Chegirmalar
                </h3>
                <p className="text-xs text-slate-400">
                  Savatda qo&apos;llang va darhol 20% dan 30% gacha tejab qoling!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {[
                { code: "ROBO2026", discount: "20% OFF", min: "Min $100" },
                { code: "ADMIN2013", discount: "30% OFF", min: "VIP Pass" },
                { code: "NEON15", discount: "15% OFF", min: "Storewide" },
              ].map((promo) => (
                <button
                  key={promo.code}
                  onClick={() => handleCopyCode(promo.code)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 flex items-center space-x-2 text-xs transition-all group cursor-pointer"
                >
                  <span className="font-mono font-extrabold text-cyan-300">{promo.code}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-white font-bold">
                    {promo.discount}
                  </span>
                  {copiedCode === promo.code ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES SECTION ================= */}
      <section id="categories" className="py-14 border-b border-cyan-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-cyan-400 mb-1">
                <Cpu className="w-3.5 h-3.5" />
                <span>ROBOTIKA TOIFALARI</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Sizning Missiyangiz Uchun Robotlar
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-xs text-cyan-400 hover:text-cyan-300 font-mono mt-2 sm:mt-0 flex items-center space-x-1"
            >
              <span>Barcha modellarni ko&apos;rish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {[
              {
                id: "humanoids",
                title: "Humanoid Robotlar",
                desc: "28 DoF bipedal bionik harakatlar",
                img: "/images/hero-robot.png",
                count: "4 xil model",
              },
              {
                id: "quadrupeds",
                title: "Kiber Quadrupeds",
                desc: "18.5 km/h patrul va itlar",
                img: "/images/cyber-dog.png",
                count: "3 xil model",
              },
              {
                id: "companions",
                title: "AI Hamroh Botlar",
                desc: "OLED emotsiyalar & smart hub",
                img: "/images/companion-bot.png",
                count: "3 xil model",
              },
              {
                id: "drones",
                title: "Avtonom Dronlar",
                desc: "8K 60fps & 65 min parvoz",
                img: "/images/cyber-drone.png",
                count: "3 xil model",
              },
              {
                id: "bionics",
                title: "Bionik Protezlar",
                desc: "EMG neyron sezgir apparatlar",
                img: "https://images.pexels.com/photos/7688766/pexels-photo-7688766.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
                count: "2 xil model",
              },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-cyan-950/60 border-2 border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.3)]"
                    : "bg-[#0c1017] border border-cyan-500/20 hover:border-cyan-400"
                }`}
              >
                <div className="relative h-28 w-full rounded-xl overflow-hidden mb-3 bg-black">
                  <Image
                    src={cat.img}
                    alt={cat.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{cat.desc}</p>
                  <span className="text-[10px] text-cyan-400 font-mono mt-2 block font-semibold">
                    {cat.count}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MAIN PRODUCTS GRID & FILTERS ================= */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Filter Controls */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-cyan-400 mb-1">
                <Bot className="w-3.5 h-3.5" />
                <span>ROBOSHOP KATALOGI</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Eng So&apos;nggi Robot Modellari
              </h2>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              {/* Search input */}
              <div className="relative flex-1 sm:w-64 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Robot nomi bo'yicha qidiruv..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 focus:border-cyan-400 text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>

              {/* Sort selector */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2 rounded-xl bg-slate-900 border border-slate-700 focus:border-cyan-400 text-xs text-white outline-none cursor-pointer"
                >
                  <option value="featured">Tavsiya etilgan (Featured)</option>
                  <option value="price_asc">Narx: Arzondan Qimmatga</option>
                  <option value="price_desc">Narx: Qimmatdan Arzonga</option>
                  <option value="rating">Reyting bo&apos;yicha</option>
                  <option value="newest">Yangi relizlar</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex overflow-x-auto space-x-2 pb-3 mb-8 no-scrollbar">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                    : "bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
                }`}
              >
                <span>{cat.icon}</span> <span className="ml-1">{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Product Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-96 rounded-2xl bg-slate-900/50 border border-slate-800 animate-pulse" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#0c1017] border border-cyan-500/20 max-w-md mx-auto">
              <Bot className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">Robot topilmadi</h3>
              <p className="text-xs text-slate-400 mt-1">
                Qidiruv so&apos;rovini yoki kategoriyani o&apos;zgartirib ko&apos;ring.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= TECH SPECS HUD SECTION ================= */}
      <section id="specs-hud" className="py-16 bg-[#090d15] border-t border-b border-cyan-500/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>INTERAKTIV TEXNIK HUD</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Sanoat Darajasidagi Robot Hardware Xususiyatlari
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Har bir robotimiz eng so&apos;nggi sensorlar, yuqori buralish momentiga ega motorlar va shifrlangan neyron protsessorlar bilan jihozlangan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Quantum Neural Cortex",
                spec: "320 TOPS NPU",
                desc: "Lokal Multimodal AI modeli ovoz va vizual vazifalarni millisekundlarda qayta ishlaydi.",
                icon: Cpu,
                accent: "text-cyan-400",
              },
              {
                title: "360° Omnidirectional LiDAR",
                spec: "100m Masofa & SLAM",
                desc: "Har qanday xonada yoki notekis tog'li erda 3D real-time xarita yaratish.",
                icon: Radio,
                accent: "text-sky-400",
              },
              {
                title: "Brushless Harmonic Actuators",
                spec: "28 DoF Bo'g'inlar",
                desc: "Insoniy erkinlik darajasidagi bionik harakatlar va yuqori yuk ko'tarish kuchi.",
                icon: Zap,
                accent: "text-blue-400",
              },
              {
                title: "LiFePO4 Rapid Battery",
                spec: "18-24 Soat Ish Vaqti",
                desc: "Avtomatik magnit dok-stansiyaga qaytish va 45 daqiqada 100% zaryad olish.",
                icon: Sparkles,
                accent: "text-emerald-400",
              },
              {
                title: "IP67 Weather Matrix",
                spec: "Titanium & Carbon",
                desc: "Chang, qor va yomg'irga chidamli aviatsiya uglerod tolali monokok korpus.",
                icon: ShieldCheck,
                accent: "text-indigo-400",
              },
              {
                title: "CyberOS 5.2 Enterprise",
                spec: "ROS2 & Python SDK",
                desc: "To'liq ochiq API, kiber xavfsizlik shifrlash va doimiy OTA dasturiy ta'minot.",
                icon: Bot,
                accent: "text-teal-400",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0c111c] border border-cyan-500/20 hover:border-cyan-400 transition-all space-y-3 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                      {feature.spec}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-cyan-400 mb-2">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>MIJOZLAR TAQRIZLARI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Cyber Hamjamiyat Fikrlari
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Jasur Karimov",
                role: "Robotics Engineer (Toshkent)",
                rating: 5,
                comment: "NEXUS-V9 gumanoidi kutilganidan ham ajoyib chiqdi. ROS2 va Python orqali laboratoriya simulyatsiyalarini 1 kunda ulab oldik. Zaryad stansiyasi ham judayam qulay.",
                bot: "NEXUS-V9 Humanoid",
              },
              {
                name: "Dr. Sarah Connor",
                role: "Cybernetic Defense Specialist",
                rating: 5,
                comment: "CYBER-HOUND X4 qiyin zinapoyalarda juda barqaror harakat qiladi. Lidar sensorlari va tungi termal kamerasi xavfsizlik patrulini butunlay avtomatlashtirdi.",
                bot: "CYBER-HOUND X4",
              },
              {
                name: "Alina Z.",
                role: "AI Developer & Tech Enthusiast",
                rating: 5,
                comment: "NEO-SPARK stolimda har doim yonimda turadi. Emotsiyalari judayam yoqimli va Pomodoro rejimida kod yozish paytida chalg'imaslikka yordam beradi!",
                bot: "NEO-SPARK Companion",
              },
            ].map((rev, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0c1017] border border-cyan-500/20 hover:border-cyan-400 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center space-x-1 text-amber-400 mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-white">{rev.name}</p>
                    <p className="text-[11px] text-slate-500">{rev.role}</p>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                    {rev.bot}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bot Finder Quiz Modal */}
      <BotFinderModal
        isOpen={isBotFinderOpen}
        onClose={() => setIsBotFinderOpen(false)}
        products={products}
      />
    </div>
  );
}
