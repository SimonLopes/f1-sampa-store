"use client";

import useCart from "../hooks/useCart";

type Product = {
  id: string;
  name: string;
  team: string;
  price: number;
  rating: number;
  image: string;
};

type Props = {
  products: Product[];
  onRemoveToCart: (id: string) => void;
  onAddToCart: (id: string) => void;
  inCart?: string[];
};

export default function CatalogList({ products, onAddToCart, onRemoveToCart, inCart = [] }: Props) {
  const cart = useCart().cart;
  return (
    <div>
      <h3 className="mt-6 mb-3 text-xl font-semibold">Catálogo Completo</h3>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
        {products.map((p) => (
          <article key={p.id} className="border rounded p-4 bg-white shadow-sm flex gap-4">
            <img src={p.image} alt={p.name} className="w-28 h-20 object-cover rounded" />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium">{p.name}</h4>
                  <p className="text-sm text-zinc-500">{p.team}</p>
                </div>
                <div className="text-right">
                  <div className="font-semibold">R$ {p.price.toFixed(2)}</div>
                  <div className="text-xs text-yellow-600">★ {p.rating}</div>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                {inCart.includes(p.id) ? (<><button onClick={() => onAddToCart(p.id)}>-</button><p>{cart.find((c) => c.id === p.id)?.qty}</p><button onClick={() => onAddToCart(p.id)}>+</button></>) : (<button onClick={() => onAddToCart(p.id)} className="px-3 py-1 bg-green-600 text-white rounded">Adicionar</button>)}
                {inCart.includes(p.id) && <button onClick={() => onRemoveToCart(p.id)} className="px-3 py-1 border rounded text-sm">Remover</button>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
