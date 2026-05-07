import type { Metadata } from "next";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "MN Rising NXT — For Professionals",
  description:
    "Why Minnesota professionals back this initiative. Ten minutes. That's the ask.",
  openGraph: {
    title: "MN Rising NXT — For Professionals",
    description: "Talk to a 17-year-old for 10 minutes. That's the ask.",
    images: [{ url: "/og/professionals.png", width: 1200, height: 630 }],
  },
};

export default function ProfessionalsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink min-h-[55vh] flex flex-col justify-end pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn>
            <Pill dark>For professionals</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl tracking-tighter text-cream leading-none mb-6">
              Why MN professionals back this initiative.
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              Built for MN Rising Professionals members, 35 Under 35 honorees, and anyone
              who attends NXT mixers as the adult side of the room.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Endorsement placeholder */}
      <section className="bg-cream py-16 px-6 border-b border-stone-100">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="border border-dashed border-stone-100 rounded-2xl p-10 text-center">
              <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-4">
                MN Rising Professionals
              </p>
              <p className="text-ink text-lg leading-relaxed italic">
                &ldquo;Endorsement from the MN Rising Professionals organizer — coming soon.&rdquo;
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What you do */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>What you actually do</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-6">
              Talk to a 17-year-old for 10 minutes.
            </h2>
            <p className="text-ink text-xl max-w-2xl leading-relaxed mb-4">
              That&apos;s the ask.
            </p>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed mb-8">
              Tell them what you do, what you wish you&apos;d known, what they should ask their next mentor.
              You&apos;re not on a panel. You&apos;re not presenting. You&apos;re having a conversation at an event
              you&apos;d likely be at anyway.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              {
                label: "Same room",
                body: "NXT mixers happen alongside MN Rising Professionals events. No extra trip, no extra night.",
              },
              {
                label: "No curriculum",
                body: "No slides, no prep, no workshop to design. Show up and have a real conversation.",
              },
              {
                label: "Real impact",
                body: "Research from Harvard: cross-class friendships are the #1 predictor of upward mobility. You are that friendship.",
              },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={i * 80}>
                <div className="bg-cream border border-stone-100 rounded-2xl p-8 shadow-sm">
                  <p className="font-display font-extrabold text-lg tracking-tight text-ink mb-3">
                    {item.label}
                  </p>
                  <p className="text-stone-600 text-sm leading-relaxed">{item.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why 10 minutes matters */}
      <section className="bg-ink py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill dark>Why it matters</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-cream mb-6">
              Mentorship without the commitment.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed mb-8">
              Most professionals want to give back. Most don&apos;t have bandwidth for a formal mentorship.
              NXT is designed for exactly that constraint.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <FadeIn>
              <div className="bg-stone-800 rounded-2xl p-8">
                <p className="font-display font-extrabold text-5xl text-orange tracking-tighter mb-4">
                  1 in 3
                </p>
                <p className="text-cream text-base leading-relaxed">
                  Young Americans grows up without a mentor. Students with mentors are 55% more
                  likely to enroll in college and 130% more likely to hold leadership positions.
                </p>
                <p className="mt-4 font-mono text-xs text-stone-600 uppercase tracking-wide">
                  MENTOR national study
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={80}>
              <div className="bg-stone-800 rounded-2xl p-8">
                <p className="font-display font-extrabold text-2xl text-cream tracking-tight mb-4 leading-tight">
                  &ldquo;The moderately weak connections in your network drive job mobility more than
                  your closest friends do.&rdquo;
                </p>
                <p className="font-mono text-xs text-stone-600 uppercase tracking-wide">
                  Granovetter 1973, confirmed at scale by MIT / LinkedIn 2022
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How to attend */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn>
            <Pill>How to attend</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-ink mb-6">
              Through MN Rising Professionals.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              NXT mixers are part of the existing MN Rising Professionals event calendar.
              Register through their platform and you&apos;re in.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="https://mnrisingprofessionals.com" variant="primary">
                MN Rising Professionals →
              </Button>
              <Button href="/signup" variant="outline">
                Sign up for NXT updates
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
