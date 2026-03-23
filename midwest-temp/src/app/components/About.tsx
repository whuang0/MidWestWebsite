import { Award, HeartHandshake, Microscope, Users } from "lucide-react";

const values = [
  {
    title: "Clinical Excellence",
    description: "Evidence-based care, careful diagnosis, and treatment recommendations that prioritize long-term function.",
    icon: Microscope,
  },
  {
    title: "Patient Advocacy",
    description: "Respectful communication that helps patients make informed decisions with confidence.",
    icon: HeartHandshake,
  },
  {
    title: "Collaborative Recovery",
    description: "Support that extends beyond procedures into therapy, follow-up, and return-to-life planning.",
    icon: Users,
  },
];

const team = [
  {
    name: "Dr. Matthew Winterton",
    role: "Board-Certified Orthopedic Hand Surgeon",
    bio: "Leads the practice with specialized expertise in hand, wrist, elbow, and shoulder care, pairing advanced treatment with a patient-first style.",
  },
  {
    name: "Care Coordination Team",
    role: "Scheduling, Insurance, and Recovery Support",
    bio: "Helps patients navigate appointments, forms, and next steps so the experience feels organized and easy from start to finish.",
  },
];

const credentials = [
  "Board-certified orthopedic training",
  "Specialized upper extremity treatment focus",
  "Modern minimally invasive techniques",
  "Personalized recovery planning",
];

export function About() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="feature-card h-full">
            <p className="section-kicker">Our Mission</p>
            <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl">
              Deliver expert orthopedic care with warmth, clarity, and trust.
            </h1>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
              The About page is structured to feel credible and human, combining mission, values, team profiles, and credentials in a layout that looks polished without feeling corporate or cold.
            </p>
          </div>

          <div className="hero-card">
            <div className="relative z-10">
              <p className="text-sm uppercase tracking-[0.28em] text-white/65">Credentials</p>
              <h2 className="font-display mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Expertise patients can trust when treatment decisions matter.
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {credentials.map((item) => (
                  <div key={item} className="glass-dark">
                    <Award className="h-5 w-5 text-cyan-200" />
                    <p className="mt-3 text-sm leading-6 text-white/88">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {values.map(({ title, description, icon: Icon }) => (
            <article key={title} className="soft-panel">
              <Icon className="h-6 w-6 text-[var(--accent)]" />
              <h2 className="mt-5 text-2xl font-semibold text-[var(--ink)]">{title}</h2>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {team.map((person) => (
            <article key={person.name} className="feature-card">
              <p className="section-kicker">{person.role}</p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-[var(--ink)]">{person.name}</h2>
              <p className="mt-4 text-base leading-7 text-[var(--muted)]">{person.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
