import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export function NotFound() {
  return (
    <section className="section">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-6">
        <div className="feature-card">
          <p className="section-kicker">404</p>
          <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl">
            This page could not be found.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
            The route may have moved, or the link may be outdated. Head back to the homepage to keep exploring the practice.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/" className="primary-link">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
