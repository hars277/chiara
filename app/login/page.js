import PageShell from "@/components/page-shell";
import AuthForm from "@/components/auth-form";

export default function LoginPage() {
  return (
    <PageShell
      eyebrow="Account"
      title="Login to Chìarra"
      description="Access wishlist, bag and your saved customer details. This demo uses browser-based account persistence for local testing."
    >
      <div className="mx-auto max-w-xl">
        <AuthForm mode="login" />
      </div>
    </PageShell>
  );
}
