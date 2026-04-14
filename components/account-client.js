"use client";

import Link from "next/link";
import { useStore } from "@/context/store-context";

export default function AccountClient() {
  const { user, logout, cart, wishlist } = useStore();

  if (!user) {
    return (
      <div className="rounded-[2rem] border border-white/70 bg-white/70 p-8 text-center product-shadow">
        <p className="text-lg text-slate-700">You are not logged in yet.</p>
        <div className="mt-5 flex justify-center gap-3">
          <Link href="/login" className="rounded-full bg-chiarra-primary px-5 py-3 text-sm text-white">
            Login
          </Link>
          <Link href="/register" className="rounded-full border border-slate-200 px-5 py-3 text-sm text-slate-700">
            Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
      <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
        <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Profile</p>
        <h2 className="mt-3 font-display text-4xl text-chiarra-primary">{user.name}</h2>
        <p className="mt-2 text-sm text-slate-600">{user.email}</p>
        <button onClick={logout} className="mt-6 rounded-full bg-chiarra-primary px-5 py-3 text-sm text-white">
          Logout
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Bag</p>
          <h3 className="mt-3 font-display text-3xl text-chiarra-primary">{cart.length}</h3>
          <p className="mt-2 text-sm text-slate-600">Items currently saved in your cart.</p>
        </div>
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Wishlist</p>
          <h3 className="mt-3 font-display text-3xl text-chiarra-primary">{wishlist.length}</h3>
          <p className="mt-2 text-sm text-slate-600">Pieces you have saved for later.</p>
        </div>
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow md:col-span-2">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Orders</p>
          <h3 className="mt-3 font-display text-3xl text-chiarra-primary">Demo account view</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            This starter includes account, wishlist and bag flows. Real order history,
            payment capture and shipment sync would be added in the production backend layer.
          </p>
        </div>
      </div>
    </div>
  );
}
