"use client";

import { useState } from "react";
import { api } from "../lib/api";
import { clearStoredAuth } from "../lib/auth";
import { PortalNav } from "./AuthGuard";

export default function PortalShell({ auth, title, links, sections }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const common = {
    token: auth.token,
    user: auth.user,
    reloadKey,
    setMessage,
    setError,
    refresh: () => setReloadKey((value) => value + 1)
  };

  return (
    <div className="shell">
      <PortalNav
        title={title}
        links={links}
        onLogout={async () => {
          try {
            await api.logout(auth.token);
          } catch (_error) {
          } finally {
            clearStoredAuth();
            window.location.href = "/login";
          }
        }}
      />
      <div className="hero">
        <h1>NorthStar Insurance Platform</h1>
        <div className="row">
          <span className="pill">{auth.user.username}</span>
          {auth.user.roles.map((role) => (
            <span key={role} className="pill">
              {role}
            </span>
          ))}
        </div>
        <p className="muted">
          Secure insurance operations over HTTPS with JWT session handling, centralized RBAC, and role-aware
          workflows.
        </p>
        {message ? <p className="success">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </div>
      <div className="grid two" style={{ marginTop: 20 }}>
        {sections.map((section) => (
          <div key={section.title} className="card stack">
            <h2>{section.title}</h2>
            {section.render(common)}
          </div>
        ))}
      </div>
    </div>
  );
}
