"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "../../lib/api";
import { setStoredAuth } from "../../lib/auth";

const roleHome = (roles) => {
  if (roles.includes("admin")) {
    return "/admin";
  }
  if (roles.includes("customer")) {
    return "/customer";
  }
  return "/internal";
};

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "admin", password: "Admin123!" });
  const [error, setError] = useState("");

  return (
    <main className="shell">
      <section className="hero" style={{ maxWidth: 540, margin: "40px auto" }}>
        <p className="pill">HTTPS + JWT Login</p>
        <h1>Secure Sign In</h1>
        <p className="muted">
          Demo users include `admin`, `jane.customer`, `alice.agent`, `ursula.underwriter`, and `carl.adjuster`.
        </p>
        <form
          className="form"
          onSubmit={async (event) => {
            event.preventDefault();
            setError("");
            try {
              const result = await api.login(form);
              setStoredAuth(result);
              router.replace(roleHome(result.user.roles));
            } catch (submitError) {
              setError(
                submitError.message === "Failed to fetch"
                  ? "Cannot reach the backend. Make sure the backend is running at https://localhost:4000 and that you accepted the browser certificate warning."
                  : submitError.message
              );
            }
          }}
        >
          <label>
            Username
            <input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
          </label>
          <button className="primary" type="submit">
            Login
          </button>
        </form>
        {error ? <p className="error">{error}</p> : null}
      </section>
    </main>
  );
}
