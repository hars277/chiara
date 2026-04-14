import Image from "next/image";
import PageShell from "@/components/page-shell";
import { journalPosts } from "@/lib/seed";

export default function JournalPage() {
  return (
    <PageShell
      eyebrow="Journal"
      title="Editorial stories that extend the brand beyond the product grid."
      description="A premium jewellery store feels stronger when it includes style cues, gifting guidance and visual storytelling beyond simple product cards."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {journalPosts.map((post) => (
          <article key={post.id} className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 product-shadow">
            <div className="relative aspect-[4/3]">
              <Image src={post.image} alt={post.title} fill sizes="(max-width:768px)100vw,33vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Style story</p>
              <h2 className="mt-3 font-display text-3xl text-chiarra-primary">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
