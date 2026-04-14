import PageShell from "@/components/page-shell";

export default function ReturnsPage() {
  return (
    <PageShell
      eyebrow="Policy"
      title="Returns"
      description="A placeholder return policy page helps make the storefront feel like a real premium brand environment."
    >
      <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 text-sm leading-8 text-slate-600 product-shadow">
        Demo copy: returns and exchange flow would be replaced with your exact policy once order and fulfilment operations are finalized.
      </div>
    </PageShell>
  );
}
