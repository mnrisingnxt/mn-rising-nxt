import type { Metadata } from "next";
import Pill from "@/components/Pill";
import StatCard from "@/components/StatCard";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";
import CopyLinkButton from "@/components/CopyLinkButton";

export const metadata: Metadata = {
  title: "MN Rising NXT — For Students",
  description:
    "Free access to mixers with 100+ Twin Cities professionals. A head start. Get in the room.",
  openGraph: {
    title: "MN Rising NXT — For Students",
    description: "Get in the room before your peers know the room exists.",
    images: [{ url: "/og/students.png", width: 1200, height: 630 }],
  },
};

const valueTiles = [
  {
    icon: "🤝",
    label: "Real seat in a real room",
    body: "Free access to mixers with 100+ Twin Cities professionals — finance, real estate, entrepreneurship, construction, and more.",
  },
  {
    icon: "🎟",
    label: "Discounted conference access",
    body: "Reduced-price entry to the MN Rising Professionals September conference. The full event. The full network.",
  },
  {
    icon: "👥",
    label: "Curated peer community",
    body: "A group of equally driven Twin Cities students. The kind of peers who raise your ceiling.",
  },
  {
    icon: "🗣",
    label: "Conversational reps",
    body: "Informal practice with real professionals in low-stakes settings. The skill that compounds forever.",
  },
  {
    icon: "⏩",
    label: "A head start",
    body: "Most students don't get in a professional room until college or later. You're starting now.",
  },
];

const faqs = [
  {
    q: "What do I wear?",
    a: "Business casual — clean jeans and a button-down or blouse works. You're not presenting at a board meeting. You're having conversations. Dress like you care, not like you're trying too hard.",
  },
  {
    q: "Is it awkward?",
    a: "The first five minutes are. Then it isn't. The professionals in the room showed up because they want to talk to students — they're rooting for you. We'll give you a briefing with conversation starters before the event.",
  },
  {
    q: "How old does everyone else look?",
    a: "Most professionals at MN Rising events are in their 20s, 30s, and 40s. The 35 Under 35 crowd is closer to your age than you'd expect. Nobody will treat you like a kid.",
  },
  {
    q: "Can I bring a friend?",
    a: "Yes. In fact, we actively want you to. Use the referral field in the signup form — we thank-you-DM whoever sent you.",
  },
  {
    q: "What if I don't know what to ask?",
    a: "We send every student a pre-event briefing with specific questions that open real conversations. Start with: 'What do you actually do on a normal Tuesday?' It works every time.",
  },
];

export default function StudentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink min-h-[60vh] flex flex-col justify-end pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn>
            <Pill dark>For students</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-7xl tracking-tighter text-cream leading-none mb-6">
              Get in the room.
            </h1>
            <p className="text-stone-600 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
              Your network decides more about your future than your GPA does. Most high schoolers
              won&apos;t figure that out until it&apos;s too late to start building one. We exist to fix that.
            </p>
            <Button href="/signup" variant="primary" dark>
              Sign up — it&apos;s free
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Value tiles */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>What you get</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-16">
              Five things nobody else offers you right now.
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {valueTiles.map((tile, i) => (
              <FadeIn key={tile.label} delay={i * 60}>
                <div className="bg-cream border border-stone-100 rounded-2xl p-8 shadow-sm h-full">
                  <div className="text-2xl mb-4">{tile.icon}</div>
                  <p className="font-display font-extrabold text-lg tracking-tight text-ink mb-2">
                    {tile.label}
                  </p>
                  <p className="text-stone-600 text-sm leading-relaxed">{tile.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Who's in the room */}
      <section className="bg-ink py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill dark>Who&apos;s in the room</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-cream mb-8">
              The people who decide what gets built in this city.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed mb-12">
              Real estate, finance, sales, construction, entrepreneurship — the full lineup that shows
              up at MN Rising Professionals events, plus 35 Under 35 honorees and rising local leaders.
            </p>
          </FadeIn>

          {/* Industry bar chart */}
          <div className="space-y-4">
            {[
              { label: "Real Estate", pct: 55 },
              { label: "Finance", pct: 25 },
              { label: "Sales", pct: 15 },
              { label: "Construction", pct: 5 },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={i * 80}>
                <div className="flex items-center gap-4">
                  <p className="font-mono text-xs tracking-widest uppercase text-stone-600 w-28 flex-shrink-0">
                    {item.label}
                  </p>
                  <div className="flex-1 bg-stone-800 rounded-full h-2">
                    <div
                      className="bg-orange h-2 rounded-full"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <p className="font-mono text-xs text-stone-600 w-10 text-right">{item.pct}%</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>How it works</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-16">
              Three steps. That&apos;s it.
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", label: "Sign up", body: "Free. 30 seconds. You're on the list." },
              { step: "02", label: "Show up", body: "Come to the next mixer. We'll brief you beforehand." },
              { step: "03", label: "Keep going", body: "Conference access. Community. A network that compounds." },
            ].map((s, i) => (
              <FadeIn key={s.step} delay={i * 80}>
                <div className="flex flex-col">
                  <p className="font-display font-extrabold text-5xl text-orange tracking-tighter mb-4">
                    {s.step}
                  </p>
                  <p className="font-display font-extrabold text-xl tracking-tight text-ink mb-2">
                    {s.label}
                  </p>
                  <p className="text-stone-600 text-sm leading-relaxed">{s.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* The numbers */}
      <section className="bg-stone-100 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>The numbers</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-ink mb-12">
              Why this is not optional.
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard stat="#1" description="Predictor of upward mobility is cross-class friendships." source="Chetty, Nature 2022" />
            <StatCard stat="70%+" description="Of jobs filled through networks before they're ever posted." source="Hidden job market research" />
            <StatCard stat="29%" description="Of U.S. LinkedIn users are now Gen Z. Your peers are already there." source="Sprout Social 2026" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <Pill>FAQ</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-ink mb-12">
              Questions students actually ask.
            </h2>
          </FadeIn>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl tracking-tighter text-cream mb-6">
              Most of your peers are coasting.
              <br />
              <span className="text-orange">The ones in this room aren&apos;t.</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button href="/signup" variant="primary" dark>
                Sign up — it&apos;s free
              </Button>
            </div>
            <p className="text-stone-600 text-sm">
              Got a friend who needs to see this?{" "}
              <CopyLinkButton url="https://mnrisingnxt.com/students" />
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-stone-100">
      {items.map((item, i) => (
        <FaqItem key={i} q={item.q} a={item.a} />
      ))}
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group py-5">
      <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
        <span className="font-medium text-ink text-base">{q}</span>
        <span className="flex-shrink-0 w-5 h-5 rounded-full border border-stone-100 flex items-center justify-center text-stone-600 group-open:rotate-45 transition-transform duration-200 text-sm">
          +
        </span>
      </summary>
      <p className="mt-4 text-stone-600 text-base leading-relaxed">{a}</p>
    </details>
  );
}
