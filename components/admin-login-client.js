"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/store-context";

export default function AdminLoginClient() {
  const router = useRouter();
  const { adminLogin } = useStore();
  const [email, setEmail] = useState("admin@chiarra.com");
  const [password, setPassword] = useState("chiarra123");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const result = adminLogin(email, password);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    router.push("/admin");
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-xl rounded-[2rem] border border-white/70 bg-white/70 p-6 product-shadow md:p-8">
      <div className="grid gap-4">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none"
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="rounded-[1rem] border border-slate-200 bg-white px-4 py-3 outline-none"
        />
        {message ? <p className="rounded-[1rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">{message}</p> : null}
        <button className="rounded-full bg-chiarra-primary px-6 py-3 text-sm uppercase tracking-[0.18em] text-white">
          Login to admin
        </button>
      </div>
    </form>
  );
}
