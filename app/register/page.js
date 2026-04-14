import PageShell from "@/components/page-shell";
import AuthForm from "@/components/auth-form";

export default function RegisterPage() {
  return (
    <PageShell
      eyebrow="Account"
      title="Create your Chìarra account"
      description="Register to save your wishlist, revisit your account view and continue a more premium shopping journey."
    >
      <div className="mx-auto max-w-xl">
        <AuthForm mode="register" />
      </div>
    </PageShell>
  );
}
