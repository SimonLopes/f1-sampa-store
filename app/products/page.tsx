"use client";

import { useMemo, useState, useEffect } from "react";
import FilterBar from "../components/FilterBar";
import useCart from "../hooks/useCart";
import Link from "next/link";
import CatalogList from "../components/CatalogList";

type Product = {
  id: string;
  name: string;
  team: string;
  price: number;
  rating: number;
  image: string;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart, removeFromCart } = useCart();
  const [teamFilter, setTeamFilter] = useState<string>("All");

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

  const teams = useMemo(() => {
    const set = new Set(products.map((p) => p.team));
    return ["All", ...Array.from(set)];
  }, [products]);

  const filtered = products.filter((p) => teamFilter === "All" || p.team === teamFilter);

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <nav className="flex gap-3 items-center">
          <Link href="/">Home</Link>
          <Link href="/cart" className="relative bg-black text-white px-4 py-2 rounded">
            Carrinho
            <span className="ml-2 inline-block bg-red-500 text-white text-xs rounded-full px-2">{cart.reduce((s, i) => s + i.qty, 0)}</span>
          </Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto">
        <FilterBar teams={teams} teamFilter={teamFilter} setTeamFilter={setTeamFilter} />
        <CatalogList products={filtered} onAddToCart={addToCart} onRemoveToCart={removeFromCart} inCart={cart.map((c) => c.id)} />
      </main>
    </div>
  );
}
