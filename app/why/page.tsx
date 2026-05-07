import type { Metadata } from "next";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";
import ManifestoPanels from "./ManifestoPanels";

export const metadata: Metadata = {
  title: "MN Rising NXT — Why it matters",
  description:
    "The research, the window, and the reason MN Rising NXT exists. Read the manifesto.",
  openGraph: {
    title: "MN Rising NXT — Why it matters",
    description: "There is a window. Read the manifesto.",
    images: [{ url: "/og/why.png", width: 1200, height: 630 }],
  },
};

const caseCards = [
  {
    label: "Chetty et al., Nature 2022",
    stat: "#1",
    body: "Cross-class friendships are the single strongest predictor of upward economic mobility identified to date — drawing on the social networks of 72.2 million Americans. Bigger than school quality. Bigger than family structure.",
    link: "https://www.nature.com/articles/s41586-022-04997-3",
  },
  {
    label: "Granovetter 1973 + MIT/LinkedIn 2022",
    stat: "Weak ties",
    body: "A five-year study of 20 million LinkedIn users confirmed that moderately weak connections — not close friends — drive job mobility. For a high schooler, every adult met at an event is exactly that weak tie.",
    link: null,
  },
  {
    label: "MENTOR national study",
    stat: "1 in 3",
    body: "One in three young Americans grows up without a mentor. Students with mentors are 55% more likely to enroll in college and 130% more likely to hold leadership positions.",
    link: null,
  },
  {
    label: "CLEAR Career Academies",
    stat: "+$174/mo",
    body: "Lifetime monthly earnings boost from career-academy-style high school exposure. The earlier the professional exposure, the larger and more durable the outcome.",
    link: null,
  },
  {
    label: "OECD PISA 2022",
    stat: "2 in 5",
    body: "Fifteen-year-olds across OECD countries have no clear career plans — a share that has grown by more than half since 2018. Almost half say school has done little to prepare them for adult life.",
    link: null,
  },
  {
    label: "MN DEED",
    stat: "67%",
    body: "Twin Cities youth workforce retention — the highest of any Minnesota region. The students you reach now overwhelmingly stay and build careers here.",
    link: null,
  },
  {
    label: "Hidden job market research",
    stat: "70%+",
    body: "Of jobs are never publicly posted — filled through networks and referrals before they hit a job board. Employee referrals account for more than 30% of all hires.",
    link: null,
  },
];

export default function WhyPage() {
  return (
    <>
      {/* Manifesto scroll experience */}
      <ManifestoPanels />

      {/* ── The Case (long-form, below manifesto) ─────────────────── */}
      <section id="case" className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <Pill>The Case</Pill>
            <p className="mt-4 font-mono text-xs tracking-widest uppercase text-stone-600 mb-2">
              Research that built this initiative
            </p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl tracking-tighter text-ink mb-6 mt-4">
              Built for the skeptic.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mb-16 leading-relaxed">
              Every claim on this site traces to peer-reviewed research or government data.
              Here&apos;s the full stack.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseCards.map((card, i) => (
              <FadeIn key={card.label} delay={i * 50}>
                <div className="bg-cream border border-stone-100 rounded-2xl p-8 h-full shadow-sm">
                  <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-3">
                    {card.label}
                  </p>
                  <p className="font-display font-extrabold text-4xl text-orange tracking-tighter mb-4">
                    {card.stat}
                  </p>
                  <p className="text-ink text-base leading-relaxed mb-4">
                    {card.body}
                  </p>
                  {card.link && (
                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-orange hover:text-orange-dark transition-colors duration-150 underline underline-offset-2"
                    >
                      Read the study →
                    </a>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={200}>
            <div className="mt-20 pt-12 border-t border-stone-100 text-center">
              <p className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-8">
                You&apos;ve read the case.<br />
                <span className="text-orange">Now get in the room.</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/signup" variant="primary">
                  Sign up — it&apos;s free
                </Button>
                <Button href="/students" variant="outline">
                  For students →
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
