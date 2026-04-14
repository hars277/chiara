import PageShell from "@/components/page-shell";

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Luxury gifting support and customer care."
      description="Use this page for concierge support, gifting requests, order help or influencer and styling collaborations."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr,1fr]">
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
          <h2 className="font-display text-3xl text-chiarra-primary">Contact details</h2>
          <div className="mt-5 space-y-3 text-sm text-slate-700">
            <p>Email: concierge@chiarra.com</p>
            <p>Phone: +91 90000 00000</p>
            <p>Instagram: @chiarra.luxe</p>
            <p>Hours: 10am – 7pm, Monday to Saturday</p>
          </div>
        </div>

        <form className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow">
          <h2 className="font-display text-3xl text-chiarra-primary">Send a message</h2>
          <div className="mt-5 grid gap-4">
            <input className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Your name" />
            <input className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Email address" />
            <textarea className="min-h-[150px] rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none" placeholder="Tell us what you need" />
            <button type="button" className="rounded-full bg-chiarra-primary px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">
              Send enquiry
            </button>
          </div>
        </form>
      </div>
    </PageShell>
  );
}
