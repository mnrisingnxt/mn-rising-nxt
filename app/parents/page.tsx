import type { Metadata } from "next";
import Pill from "@/components/Pill";
import StatCard from "@/components/StatCard";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "MN Rising NXT — For Parents",
  description:
    "Direct answers to the questions parents actually ask about MN Rising NXT.",
  openGraph: {
    title: "MN Rising NXT — For Parents",
    description: "Direct answers to the questions parents actually ask.",
    images: [{ url: "/og/parents.png", width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: "What is MN Rising NXT?",
    a: "MN Rising NXT is a youth networking initiative for ambitious Twin Cities high schoolers. We connect students to Minnesota's established professional community through real, in-person events. We are built in partnership with MN Rising Professionals, the same organization behind the 35 Under 35 program. We are not a club, a tutoring service, or a college admissions program.",
  },
  {
    q: "Who runs it?",
    a: "The student-facing side — recruitment, content, schools, parent communication — is run by a Twin Cities high schooler. The events themselves are produced by MN Rising Professionals, an established Minnesota organization that has been running professional networking events, conferences, and the 35 Under 35 program for years.",
  },
  {
    q: "Where do events happen?",
    a: "At established Minneapolis venues that MN Rising Professionals already uses for their adult mixer circuit. These are public, well-lit, professionally-staffed spaces — the exact rooms where Twin Cities professionals already gather. Each event has a defined start and end time.",
  },
  {
    q: "Will there be alcohol at the venue?",
    a: "Many of the venues serve alcohol because they are full-service restaurants and event spaces. Students do not consume alcohol. Staff at these venues are trained on age verification. We treat under-18 attendance with the same standards as a school-sanctioned restaurant outing or a teen attending a sporting event in a venue that happens to serve alcohol.",
  },
  {
    q: "How much does it cost?",
    a: "The mixers are free for students. The MN Rising Professionals September conference offers a discounted student ticket price. There are no membership fees, no recurring costs, and no required purchases.",
  },
  {
    q: "Who else attends?",
    a: "Working professionals from across Minnesota — finance, real estate, sales, construction, entrepreneurship — plus 35 Under 35 honorees and rising local leaders. Each event typically draws 100+ adults. Your student will be in a room with the kind of people most don't encounter until well into college.",
  },
  {
    q: "What does my student actually do at a mixer?",
    a: "Walk in, get checked in (we use NXT-branded nametags so adults know to engage), and have informal conversations with whoever is in the room. We provide a written pre-event briefing covering what to wear, what to ask, and how to introduce themselves. Students are not on a panel and not expected to perform — they are guests.",
  },
  {
    q: "Is this safe for my student?",
    a: "Events are hosted at public venues with professional staff. MN Rising Professionals vets the event environment. Students are never required to share personal contact information with attendees. The environment is professional, not social-media-style open. If you have a specific safety question, email us directly.",
  },
  {
    q: "Why does this matter for my student specifically?",
    a: "Research from Harvard economist Raj Chetty, drawing on 72.2 million Americans, found that cross-class friendships — relationships that cross socioeconomic lines — are the single strongest predictor of upward mobility identified to date. The professional relationships your student builds before college are the ones that open doors after it.",
  },
  {
    q: "How do I reach someone with a question?",
    a: "Email mnrisingnxt@gmail.com with 'Parent question' in the subject line. We respond within 48 hours.",
  },
];

export default function ParentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream min-h-[55vh] flex flex-col justify-end pt-32 pb-20 px-6 border-b border-stone-100">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn>
            <div className="mb-6">
              <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-3">
                Hosted by MN Rising Professionals
              </p>
            </div>
            <Pill>For parents</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl tracking-tighter text-ink leading-none mb-6">
              Direct answers to the questions parents actually ask.
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              Plain language. No jargon. Everything you need to decide whether this is right for your student.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="divide-y divide-stone-100">
            {faqs.map((item, i) => (
              <FadeIn key={i} delay={i * 30}>
                <details className="group py-6">
                  <summary className="flex items-start justify-between cursor-pointer list-none gap-6">
                    <span className="font-medium text-ink text-base md:text-lg leading-snug">
                      {item.q}
                    </span>
                    <span className="flex-shrink-0 mt-1 w-5 h-5 rounded-full border border-stone-100 flex items-center justify-center text-stone-600 group-open:rotate-45 transition-transform duration-200 text-sm">
                      +
                    </span>
                  </summary>
                  <p className="mt-5 text-stone-600 text-base leading-relaxed">{item.a}</p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Research section */}
      <section className="bg-stone-100 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Why it matters</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-6">
              The research behind the initiative.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mb-12 leading-relaxed">
              These aren&apos;t talking points. They are the most-cited findings in modern social science on youth outcomes and economic mobility.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard
              stat="#1"
              description="Predictor of upward economic mobility is cross-class friendships. Bigger than school quality. Bigger than family structure."
              source="Chetty, Nature 2022"
            />
            <StatCard
              stat="1 in 3"
              description="Young Americans grows up without a mentor. Students with mentors are 55% more likely to enroll in college."
              source="MENTOR national study"
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-display font-extrabold text-3xl tracking-tight text-ink mb-4">
              Have a question I didn&apos;t answer?
            </h2>
            <p className="text-stone-600 mb-8">
              Email directly — every parent question gets a personal response.
            </p>
            <Button
              href="mailto:mnrisingnxt@gmail.com?subject=Parent question about MN Rising NXT"
              variant="primary"
            >
              Email us
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
