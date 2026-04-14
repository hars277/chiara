"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/store-context";

export default function AuthForm({ mode = "login" }) {
  const router = useRouter();
  const { login, register } = useStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result =
      mode === "login"
        ? login(form.email, form.password)
        : register(form.name, form.email, form.password);

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    router.push("/account");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow md:p-8">
      <div className="grid gap-4">
        {mode === "register" ? (
          <input
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            required
            placeholder="Full name"
            className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none"
          />
        ) : null}

        <input
          type="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          required
          placeholder="Email address"
          className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none"
        />

        <input
          type="password"
          value={form.password}
          onChange={(event) => update("password", event.target.value)}
          required
          placeholder="Password"
          className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none"
        />

        {message ? (
          <p className="rounded-[1rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">{message}</p>
        ) : null}

        <button className="rounded-full bg-chiarra-primary px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">
          {mode === "login" ? "Login" : "Create account"}
        </button>

        <p className="text-sm text-slate-600">
          {mode === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-chiarra-primary underline">
                Register here
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="text-chiarra-primary underline">
                Login here
              </Link>
            </>
          )}
        </p>

        {mode === "login" ? (
          <div className="rounded-[1rem] border border-[#f6d5ba] bg-[#fff8f3] px-4 py-4 text-sm text-[#6e543f]">
            Demo customer: demo@chiarra.com / demo123
          </div>
        ) : null}
      </div>
    </form>
  );
}
