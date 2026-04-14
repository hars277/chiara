import PageShell from "@/components/page-shell";
import AccountClient from "@/components/account-client";

export default function AccountPage() {
  return (
    <PageShell
      eyebrow="My account"
      title="Your Chìarra profile"
      description="A soft customer account view for saved products, cart continuity and future order management."
    >
      <AccountClient />
    </PageShell>
  );
}
