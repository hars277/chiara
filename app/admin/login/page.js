import PageShell from "@/components/page-shell";
import AdminLoginClient from "@/components/admin-login-client";

export default function AdminLoginPage() {
  return (
    <PageShell
      eyebrow="Admin"
      title="Admin access for Chìarra"
      description="Use the admin demo to upload products, assign sections and manage the collection mood across the homepage."
    >
      <AdminLoginClient />
    </PageShell>
  );
}
