"use client";

import { useMemo, useState, useEffect } from "react";
import HomeBanner from "./components/HomeBanner";
import FilterBar from "./components/FilterBar";
import useCart from "./hooks/useCart";
import Link from "next/link";
import FeaturedList from "./components/FeaturedList";

type Product = {
  id: string;
  name: string;
  team: string;
  price: number;
  rating: number;
  image: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [teamFilter, setTeamFilter] = useState<string>("All");
  const { cart, detailedCart, addToCart, updateQty, removeFromCart, coupon, applyCoupon, shipping, setShipping, subtotal, discount, shippingFee, total, clearCart } = useCart();
  const [couponInput, setCouponInput] = useState(coupon || "");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const inCart = cart.map((c) => c.id);

  const teams = useMemo(() => {
    const set = new Set(products.map((p) => p.team));
    return ["All", ...Array.from(set)];
  }, [products]);

  const filtered = products.filter((p) => teamFilter === "All" || p.team === teamFilter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 p-6 font-sans">
      <header className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold ">F1-Sampa Store</h1>
        </div>
        <div className="flex items-center gap-4">
          <FilterBar teams={teams} teamFilter={teamFilter} setTeamFilter={setTeamFilter} />
          <Link href="/cart" className="relative bg-black text-white px-4 py-2 rounded">
            Carrinho
            <span className="ml-2 inline-block bg-red-500 text-white text-xs rounded-full px-2">{cart.reduce((s, i) => s + i.qty, 0)}</span>
          </Link>
        </div>
      </header>

      <main className=" mx-auto gap-6">
        <section className="">
          <HomeBanner />
          <FeaturedList products={filtered} onAddToCart={addToCart} inCart={inCart} />
          <Link href="/products" className="mt-6 inline-block bg-black text-white px-4 py-2 rounded">Ver todos os produtos</Link>
        </section>

      </main>

      
    </div>
  );
}

