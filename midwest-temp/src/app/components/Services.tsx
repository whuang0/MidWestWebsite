import { Bone, HandMetal, ShieldPlus, Sparkles, Syringe, Target, Wrench } from "lucide-react";

const featuredServices = [
  {
    title: "Carpal Tunnel Syndrome",
    description: "Evaluation and treatment plans for numbness, tingling, weakness, and night pain caused by median nerve compression.",
    icon: HandMetal,
  },
  {
    title: "Trigger Finger",
    description: "Non-surgical care and procedure options that restore smoother finger motion and reduce catching or locking.",
    icon: Target,
  },
  {
    title: "Hand & Wrist Fractures",
    description: "Accurate diagnosis, splinting, and surgical stabilization when needed to protect long-term function.",
    icon: Bone,
  },
  {
    title: "Rotator Cuff Repair",
    description: "Shoulder care focused on pain relief, restoring strength, and returning patients to work and activity.",
    icon: ShieldPlus,
  },
  {
    title: "Tennis & Golfer's Elbow",
    description: "Targeted elbow treatment for tendon irritation, overuse pain, and reduced grip strength.",
    icon: Wrench,
  },
  {
    title: "Arthritis Treatment",
    description: "Thoughtful management strategies that balance pain control, mobility, and preservation of daily function.",
    icon: Sparkles,
  },
  {
    title: "Sports & Work Injuries",
    description: "Plans built around returning patients to performance, productivity, and confidence as efficiently as possible.",
    icon: ShieldPlus,
  },
  {
    title: "Injection & Non-Surgical Care",
    description: "Cortisone injections, bracing, therapy coordination, and other conservative options before surgery is considered.",
    icon: Syringe,
  },
];

const additionalConditions = [
  "Cubital tunnel syndrome",
  "De Quervain's tenosynovitis",
  "Ganglion cysts",
  "Dupuytren's contracture",
  "Scaphoid injuries",
  "TFCC tears",
  "Thumb CMC arthritis",
  "Mallet finger",
  "Skier's thumb",
  "Tendon lacerations",
  "Finger dislocations",
  "Boxer's fractures",
  "SLAP tears",
  "Biceps tendon injuries",
  "Shoulder instability",
  "Frozen shoulder",
  "Labral injuries",
  "Distal radius fractures",
  "Ulnar nerve compression",
  "Elbow stiffness",
  "Olecranon bursitis",
  "Shoulder impingement",
  "Post-traumatic stiffness",
  "Nerve and tendon pain",
];

const treatmentProcess = [
  "Comprehensive evaluation and imaging review",
  "Clear explanation of diagnosis and severity",
  "Personalized non-surgical or surgical recommendations",
  "Therapy and rehabilitation coordination",
];

export function Services() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-6">
        <div className="section-heading">
          <p className="section-kicker">Services</p>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl">
            Comprehensive treatment for upper extremity conditions.
          </h1>
          <p className="section-copy">
            From hand and wrist pain to shoulder injuries and arthritis care, the service lineup is built to reflect a broad, professional orthopedic practice with modern presentation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {featuredServices.map(({ title, description, icon: Icon }) => (
            <article key={title} className="soft-panel h-full">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-[var(--ink)]">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="feature-card">
            <p className="section-kicker">22+ Additional Conditions</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {additionalConditions.map((condition) => (
                <div key={condition} className="rounded-2xl border border-[var(--border)] bg-white/75 px-4 py-3 text-sm text-[var(--ink)] shadow-sm">
                  {condition}
                </div>
              ))}
            </div>
          </div>

          <div className="hero-card min-h-full">
            <div className="relative z-10">
              <p className="text-sm uppercase tracking-[0.28em] text-white/65">Treatment Process</p>
              <h2 className="font-display mt-4 text-3xl font-semibold text-white">
                A simple path from diagnosis to recovery.
              </h2>
              <div className="mt-6 grid gap-4">
                {treatmentProcess.map((step, index) => (
                  <div key={step} className="glass-dark">
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/75">Step 0{index + 1}</p>
                    <p className="mt-2 text-sm leading-6 text-white/88">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
