"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import useCart from "../hooks/useCart";

export default function CartPage() {
  const { detailedCart, updateQty, removeFromCart, subtotal, discount, shippingFee, total, coupon, applyCoupon, shipping, setShipping, clearCart } = useCart();
  const [couponInput, setCouponInput] = useState(coupon);
  const [couponStatus, setCouponStatus] = useState<null | "success" | "error">(null);

  useEffect(() => setCouponInput(coupon), [coupon]);

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Carrinho</h1>
        <nav className="flex gap-3 items-center">
          <Link href="/">Home</Link>
          <Link href="/products">Produtos</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-white rounded p-4">
          <h2 className="font-semibold mb-3">Itens no Carrinho</h2>
          {detailedCart.length === 0 && <div className="text-sm text-zinc-500">Carrinho vazio.</div>}
          {detailedCart.map((it: any) => (
            <div key={it.id} className="flex items-center justify-between py-3 border-b">
              <div>
                <img src={it.image} alt={it.name} className="w-20 h-16 object-cover rounded" />
              </div>
              <div>
                <div className="font-medium">{it.name}</div>
                <div className="text-xs text-zinc-500">{it.team}</div>
              </div>
              <div className="text-right">
                <div>R$ {(it.price * it.qty).toFixed(2)}</div>
                <div className="flex items-center gap-2 mt-1">
                  <button className="px-2 border rounded" onClick={() => updateQty(it.id, it.qty - 1)}>-</button>
                  <div className="px-2">{it.qty}</div>
                  <button className="px-2 border rounded" onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
                  <button className="ml-2 text-sm text-red-600" onClick={() => removeFromCart(it.id)}>Remover</button>
                </div>
              </div>
            </div>
          ))}
        </section>

        <aside className="bg-white rounded-lg p-4 shadow-sm">
          <h4 className="font-semibold">Resumo</h4>
          <div className="mt-3 text-right">
            <div>Subtotal: R$ {subtotal.toFixed(2)}</div>
            <div>Desconto: -R$ {discount.toFixed(2)}</div>
            <div>Frete: R$ {shippingFee.toFixed(2)}</div>
            <div className="font-bold mt-2">Total: R$ {total.toFixed(2)}</div>
          </div>

          <div className="mt-4">
            <div className="text-sm">Cupom</div>
            <div className="mt-2 flex gap-2">
              <input className="flex-1 border rounded px-2 py-1" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="INTERLAGOS10" id="cart-coupon" />
              <button
                className="px-3 py-1 bg-black text-white rounded"
                onClick={() => {
                  const ok = applyCoupon(couponInput || "");
                  setCouponStatus(ok ? "success" : "error");
                }}
              >
                Aplicar
              </button>
            </div>

            {couponStatus === "success" && <div className="mt-2 text-sm text-green-600">Cupom aplicado com sucesso! 10% de desconto.</div>}
            {couponStatus === "error" && <div className="mt-2 text-sm text-red-600">Cupom inválido.</div>}
          </div>

          <div className="mt-4">
            <div className="text-sm">Entrega</div>
            <label className="flex items-center gap-2 mt-1"><input type="radio" name="ship" checked={shipping === 'home'} onChange={() => setShipping('home')} /> Receber em Casa (R$25)</label>
            <label className="flex items-center gap-2 mt-1"><input type="radio" name="ship" checked={shipping === 'pickup'} onChange={() => setShipping('pickup')} /> Retirar no Stand (Interlagos) — Grátis</label>
          </div>

          <div className="mt-4 flex gap-2">
            <Link href="/checkout" className="flex-1 text-center bg-blue-600 text-white px-3 py-2 rounded">Finalizar Compra</Link>
            <button className="px-3 py-2 border rounded" onClick={() => clearCart()}>Limpar</button>
          </div>
        </aside>
      </main>
    </div>
  );
}
