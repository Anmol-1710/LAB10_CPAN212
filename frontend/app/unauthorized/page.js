import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="shell">
      <section className="hero">
        <h1>Access Denied</h1>
        <p className="muted">Your account is authenticated, but your role does not allow access to that screen.</p>
        <div className="row">
          <Link className="primary" href="/login">
            Return to Login
          </Link>
          <Link className="secondary" href="/">
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}
