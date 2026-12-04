import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SlideOutCart from "@/components/SlideOutCart";
import AdminPasscodeModal from "@/components/AdminPasscodeModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "ROBOVERSE // Next-Gen AI & Robotics Store",
  description:
    "Premium robotics storefront for autonomous humanoid robots, cybernetic quadrupeds, AI desktop companions, VTOL drones, and neural bionics. Equipped with real-time telemetry, admin command center, and cyber discount passes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="bg-[#07090e] text-slate-100 min-h-screen flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
        <AdminAuthProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <SlideOutCart />
            <AdminPasscodeModal />
          </CartProvider>
        </AdminAuthProvider>
      </body>
    </html>
  );
}
