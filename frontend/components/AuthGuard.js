"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { clearStoredAuth, getStoredAuth, hasRole } from "../lib/auth";

export default function AuthGuard({ children, roles }) {
  const router = useRouter();
  const [auth, setAuth] = useState();

  useEffect(() => {
    const run = async () => {
      const stored = getStoredAuth();
      if (!stored?.token || !stored?.user) {
        router.replace("/login");
        return;
      }
      try {
        const session = await api.session(stored.token);
        const nextAuth = { ...stored, user: session.user };
        if (roles?.length && !hasRole(nextAuth.user, roles)) {
          router.replace("/unauthorized");
          return;
        }
        setAuth(nextAuth);
      } catch (_error) {
        clearStoredAuth();
        router.replace("/login");
      }
    };

    run();
  }, [roles, router]);

  if (!auth) {
    return (
      <div className="shell">
        <div className="hero">
          <p className="muted">Checking access...</p>
        </div>
      </div>
    );
  }

  return children(auth);
}

export function PortalNav({ title, links, onLogout }) {
  return (
    <div className="nav">
      <strong>{title}</strong>
      <div className="navlinks">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <button className="danger" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
