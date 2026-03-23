import { Clock3, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

const officeDetails = [
  {
    title: "Office",
    value: "1250 Midwest Medical Parkway, Suite 200, Indianapolis, IN 46240",
    icon: MapPin,
  },
  {
    title: "Phone",
    value: "(555) 555-0123",
    icon: Phone,
  },
  {
    title: "Email",
    value: "appointments@midwesthandsurgery.com",
    icon: Mail,
  },
  {
    title: "Hours",
    value: "Monday-Friday, 8:00 AM-5:00 PM",
    icon: Clock3,
  },
];

const insuranceAccepted = [
  "Most major PPO plans",
  "Workers' compensation cases",
  "Personal injury coordination",
  "Self-pay consultations available",
];

export function Contact() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-6">
        <div className="section-heading">
          <p className="section-kicker">Contact</p>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-[var(--ink)] sm:text-6xl">
            Make it easy for patients to reach out and get scheduled.
          </h1>
          <p className="section-copy">
            This page combines a polished contact form, office details, and insurance guidance so visitors can act immediately without hunting for basic information.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="feature-card">
            <p className="section-kicker">Request an Appointment</p>
            <form className="mt-6 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" name="firstName" placeholder="Jordan" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" name="lastName" placeholder="Parker" />
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="name@example.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="(555) 555-0123" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="condition">Condition or Concern</Label>
                <Input id="condition" name="condition" placeholder="Carpal tunnel, shoulder pain, fracture follow-up..." />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Share a few details about symptoms, injury date, or the type of appointment you need."
                />
              </div>
              <Button type="submit">Send Request</Button>
            </form>
          </div>

          <div className="grid gap-6">
            <div className="hero-card">
              <div className="relative z-10">
                <p className="text-sm uppercase tracking-[0.28em] text-white/65">Office Information</p>
                <div className="mt-6 grid gap-4">
                  {officeDetails.map(({ title, value, icon: Icon }) => (
                    <div key={title} className="glass-dark">
                      <Icon className="h-5 w-5 text-cyan-200" />
                      <p className="mt-3 text-xs uppercase tracking-[0.22em] text-white/60">{title}</p>
                      <p className="mt-2 text-sm leading-6 text-white/90">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="soft-panel">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="section-kicker">Insurance Information</p>
                  <h2 className="mt-1 text-2xl font-semibold text-[var(--ink)]">Coverage guidance</h2>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {insuranceAccepted.map((item) => (
                  <div key={item} className="rounded-2xl border border-[var(--border)] bg-white/75 px-4 py-3 text-sm text-[var(--ink)] shadow-sm">
                    {item}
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
