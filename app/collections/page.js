import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/page-shell";
import { collectionCards, seedProducts } from "@/lib/seed";

export default function CollectionsPage() {
  return (
    <PageShell
      eyebrow="Collections"
      title="Curated worlds for gifting, evening styling and everyday polish."
      description="The collection view gives Chìarra more campaign energy: richer storytelling blocks, clearer entry points and room for future drops."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {collectionCards.map((card) => (
          <Link key={card.title} href={card.href} className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 product-shadow">
            <div className="relative aspect-[4/5]">
              <Image src={card.image} alt={card.title} fill sizes="(max-width:768px)100vw,33vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Collection world</p>
              <h2 className="mt-3 font-display text-3xl text-chiarra-primary">{card.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{card.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Why this layout works</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            "Luxury campaign cards at the collection level",
            "Cleaner visual spacing for jewellery imagery",
            "Easy future extension for festival and bridal edits"
          ].map((item) => (
            <div key={item} className="rounded-[1.3rem] border border-slate-200 bg-white px-4 py-4 text-sm text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {seedProducts.map((product) => (
          <article key={product.id} className="rounded-[1.8rem] border border-white/70 bg-white/70 p-4 product-shadow">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{product.collection}</p>
                <h3 className="mt-1 font-display text-2xl text-chiarra-primary">{product.name}</h3>
              </div>
              <Link href={`/product/${product.slug}`} className="rounded-full border border-slate-200 px-4 py-2 text-sm">
                View
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
