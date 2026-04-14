import PageShell from "@/components/page-shell";

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Chìarra is designed as a softer luxury experience."
      description="The brand direction combines midnight blue, rose-gold warmth and elegant script accents to create a jewellery journey that feels romantic, premium and contemporary."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {[
          {
            title: "Visual language",
            copy: "Deep navy surfaces, warm blush-metal highlights and editorial spacing inspired by your uploaded product mood."
          },
          {
            title: "Shopping flow",
            copy: "Luxury-first navigation, top-style sections, richer cards and softer conversion cues instead of hard marketplace energy."
          },
          {
            title: "Admin control",
            copy: "Add products, assign section and manage future collection drops from the built-in admin demo panel."
          }
        ].map((item) => (
          <div key={item.title} className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
            <h3 className="font-display text-3xl text-chiarra-primary">{item.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">{item.copy}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
