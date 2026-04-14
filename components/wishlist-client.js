"use client";

import ProductCard from "@/components/product-card";
import { useStore } from "@/context/store-context";

export default function WishlistClient() {
  const { products, wishlist } = useStore();
  const items = products.filter((item) => wishlist.includes(item.id));

  if (!items.length) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/50 p-10 text-center text-slate-600">
        Your wishlist is empty.
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
