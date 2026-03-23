import {
  ArrowRight,
  CalendarClock,
  Fingerprint,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Link } from "react-router";

const highlights = [
  {
    title: "Specialist Focus",
    description: "Care centered on the complex mechanics of the hand, wrist, elbow, and shoulder.",
    icon: Fingerprint,
  },
  {
    title: "Clear Treatment Plans",
    description: "Every visit is designed to leave patients knowing their options and next steps.",
    icon: ShieldCheck,
  },
  {
    title: "Faster Access",
    description: "Responsive scheduling and coordinated follow-up help patients move forward quickly.",
    icon: CalendarClock,
  },
];

const previewServices = [
  "Carpal tunnel and nerve compression",
  "Trigger finger and tendon disorders",
  "Fracture care and sports injuries",
];

export function Home() {
  return (
    <div>
      <section className="hero-section">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-24">
          <div>
            <div className="hero-pill">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
              Modern orthopedic care with a calm, premium feel
            </div>
            <h1 className="font-display mt-6 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight text-[var(--ink)] sm:text-6xl lg:text-7xl">
              Hand, wrist, elbow, and shoulder care designed for real recovery.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              Midwest Hand Surgery combines surgical expertise, non-surgical treatment, and clear communication so patients feel confident from diagnosis to return-to-life planning.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/contact" className="primary-link">
                Request Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="secondary-link">
                Explore Services
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map(({ title, description, icon: Icon }) => (
                <div key={title} className="soft-panel">
                  <Icon className="h-5 w-5 text-[var(--accent)]" />
                  <p className="mt-4 text-base font-semibold text-[var(--ink)]">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-spot" />
            <div className="relative z-10">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Why Choose Us</p>
              <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                A refined patient experience for injuries, pain, and advanced upper extremity care.
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass-dark">
                  <Stethoscope className="h-5 w-5 text-cyan-200" />
                  <p className="mt-3 text-sm leading-6 text-white/85">
                    Personalized treatment plans for both surgical and non-surgical care.
                  </p>
                </div>
                <div className="glass-dark">
                  <ShieldCheck className="h-5 w-5 text-cyan-200" />
                  <p className="mt-3 text-sm leading-6 text-white/85">
                    Trusted expertise for work injuries, chronic pain, arthritis, and trauma.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-[1.75rem] bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-white/60">Popular Treatments</p>
                <ul className="mt-4 grid gap-3 text-sm text-white/90">
                  {previewServices.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--warm)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="section-heading">
            <p className="section-kicker">Care Approach</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              Healthcare design that feels current, reassuring, and easy to navigate.
            </h2>
            <p className="section-copy">
              The new site emphasizes clarity, polished visuals, and direct action paths so patients can understand services quickly and contact the practice without friction.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="feature-card">
              <p className="feature-metric">01</p>
              <h3 className="mt-4 text-2xl font-semibold text-[var(--ink)]">Responsive by default</h3>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                Mobile-first layouts, readable spacing, and touch-friendly actions keep the experience smooth on phones, tablets, and desktops.
              </p>
            </div>
            <div className="feature-card">
              <p className="feature-metric">02</p>
              <h3 className="mt-4 text-2xl font-semibold text-[var(--ink)]">Strong information hierarchy</h3>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                Visitors immediately see what the practice treats, why it is trusted, and how to take the next step.
              </p>
            </div>
            <div className="feature-card">
              <p className="feature-metric">03</p>
              <h3 className="mt-4 text-2xl font-semibold text-[var(--ink)]">Conversion-focused flow</h3>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                Strategic call-to-action placement guides patients to the contact page without overwhelming them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="cta-band">
            <div>
              <p className="section-kicker text-white/70">Start Here</p>
              <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Ready to discuss symptoms, recovery goals, or treatment options?
              </h2>
            </div>
            <Link to="/contact" className="white-link">
              Contact the Office
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
