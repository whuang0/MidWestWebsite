import { Link } from "react-router";

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <p className="font-display text-2xl font-semibold text-[var(--ink)]">
            Midwest Hand Surgery
          </p>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            Advanced orthopedic care for the hand, wrist, elbow, and shoulder with a modern patient experience from first call to final follow-up.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
          {footerLinks.map((item) => (
            <Link key={item.label} to={item.to} className="transition hover:text-[var(--ink)]">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
