"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/store-context";

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export default function CartClient() {
  const { cart, updateQuantity, removeFromCart } = useStore();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!cart.length) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/50 p-10 text-center text-slate-600">
        Your bag is empty. <Link href="/shop" className="text-chiarra-primary underline">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
      <div className="grid gap-4">
        {cart.map((item) => (
          <div key={item.id} className="grid gap-4 rounded-[2rem] border border-white/70 bg-white/70 p-4 product-shadow md:grid-cols-[150px,1fr]">
            <div className="relative aspect-[1/1.1] overflow-hidden rounded-[1.4rem]">
              <Image src={item.image} alt={item.name} fill sizes="150px" className="object-cover" />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl text-chiarra-primary">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{formatPrice(item.price)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center overflow-hidden rounded-full border border-slate-200 bg-white">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-4 py-2 text-lg">−</button>
                  <span className="min-w-12 text-center text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-4 py-2 text-lg">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="h-fit rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
        <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Order summary</p>
        <div className="mt-6 space-y-4 text-sm text-slate-700">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
          <div className="flex justify-between border-t border-slate-200 pt-4 font-semibold"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
        </div>

        <button className="mt-6 w-full rounded-full bg-chiarra-primary px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">
          Proceed to checkout
        </button>
        <p className="mt-3 text-xs leading-6 text-slate-500">
          Checkout is styled for demo flow. Real Razorpay or Stripe integration can be added in production.
        </p>
      </aside>
    </div>
  );
}
