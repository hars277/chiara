import PageShell from "@/components/page-shell";
import ShopClient from "@/components/shop-client";

export default function ShopPage() {
  return (
    <PageShell
      eyebrow="Shop"
      title="A premium jewellery storefront with a softer, richer mood."
      description="Browse collections, search by category and keep the luxury editorial rhythm across product discovery, wishlist and bag flow."
    >
      <ShopClient />
    </PageShell>
  );
}
