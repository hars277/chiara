import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/product-card";
import { collectionCards, journalPosts, seedProducts } from "@/lib/seed";

const chipRow = ["New Arrivals", "Best Seller", "Demi Fine", "Gift Studio", "Evening Luxe", "Editor's Picks"];

export default function HomePage() {
  const topStyles = seedProducts.filter((item) => item.section === "top-styles");
  const gifting = seedProducts.filter((item) => item.section === "gifting");
  const arrivals = seedProducts.filter((item) => item.section === "new-arrivals");

  return (
    <div className="pb-8">
      <section className="section-shell pt-8 md:pt-10">
        <div className="night-panel relative overflow-hidden rounded-[2.75rem] px-6 py-8 text-white shadow-glow md:px-8 md:py-10">
          <div className="hero-orb left-[-5%] top-[-10%] h-48 w-48 rounded-full bg-[#f6d5ba] md:h-72 md:w-72" />
          <div className="hero-orb bottom-[-10%] right-[6%] h-44 w-44 rounded-full bg-[#dce6e7]" />

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="relative z-10 max-w-2xl pt-6">
              <p className="text-xs uppercase tracking-[0.32em] text-white/65">Luxury demi-fine jewellery</p>
              <div className="mt-5 max-w-xl">
                <h1 className="font-display text-5xl leading-[0.95] text-balance md:text-7xl">
                  A softer luxury store for the <span className="font-script text-[#f6d5ba]">Chìarra</span> woman.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-white/76 md:text-lg">
                  Deep navy, rose-gold warmth, editorial gifting and a premium shopping flow
                  inspired by your product mood — built to feel more refined, more feminine and more expensive.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className="rounded-full bg-[#f6d5ba] px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#553827] shadow-soft">
                  Shop the edit
                </Link>
                <Link href="/collections" className="rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">
                  Explore collections
                </Link>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  "8k+ luxe gifting moments",
                  "Midnight blue premium identity",
                  "Admin-ready product sections"
                ].map((item) => (
                  <div key={item} className="rounded-[1.4rem] border border-white/10 bg-white/6 px-4 py-4 text-sm text-white/80 backdrop-blur">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <div className="overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/5 p-3 backdrop-blur">
                <div className="relative overflow-hidden rounded-[1.8rem]">
                  <Image
                    src="/branding/hero-chiarra.png"
                    alt="Chìarra hero jewellery"
                    width={1000}
                    height={1320}
                    className="h-full w-full object-cover"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#021071] via-[#021071]/30 to-transparent p-6">
                    <p className="text-xs uppercase tracking-[0.26em] text-white/60">Featured story</p>
                    <div className="mt-2 font-script text-5xl text-[#f6d5ba]">Jewellery for Love</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell mt-6">
        <div className="hide-scrollbar flex gap-3 overflow-auto rounded-full border border-slate-200 bg-white/70 px-4 py-3">
          {chipRow.map((chip) => (
            <Link
              key={chip}
              href="/shop"
              className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-xs uppercase tracking-[0.18em] text-slate-600 transition hover:border-[#f6d5ba] hover:text-chiarra-primary"
            >
              {chip}
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell mt-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Top styles</p>
            <h2 className="mt-3 font-display text-3xl text-chiarra-primary md:text-5xl">The Chìarra signatures</h2>
          </div>
          <Link href="/shop" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700">
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {topStyles.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section-shell mt-16">
        <div className="grid gap-6 lg:grid-cols-[0.88fr,1.12fr]">
          <div className="night-panel overflow-hidden rounded-[2.5rem] p-8 text-white shadow-glow">
            <p className="text-xs uppercase tracking-[0.24em] text-white/65">Gifting in 24 hours</p>
            <h3 className="mt-4 font-display text-4xl leading-tight">Soft luxury for birthdays, anniversaries and bridal dinners.</h3>
            <p className="mt-5 max-w-md text-base leading-8 text-white/75">
              Wrap-ready products, premium notes and section-led merchandising that makes your homepage feel like a living campaign.
            </p>
            <div className="mt-8 space-y-3">
              {["Ready-made gift sections", "Premium box storytelling", "Fast hero and collection refreshes"].map((item) => (
                <div key={item} className="rounded-[1.2rem] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/80">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {gifting.concat(arrivals).slice(0, 4).map((product) => (
              <div key={product.id} className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 product-shadow">
                <div className="relative aspect-[4/4.2]">
                  <Image src={product.image} alt={product.name} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">{product.badge}</p>
                  <h4 className="mt-2 font-display text-2xl text-chiarra-primary">{product.name}</h4>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell mt-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {collectionCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group overflow-hidden rounded-[2.2rem] border border-white/70 bg-white/70 product-shadow"
            >
              <div className="relative aspect-[4/4.5] overflow-hidden">
                <Image src={card.image} alt={card.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Collection</p>
                <h3 className="mt-3 font-display text-3xl text-chiarra-primary">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{card.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell mt-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Journal</p>
            <h2 className="mt-3 font-display text-3xl text-chiarra-primary md:text-5xl">Editorial stories</h2>
          </div>
          <Link href="/journal" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700">
            Read more
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {journalPosts.map((post) => (
            <article key={post.id} className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 product-shadow">
              <div className="relative aspect-[4/3]">
                <Image src={post.image} alt={post.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Chìarra Journal</p>
                <h3 className="mt-3 font-display text-2xl text-chiarra-primary">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell mt-16">
        <div className="rounded-[2.5rem] border border-[#f6d5ba]/70 bg-[#fff8f3] p-8 md:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr,0.8fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#7a604d]">Admin-ready store flow</p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-chiarra-primary md:text-5xl">
                Product upload, homepage sectioning and a richer luxury storefront.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700">
                This build includes an admin demo where you can upload product imagery, assign collection,
                category and homepage section, and instantly see it reflected in the shopping flow.
              </p>
            </div>
            <div className="grid gap-3">
              {["Add product with image upload", "Choose category, collection and section", "Wishlist, cart, login and account flow"].map((item) => (
                <div key={item} className="rounded-[1.25rem] border border-[#ebc5a7] bg-white/70 px-4 py-4 text-sm text-slate-700">
                  {item}
                </div>
              ))}
              <div className="rounded-[1.25rem] border border-[#ebc5a7] bg-chiarra-primary px-4 py-4 text-sm text-white">
                Admin login: admin@chiarra.com / chiarra123
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
