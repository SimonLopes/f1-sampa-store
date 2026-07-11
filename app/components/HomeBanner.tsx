"use client";

import Link from "next/link";

export default function HomeBanner() {
  return (
    <div className="rounded-lg overflow-hidden bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfKtyXVkW6EUXX3A0yTW1BgVjf17WkzhC_fCqvmZDSjCYQGqTGRJUlUy7W&s=10')] bg-cover bg-center p-8 py-20 text-white">
      <h2 className="text-3xl font-bold">GP São Paulo Novembro</h2>
      <div className="mt-4 inline-flex gap-2">
        <Link href="/products" className="bg-black/60 px-4 py-2 rounded">
          Ver Catálogo
        </Link> 
      </div>
    </div>
  );
}
