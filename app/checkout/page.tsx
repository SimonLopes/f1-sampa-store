"use client";

import Link from "next/link";
import { useState } from "react";
import useCart from "../hooks/useCart";

export default function CheckoutPage() {
  const { detailedCart, subtotal, discount, shippingFee, total, shipping, setShipping, clearCart } = useCart();
  const [info, setInfo] = useState({ name: "", address: "" });
  const [payment, setPayment] = useState<"card" | "pix">("card");
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (detailedCart.length === 0) return setMsg("Carrinho vazio.");
    if (!info.name) return setMsg("Preencha o nome.");
    if (shipping === "home" && !info.address) return setMsg("Preencha o endereço.");

    setMsg("Processando pagamento...");
    setTimeout(() => {
      setMsg(`Pedido confirmado — Total R$ ${total.toFixed(2)}. Retirada: ${shipping === 'pickup' ? 'Interlagos' : 'Entrega em endereço informado'}`);
      clearCart();
    }, 900);
  }

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Checkout</h1>
        <nav className="flex gap-3 items-center">
          <Link href="/">Home</Link>
          <Link href="/cart">Carrinho</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-white rounded p-4">
          <h2 className="font-semibold mb-3">Informações de Entrega</h2>
          <form onSubmit={submit}>
            <input className="w-full border rounded px-2 py-1 mt-2" placeholder="Nome" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
            {shipping === "home" && (
              <input className="w-full border rounded px-2 py-1 mt-2" placeholder="Endereço em São Paulo" value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} />
            )}
            <div className="mt-4">
              <div className="text-sm">Entrega</div>
              <label className="flex items-center gap-2 mt-1"><input type="radio" name="ship" checked={shipping === 'home'} onChange={() => setShipping('home')} /> Receber em Casa (R$25)</label>
              <label className="flex items-center gap-2 mt-1"><input type="radio" name="ship" checked={shipping === 'pickup'} onChange={() => setShipping('pickup')} /> Retirar no Stand (Interlagos) — Grátis</label>
            </div>

            <div className="mt-4">
              <div className="text-sm">Pagamento</div>
              <label className="flex items-center gap-2 mt-1"><input type="radio" name="pay" checked={payment === 'card'} onChange={() => setPayment('card')} /> Cartão</label>
              <label className="flex items-center gap-2 mt-1"><input type="radio" name="pay" checked={payment === 'pix'} onChange={() => setPayment('pix')} /> Pix</label>
            </div>

            <div className="mt-4 flex gap-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Confirmar Pedido</button>
              <button type="button" className="px-4 py-2 border rounded" onClick={() => clearCart()}>Cancelar</button>
            </div>
          </form>
          {msg && <div className="mt-3 text-sm text-green-700">{msg}</div>}
        </section>

        <aside className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-semibold">Resumo da Compra</h4>
          <div className="mt-3 text-right">
            <div>Subtotal: R$ {subtotal.toFixed(2)}</div>
            <div>Desconto: -R$ {discount.toFixed(2)}</div>
            <div>Frete: R$ {shippingFee.toFixed(2)}</div>
            <div className="font-bold mt-2">Total: R$ {total.toFixed(2)}</div>
          </div>
        </aside>
      </main>
    </div>
  );
}
