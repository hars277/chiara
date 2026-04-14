"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { categoryOptions } from "@/lib/seed";
import { useStore } from "@/context/store-context";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

function NavLink({ href, label }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm transition ${
        active
          ? "bg-chiarra-primary text-white"
          : "text-slate-700 hover:bg-white/70"
      }`}
    >
      {label}
    </Link>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlist, user, logout, isAdmin, adminLogout } = useStore();

  const categories = useMemo(
    () => categoryOptions.filter((item) => item !== "All Categories"),
    []
  );

  return (
    <header className="sticky top-0 z-50">
      <div className="night-panel text-[11px] tracking-[0.18em] text-white/90">
        <div className="section-shell flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-2 text-center">
          <span>FREE GIFT BOX ON ORDERS ABOVE ₹2,999</span>
          <span>SHIPS IN 24 HOURS</span>
          <span>JEWELLERY FOR LOVE</span>
        </div>
      </div>

      <div className="border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="section-shell flex items-center justify-between gap-4 py-4">
          <button
            onClick={() => setMenuOpen((value) => !value)}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 md:hidden"
          >
            Menu
          </button>

          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-full border border-[#f6d5ba]/70 bg-[#fff8f3] px-3 py-1 text-xs uppercase tracking-[0.25em] text-[#7a604d]">
              Chìarra
            </div>
            <div className="hidden sm:block">
              <div className="font-logo text-4xl leading-none text-chiarra-primary">Chìarra</div>
              <div className="-mt-1 text-[10px] uppercase tracking-[0.35em] text-slate-500">Luxury demi-fine jewellery</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>

          <div className="flex items-center gap-2 text-sm">
            <Link href="/wishlist" className="rounded-full border border-slate-200 px-4 py-2 hover:bg-white">
              Wishlist {wishlist.length ? `(${wishlist.length})` : ""}
            </Link>
            <Link href="/cart" className="rounded-full bg-chiarra-primary px-4 py-2 text-white shadow-soft">
              Bag {cartCount ? `(${cartCount})` : ""}
            </Link>
          </div>
        </div>

        <div className="section-shell hidden items-center justify-between gap-4 pb-3 md:flex">
          <div className="hide-scrollbar flex gap-2 overflow-auto pb-1">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/shop?category=${encodeURIComponent(category)}`}
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-xs uppercase tracking-[0.18em] text-slate-600 transition hover:border-[#f6d5ba] hover:text-chiarra-primary"
              >
                {category}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-500">
            {user ? (
              <>
                <Link href="/account" className="rounded-full border border-slate-200 px-4 py-2 hover:bg-white">
                  {user.name}
                </Link>
                <button onClick={logout} className="rounded-full border border-slate-200 px-4 py-2 hover:bg-white">
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="rounded-full border border-slate-200 px-4 py-2 hover:bg-white">
                Login / Register
              </Link>
            )}

            {isAdmin ? (
              <>
                <Link href="/admin" className="rounded-full border border-[#f6d5ba] bg-[#fff8f3] px-4 py-2 text-[#7a604d]">
                  Admin Panel
                </Link>
                <button onClick={adminLogout} className="rounded-full border border-slate-200 px-4 py-2 hover:bg-white">
                  Admin Logout
                </button>
              </>
            ) : (
              <Link href="/admin/login" className="rounded-full border border-slate-200 px-4 py-2 hover:bg-white">
                Admin
              </Link>
            )}
          </div>
        </div>

        {menuOpen && (
          <div className="section-shell grid gap-3 border-t border-slate-200 py-4 md:hidden">
            <div className="grid gap-2">
              {navLinks.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}
            </div>
            <div className="hide-scrollbar flex gap-2 overflow-auto pb-1">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/shop?category=${encodeURIComponent(category)}`}
                  className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-xs uppercase tracking-[0.18em] text-slate-600"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
