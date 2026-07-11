"use client";

import React, { createContext, useEffect, useMemo, useState } from "react";
import products from "../../data/products";

type CartItem = { id: string; qty: number };

type CartContextType = {
  cart: CartItem[];
  detailedCart: any[];
  addToCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  coupon: string;
  applyCoupon: (code: string) => boolean;
  shipping: "home" | "pickup";
  setShipping: (s: "home" | "pickup") => void;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
};

export const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState("");
  const [shipping, setShipping] = useState<"home" | "pickup">("home");

  useEffect(() => {
    const raw = localStorage.getItem("f1sampa_cart_v1");
    if (raw) setCart(JSON.parse(raw));
    const cp = localStorage.getItem("f1sampa_coupon_v1");
    if (cp) setCoupon(cp);
    const sh = localStorage.getItem("f1sampa_shipping_v1");
    if (sh === "home" || sh === "pickup") setShipping(sh);
  }, []);

  useEffect(() => {
    localStorage.setItem("f1sampa_cart_v1", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("f1sampa_coupon_v1", coupon);
  }, [coupon]);

  useEffect(() => {
    localStorage.setItem("f1sampa_shipping_v1", shipping);
  }, [shipping]);

  function addToCart(id: string) {
    setCart((c) => {
      const found = c.find((x) => x.id === id);
      if (found) return c.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x));
      return [...c, { id, qty: 1 }];
    });
  }

  function updateQty(id: string, qty: number) {
    if (qty <= 0) return removeFromCart(id);
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty } : x)));
  }

  function removeFromCart(id: string) {
    setCart((c) => c.filter((x) => x.id !== id));
  }

  function clearCart() {
    setCart([]);
    localStorage.removeItem("f1sampa_cart_v1");
  }

  function applyCoupon(code: string) {
    const cleaned = code.trim().toUpperCase();
    if (cleaned === "INTERLAGOS10") {
      setCoupon(cleaned);
      return true;
    }
    return false;
  }

  const detailedCart = useMemo(() => {
    return cart.map((item) => {
      const p = products.find((x) => x.id === item.id)!;
      return { ...p, qty: item.qty } as any;
    });
  }, [cart]);

  const subtotal = useMemo(() => detailedCart.reduce((s, it) => s + it.price * it.qty, 0), [detailedCart]);
  const discount = useMemo(() => (coupon.trim().toUpperCase() === "INTERLAGOS10" ? subtotal * 0.1 : 0), [coupon, subtotal]);
  const shippingFee = useMemo(() => (shipping === "home" && detailedCart.length > 0 ? 25 : 0), [shipping, detailedCart]);
  const total = useMemo(() => Math.max(0, subtotal - discount + shippingFee), [subtotal, discount, shippingFee]);

  const value: CartContextType = {
    cart,
    detailedCart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    coupon,
    applyCoupon,
    shipping,
    setShipping,
    subtotal,
    discount,
    shippingFee,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
