import PageShell from "@/components/page-shell";
import WishlistClient from "@/components/wishlist-client";

export default function WishlistPage() {
  return (
    <PageShell
      eyebrow="Wishlist"
      title="Pieces you want to return to."
      description="A cleaner, more premium saved-items view keeps the emotional part of jewellery shopping alive."
    >
      <WishlistClient />
    </PageShell>
  );
}
