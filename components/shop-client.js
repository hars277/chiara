"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product-card";
import { categoryOptions, collectionOptions } from "@/lib/seed";
import { useStore } from "@/context/store-context";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All Categories";
  const [category, setCategory] = useState(initialCategory);
  const [collection, setCollection] = useState("All");
  const [query, setQuery] = useState("");

  const { products } = useStore();

  const filtered = useMemo(() => {
    return products.filter((item) => {
      const categoryMatch = category === "All Categories" || item.category === category;
      const collectionMatch = collection === "All" || item.collection === collection;
      const queryMatch =
        !query ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return categoryMatch && collectionMatch && queryMatch;
    });
  }, [products, category, collection, query]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-[2rem] border border-white/70 bg-white/70 p-5 product-shadow md:grid-cols-[1fr,220px,220px]">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search necklaces, gifts, demi-fine..."
          className="rounded-full border border-slate-200 bg-white px-5 py-3 outline-none ring-0"
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-full border border-slate-200 bg-white px-5 py-3 outline-none"
        >
          {categoryOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          value={collection}
          onChange={(event) => setCollection(event.target.value)}
          className="rounded-full border border-slate-200 bg-white px-5 py-3 outline-none"
        >
          <option>All</option>
          {collectionOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!filtered.length ? (
        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/50 p-10 text-center text-slate-600">
          No products matched your filters.
        </div>
      ) : null}
    </div>
  );
}
