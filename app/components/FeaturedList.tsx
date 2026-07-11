"use client";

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
  onAddToCart: (id: string) => void;
  inCart?: string[];
};

export default function FeaturedList({ products, onAddToCart, inCart = [] }: Props) {
  const highlights = products.slice(0, 2);

  return (
    <div>
      <h3 className="mt-6 mb-3 text-xl font-semibold">Destaques</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {highlights.map((p) => (
          <div key={p.id} className="border rounded p-3 bg-white flex gap-3">
            <img src={p.image} alt={p.name} className="w-28 h-20 object-cover rounded" />
            <div className="flex-1">
              <div className="font-medium">{p.name}</div>
              {inCart.includes(p.id) && <div className="text-xs text-blue-700 bg-blue-100 inline-block px-2 py-0.5 rounded mt-1">No carrinho</div>}
              <div className="text-xs text-zinc-500">{p.team}</div>
              <div className="mt-2 flex items-center justify-between">
                <div className="font-semibold">R$ {p.price.toFixed(2)}</div>
                <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={() => onAddToCart(p.id)}>Adicionar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
