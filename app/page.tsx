import type { Metadata } from "next";
import Link from "next/link";
import StatCard from "@/components/StatCard";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "MN Rising NXT — Start before they tell you to.",
  description:
    "MN Rising NXT connects ambitious Twin Cities high schoolers with Minnesota's professional community. Free mixers, real conversations, a head start.",
  openGraph: {
    title: "MN Rising NXT — Start before they tell you to.",
    description:
      "Connecting Twin Cities high schoolers to the professional world. Free. Real. Now.",
    images: [{ url: "/og/home.png", width: 1200, height: 630 }],
  },
};

const audienceTiles = [
  {
    href: "/students",
    label: "Students",
    body: "Get in the room before your peers even know the room exists.",
  },
  {
    href: "/parents",
    label: "Parents",
    body: "Direct answers to every question you actually have.",
  },
  {
    href: "/schools",
    label: "Schools",
    body: "For DECA advisors, NHS sponsors, and counselors ready to act.",
  },
  {
    href: "/sponsors",
    label: "Sponsors",
    body: "Reach the highest-quality talent pipeline in the metro. Four years early.",
  },
  {
    href: "/professionals",
    label: "Professionals",
    body: "Ten minutes. That's the ask. Here's why it matters.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen bg-ink flex flex-col justify-center pt-32 pb-24 px-6 overflow-hidden">
        <p className="absolute top-28 right-6 font-mono text-xs text-stone-600 tracking-widest hidden md:block">
          MPLS / ST. PAUL · v.2026
        </p>

        <div className="max-w-5xl mx-auto w-full">
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-[clamp(64px,9vw,120px)] leading-[0.95] tracking-tighter text-cream mb-8">
            Your{" "}
            <span className="text-orange">network</span>{" "}
            decides more about your{" "}
            <span className="text-orange">future</span>{" "}
            than your GPA does.
          </h1>

          <p className="text-stone-600 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
            Most high schoolers won&apos;t figure that out until it&apos;s too late to start building one.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <Button href="/signup" variant="primary" dark>
              Start before they tell you to.
            </Button>
            <Link
              href="/why"
              className="inline-flex items-center gap-2 text-cream/70 hover:text-orange transition-colors duration-150 font-medium"
            >
              Read the case →
            </Link>
          </div>
        </div>
      </section>

      {/* ── The Case ─────────────────────────────────────────────── */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>The Case</Pill>
            <p className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-4">
              This is not opinion.
            </p>
            <p className="text-stone-600 text-lg max-w-2xl mb-16 leading-relaxed">
              It is the most studied finding in modern social science. We built MN Rising NXT against it.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard
              stat="#1"
              description="Predictor of upward mobility is cross-class friendships."
              source="Chetty, Nature 2022"
            />
            <StatCard
              stat="1 in 3"
              description="Young Americans grows up without a mentor."
              source="MENTOR national study"
            />
            <StatCard
              stat="70%+"
              description="Of jobs are filled before they're ever publicly posted."
              source="Hidden job market research"
            />
          </div>

          <FadeIn delay={100}>
            <Link
              href="/why"
              className="inline-flex items-center gap-2 text-orange font-medium hover:text-orange-dark transition-colors duration-150"
            >
              Read the full case →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── Who it's for ─────────────────────────────────────────── */}
      <section className="bg-ink py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Who it&apos;s for</Pill>
            <p className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-cream mb-16">
              Everyone in the room.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {audienceTiles.map((tile, i) => (
              <FadeIn key={tile.href} delay={i * 60}>
                <Link
                  href={tile.href}
                  className="group block bg-stone-800 rounded-2xl p-8 hover:bg-stone-800/80 transition-colors duration-200 h-full"
                >
                  <p className="font-display font-extrabold text-xl tracking-tight text-cream mb-3 group-hover:text-orange transition-colors duration-150">
                    {tile.label} →
                  </p>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {tile.body}
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Upcoming Event ───────────────────────────────────────── */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Mixer</Pill>
            <h2 className="mt-6 font-display font-extrabold text-4xl md:text-6xl tracking-tighter text-ink mb-16">
              Get in the room<span className="text-orange">.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={80}>
            <div className="border-t border-stone-100 pt-8 mb-10">
              <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-3">
                Next mixer
              </p>
              <p className="text-ink text-xl font-medium mb-2">
                Date to be announced.
              </p>
              <p className="text-stone-600">
                Sign up and you&apos;ll be the first to hear.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={140}>
            <Button href="/signup" variant="primary">
              Sign up to hear first
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
