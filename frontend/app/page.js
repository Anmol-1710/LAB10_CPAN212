import Link from "next/link";

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="pill">Lab 8-9 Secure Insurance Platform</p>
        <h1>NorthStar Insurance & Financial Services</h1>
        <p>
          This project demonstrates HTTPS-secured APIs, JWT authentication, ownership validation, role-based
          authorization, policy workflows, and centralized RBAC management.
        </p>
        <div className="row">
          <Link className="primary" href="/login">
            Open Secure Login
          </Link>
          <Link className="secondary" href="/customer">
            Customer Portal
          </Link>
          <Link className="secondary" href="/internal">
            Internal Portal
          </Link>
          <Link className="secondary" href="/admin">
            Admin Portal
          </Link>
        </div>
      </section>
    </main>
  );
}
