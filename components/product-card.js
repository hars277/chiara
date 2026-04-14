"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/store-context";

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(product.id);

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 product-shadow">
      <div className="relative overflow-hidden bg-[#f8fbff]">
        <div className="absolute left-4 top-4 z-10 rounded-full bg-[#fff8f3] px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-[#7a604d]">
          {product.badge}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute right-4 top-4 z-10 rounded-full border px-3 py-2 text-xs transition ${
            wished
              ? "border-[#f6d5ba] bg-[#fff8f3] text-[#7a604d]"
              : "border-white/70 bg-white/80 text-slate-700"
          }`}
        >
          {wished ? "Saved" : "Wishlist"}
        </button>
        <Link href={`/product/${product.slug}`} className="block">
          <div className="relative aspect-[4/4.7] overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </Link>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">{product.collection}</p>
          <Link href={`/product/${product.slug}`} className="font-display text-xl text-chiarra-primary hover:opacity-80">
            {product.name}
          </Link>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <span className="font-semibold text-slate-900">{formatPrice(product.price)}</span>
          {product.compareAt ? (
            <span className="text-slate-400 line-through">{formatPrice(product.compareAt)}</span>
          ) : null}
        </div>

        <div className="flex gap-2">
          <Link href={`/product/${product.slug}`} className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-center text-sm text-slate-700 transition hover:bg-white">
            View
          </Link>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex-1 rounded-full bg-chiarra-primary px-4 py-3 text-sm text-white shadow-soft transition hover:translate-y-[-1px]"
          >
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}
