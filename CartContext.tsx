"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CartItem, ProductItem } from "@/lib/types";

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: ProductItem, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  grandTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  appliedPromo: {
    code: string;
    discountPercent: number;
    discountAmount: number;
    description?: string;
  } | null;
  applyPromoCode: (code: string) => Promise<{ success: boolean; message: string }>;
  removePromoCode: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountPercent: number;
    discountAmount: number;
    description?: string;
  } | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("roboshop_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
      const savedPromo = localStorage.getItem("roboshop_promo");
      if (savedPromo) {
        setAppliedPromo(JSON.parse(savedPromo));
      }
    } catch (e) {
      console.error("Failed to parse cart from storage", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage whenever cart updates
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem("roboshop_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to storage", e);
    }
  }, [cart, isInitialized]);

  // Save promo to storage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      if (appliedPromo) {
        localStorage.setItem("roboshop_promo", JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem("roboshop_promo");
      }
    } catch (e) {
      console.error("Failed to save promo to storage", e);
    }
  }, [appliedPromo, isInitialized]);

  const addToCart = (product: ProductItem, quantity = 1, selectedColor?: string) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prevCart, { product, quantity, selectedColor: selectedColor || "Cyber Titanium" }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce(
    (sum, item) => sum + parseFloat(item.product.price) * item.quantity,
    0
  );

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountPercent > 0) {
      discountAmount = (subtotal * appliedPromo.discountPercent) / 100;
    } else if (appliedPromo.discountAmount > 0) {
      discountAmount = appliedPromo.discountAmount;
    }
  }

  // Free shipping for orders over $500, otherwise $25 flat cyber delivery
  const shippingFee = subtotal === 0 || subtotal > 500 ? 0 : 25;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const applyPromoCode = async (code: string) => {
    if (!code || !code.trim()) {
      return { success: false, message: "Iltimos, promokodni kiriting" };
    }

    try {
      const res = await fetch("/api/promos/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim().toUpperCase(), cartSubtotal: subtotal }),
      });

      const data = await res.json();
      if (data.success) {
        setAppliedPromo({
          code: data.promoCode,
          discountPercent: data.discountPercent,
          discountAmount: parseFloat(data.discountAmount || "0"),
          description: data.description,
        });
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || "Noto'g'ri promokod" };
      }
    } catch {
      return { success: false, message: "Promokodni tekshirishda xatolik yuz berdi" };
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        discountAmount,
        shippingFee,
        grandTotal,
        isCartOpen,
        setIsCartOpen,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
