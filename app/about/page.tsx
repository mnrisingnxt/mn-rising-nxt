import type { Metadata } from "next";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "MN Rising NXT — About",
  description:
    "How MN Rising NXT started, who built it, and where it's going.",
  openGraph: {
    title: "MN Rising NXT — About",
    description: "How MN Rising NXT started and where it's going.",
    images: [{ url: "/og/about.png", width: 1200, height: 630 }],
  },
};

const phases = [
  {
    phase: "Phase 1",
    label: "May 2026 mixer",
    detail: "First event. First cohort. Prove the room works.",
  },
  {
    phase: "Phase 2",
    label: "September conference",
    detail: "Discounted student cohort at the MN Rising Professionals September conference.",
  },
  {
    phase: "Phase 3",
    label: "School partnerships",
    detail: "DECA, NHS, counselors. Structured pipelines from school to event.",
  },
  {
    phase: "Phase 4",
    label: "Peer community",
    detail: "A recurring student cohort with its own identity, rituals, and alumni network.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream min-h-[50vh] flex flex-col justify-end pt-32 pb-20 px-6 border-b border-stone-100">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn>
            <Pill>About</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl tracking-tighter text-ink leading-none mb-6">
              How this started.
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Origin story */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="prose prose-lg text-stone-600 leading-relaxed space-y-6">
              <p className="text-ink text-xl font-medium leading-relaxed">
                MN Rising NXT started because of a room I wasn&apos;t in.
              </p>
              <p>
                Working near a MN Rising Professionals mixer, I watched through the glass as 100+
                of the most connected people in the Twin Cities had conversations that would shape
                their careers. Introductions, referrals, opportunities — the casual kind that doesn&apos;t
                show up on a job board. The kind most people don&apos;t access until they&apos;re 25 and deep
                in debt.
              </p>
              <p>
                I was in high school. I had no business being in that room. And I couldn&apos;t figure
                out why high schoolers were systematically excluded from it.
              </p>
              <p>
                MN Rising NXT is the answer to that question. It&apos;s built in direct partnership with
                MN Rising Professionals — the same organization behind the 35 Under 35 program.
                They provide the events, the professionals, and the credibility. We recruit the
                students, handle the outreach, and build the bridge.
              </p>
              <p>
                The research is clear on what happens when young people get into those rooms early.
                We built a program around that research and put it into practice in the Twin Cities.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Partnership */}
      <section className="bg-ink py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill dark>The partnership</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-cream mb-6">
              Built with MN Rising Professionals.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
              <div>
                <p className="font-mono text-xs tracking-widest uppercase text-orange mb-4">
                  What MN Rising Professionals provides
                </p>
                <ul className="space-y-3 text-stone-600">
                  {[
                    "Event infrastructure and venues",
                    "Professional attendee network",
                    "35 Under 35 honorees",
                    "Organizational credibility",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-orange mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest uppercase text-orange mb-4">
                  What MN Rising NXT provides
                </p>
                <ul className="space-y-3 text-stone-600">
                  {[
                    "Student recruitment and outreach",
                    "School partnerships and advisor relations",
                    "Parent communication",
                    "Pre-event student briefings",
                    "Content, brand, and social presence",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-orange mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Roadmap</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-ink mb-16">
              Where this is going.
            </h2>
          </FadeIn>
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-[88px] top-4 bottom-4 w-px bg-stone-100" />
            <div className="space-y-8">
              {phases.map((p, i) => (
                <FadeIn key={p.phase} delay={i * 80}>
                  <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                    <div className="md:w-24 flex-shrink-0">
                      <div className="hidden md:flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-orange flex-shrink-0 relative z-10" />
                        <p className="font-mono text-xs tracking-widest uppercase text-orange whitespace-nowrap">
                          {p.phase}
                        </p>
                      </div>
                      <p className="md:hidden font-mono text-xs tracking-widest uppercase text-orange">
                        {p.phase}
                      </p>
                    </div>
                    <div className="bg-cream border border-stone-100 rounded-2xl p-6 shadow-sm flex-1">
                      <p className="font-display font-extrabold text-lg tracking-tight text-ink mb-2">
                        {p.label}
                      </p>
                      <p className="text-stone-600 text-sm leading-relaxed">{p.detail}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ambassador CTA */}
      <section className="bg-ink py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <Pill dark>Get involved</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-cream mb-4">
              Want to help build this?
            </h2>
            <p className="text-stone-600 mb-10">
              We&apos;re looking for student ambassadors at Twin Cities high schools. If you want to
              recruit for your school and help shape NXT, reach out.
            </p>
            <Button
              href="mailto:mnrisingnxt@gmail.com?subject=Ambassador application"
              variant="primary"
              dark
            >
              Apply to be an ambassador
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
