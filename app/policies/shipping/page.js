import PageShell from "@/components/page-shell";

export default function ShippingPage() {
  return (
    <PageShell
      eyebrow="Policy"
      title="Shipping"
      description="A placeholder policy page is included so the storefront feels complete and ready for production copy."
    >
      <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 text-sm leading-8 text-slate-600 product-shadow">
        Orders are typically dispatched within 24 hours for ready stock pieces. Delivery timelines depend on destination and service zone.
      </div>
    </PageShell>
  );
}
