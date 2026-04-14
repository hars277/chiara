"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categoryOptions, collectionOptions, sectionOptions } from "@/lib/seed";
import { useStore } from "@/context/store-context";

const initialForm = {
  name: "",
  price: "",
  compareAt: "",
  badge: "",
  category: "Necklaces",
  collection: collectionOptions[0],
  section: sectionOptions[0],
  description: "",
  material: "",
  shipping: "Ships in 24 hours",
  fit: "",
  image: "/branding/hero-chiarra.png"
};

export default function AdminDashboardClient() {
  const { isAdmin, products, addProduct, deleteProduct } = useStore();
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  const latestProducts = useMemo(() => products.slice(0, 10), [products]);

  if (!isAdmin) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/50 p-10 text-center text-slate-600">
        Admin access required. <Link href="/admin/login" className="text-chiarra-primary underline">Go to admin login</Link>
      </div>
    );
  }

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      update("image", String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    addProduct(form);
    setMessage("Product uploaded successfully. It now appears in the store flow.");
    setForm(initialForm);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
      <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow md:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Create product</p>
            <h2 className="mt-2 font-display text-4xl text-chiarra-primary">Upload new item</h2>
          </div>
          <div className="rounded-full border border-[#f6d5ba] bg-[#fff8f3] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#7a604d]">
            Shopify-style flow
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Product name" className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />
          <div className="grid gap-4 md:grid-cols-2">
            <input required type="number" value={form.price} onChange={(e) => update("price", e.target.value)} placeholder="Price" className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />
            <input type="number" value={form.compareAt} onChange={(e) => update("compareAt", e.target.value)} placeholder="Compare at price" className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />
          </div>
          <input value={form.badge} onChange={(e) => update("badge", e.target.value)} placeholder="Badge (e.g. Best Seller)" className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />

          <div className="grid gap-4 md:grid-cols-3">
            <select value={form.category} onChange={(e) => update("category", e.target.value)} className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none">
              {categoryOptions.filter((item) => item !== "All Categories").map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={form.collection} onChange={(e) => update("collection", e.target.value)} className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none">
              {collectionOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={form.section} onChange={(e) => update("section", e.target.value)} className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none">
              {sectionOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>

          <textarea required value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Luxury product description" className="min-h-[120px] rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />
          <div className="grid gap-4 md:grid-cols-3">
            <input value={form.material} onChange={(e) => update("material", e.target.value)} placeholder="Material / finish" className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />
            <input value={form.shipping} onChange={(e) => update("shipping", e.target.value)} placeholder="Shipping note" className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />
            <input value={form.fit} onChange={(e) => update("fit", e.target.value)} placeholder="Fit / style note" className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" />
          </div>

          <div className="rounded-[1.2rem] border border-slate-200 bg-white p-4">
            <label className="block text-sm font-medium text-slate-700">Upload product image</label>
            <input type="file" accept="image/*" onChange={onFileChange} className="mt-3 block w-full text-sm text-slate-600" />
          </div>

          {message ? <p className="rounded-[1rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p> : null}

          <button className="rounded-full bg-chiarra-primary px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">
            Upload product
          </button>
        </div>
      </form>

      <div className="grid gap-6">
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Preview</p>
          <h2 className="mt-2 font-display text-4xl text-chiarra-primary">Current image</h2>
          <div className="relative mt-6 aspect-[4/4.7] overflow-hidden rounded-[1.7rem]">
            <Image src={form.image} alt="Preview" fill sizes="(max-width:1200px) 100vw, 40vw" className="object-cover" />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Products</p>
              <h2 className="mt-2 font-display text-4xl text-chiarra-primary">Latest products</h2>
            </div>
            <Link href="/shop" className="rounded-full border border-slate-200 px-4 py-2 text-sm">
              View shop
            </Link>
          </div>

          <div className="mt-6 grid gap-4">
            {latestProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between gap-4 rounded-[1.4rem] border border-slate-200 bg-white p-4">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-[1rem]">
                    <Image src={product.image} alt={product.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800">{product.name}</p>
                    <p className="truncate text-xs uppercase tracking-[0.18em] text-slate-500">
                      {product.category} · {product.section}
                    </p>
                  </div>
                </div>
                {String(product.id).startsWith("custom-") ? (
                  <button onClick={() => deleteProduct(product.id)} className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700">
                    Delete
                  </button>
                ) : (
                  <span className="rounded-full border border-[#f6d5ba] bg-[#fff8f3] px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-[#7a604d]">
                    Seed
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
