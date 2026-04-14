"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/product-card";
import { useStore } from "@/context/store-context";

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export default function ProductDetailClient() {
  const params = useParams();
  const slug = params.slug;
  const { products, addToCart, toggleWishlist, wishlist } = useStore();

  const product = useMemo(() => products.find((item) => item.slug === slug), [products, slug]);
  const related = useMemo(() => {
    if (!product) return [];
    return products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="section-shell pt-10">
        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/50 p-10 text-center text-slate-600">
          Product not found.
        </div>
      </div>
    );
  }

  const wished = wishlist.includes(product.id);

  return (
    <section className="section-shell pt-10">
      <div className="grid gap-8 lg:grid-cols-[1fr,0.92fr]">
        <div className="overflow-hidden rounded-[2.4rem] border border-white/70 bg-white/70 p-3 product-shadow">
          <div className="relative aspect-[4/4.8] overflow-hidden rounded-[1.8rem]">
            <Image src={product.image} alt={product.name} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>

        <div className="rounded-[2.4rem] border border-white/70 bg-white/70 p-6 product-shadow md:p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{product.collection}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-chiarra-primary md:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-slate-900">{formatPrice(product.price)}</span>
            {product.compareAt ? (
              <span className="text-slate-400 line-through">{formatPrice(product.compareAt)}</span>
            ) : null}
          </div>
          <p className="mt-6 text-base leading-8 text-slate-600">{product.description}</p>

          <div className="mt-6 grid gap-3">
            {product.details?.map((item) => (
              <div key={item} className="rounded-[1.1rem] border border-slate-200 bg-white px-4 py-4 text-sm text-slate-700">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => addToCart(product)} className="rounded-full bg-chiarra-primary px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">
              Add to bag
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className="rounded-full border border-slate-200 px-6 py-3 text-sm uppercase tracking-[0.18em] text-slate-700"
            >
              {wished ? "Saved in wishlist" : "Add to wishlist"}
            </button>
          </div>

          <div className="mt-8 rounded-[1.6rem] border border-[#f6d5ba] bg-[#fff8f3] p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#7a604d]">Luxury note</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              This product page uses calmer spacing, stronger typography and richer imagery so the item feels premium rather than crowded.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Related styles</p>
          <h2 className="mt-3 font-display text-3xl text-chiarra-primary md:text-5xl">More pieces to explore</h2>
        </div>
        <Link href="/shop" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700">
          Back to shop
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
