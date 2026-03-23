import { HandHeart, Phone } from "lucide-react";
import { NavLink } from "react-router";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-[rgba(244,248,252,0.8)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <NavLink to="/" end className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--ink)] text-white shadow-lg shadow-sky-950/10">
            <HandHeart className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-[var(--ink)]">
              Midwest Hand Surgery
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
              Hand, Wrist, Elbow & Shoulder
            </p>
          </div>
        </NavLink>

        <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
          <a href="tel:+15555550123" className="nav-cta">
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
