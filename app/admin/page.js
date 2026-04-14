import PageShell from "@/components/page-shell";
import AdminDashboardClient from "@/components/admin-dashboard-client";

export default function AdminPage() {
  return (
    <PageShell
      eyebrow="Admin panel"
      title="Upload products like a luxury storefront admin."
      description="Assign category, collection and homepage section, upload an image and let the product appear inside the demo store instantly."
    >
      <AdminDashboardClient />
    </PageShell>
  );
}
