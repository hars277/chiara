import PageShell from "@/components/page-shell";
import CartClient from "@/components/cart-client";

export default function CartPage() {
  return (
    <PageShell
      eyebrow="Bag"
      title="A smoother, more premium cart flow."
      description="Luxury jewellery conversion improves when cart pages stay elegant, calm and visually consistent with the brand story."
    >
      <CartClient />
    </PageShell>
  );
}
