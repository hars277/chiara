import PageShell from "@/components/page-shell";

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Policy"
      title="Privacy"
      description="A placeholder privacy page keeps the project structure ready for deployment and future legal content."
    >
      <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 text-sm leading-8 text-slate-600 product-shadow">
        Demo copy: privacy and cookie policy content should be replaced with your final business-approved legal text before launch.
      </div>
    </PageShell>
  );
}
