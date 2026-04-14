import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white/70">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-[1.3fr,1fr,1fr,1fr]">
        <div className="max-w-md">
          <div className="font-logo text-5xl text-chiarra-primary">Chìarra</div>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Midnight-blue luxury, warm rose-gold tones and a softer editorial shopping
            journey for demi-fine jewellery and premium gifting.
          </p>
          <div className="mt-6 rounded-[1.5rem] border border-[#f6d5ba]/70 bg-[#fff8f3] p-5 text-sm text-slate-700">
            <p className="font-medium uppercase tracking-[0.18em] text-[#7a604d]">Need a luxury gift?</p>
            <p className="mt-2">Email concierge@chiarra.com for curated gifting and occasion recommendations.</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">Shop</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <Link href="/shop">All products</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/wishlist">Wishlist</Link>
            <Link href="/cart">Cart</Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">Support</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <Link href="/policies/shipping">Shipping</Link>
            <Link href="/policies/returns">Returns</Link>
            <Link href="/policies/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">Account</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <Link href="/login">Login</Link>
            <Link href="/register">Create account</Link>
            <Link href="/account">My account</Link>
            <Link href="/admin">Admin panel</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200/80">
        <div className="section-shell flex flex-col gap-3 py-5 text-xs uppercase tracking-[0.14em] text-slate-500 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Chìarra. Crafted in Next.js.</span>
          <span>Designed for a deep navy + rose-gold luxury mood.</span>
        </div>
      </div>
    </footer>
  );
}
