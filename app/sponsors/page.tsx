import type { Metadata } from "next";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";
export const metadata: Metadata = {
  title: "MN Rising NXT — For Sponsors",
  description:
    "Back the next generation four years early. Sponsorship opportunities with MN Rising NXT.",
  openGraph: {
    title: "MN Rising NXT — For Sponsors",
    description: "Reach the highest-quality talent pipeline in the metro. Four years early.",
    images: [{ url: "/og/sponsors.png", width: 1200, height: 630 }],
  },
};

const arguments_ = [
  {
    label: "Talent pipeline",
    headline: "Meet them before the career fair does.",
    body: "By the time most companies are recruiting, the most driven Twin Cities students have already decided what fields and companies they're drawn to. NXT is the room where those decisions get made — four to eight years before any competitor is recruiting them.",
  },
  {
    label: "Brand and community impact",
    headline: "A community story you can actually tell.",
    body: "\"Backing the next generation\" is a story most local brands struggle to tell credibly. NXT gives sponsors a specific, named, photographed, measurable program to point at — with student testimonials, attendance numbers, and a partnership with one of the most credible organizations in the state.",
  },
  {
    label: "Multi-decade flywheel",
    headline: "Mindshare that recruiting spend can't replicate.",
    body: "Gen Z makes up 29% of U.S. LinkedIn users. A brand that shows up alongside their first real professional experience earns mindshare that no job fair booth can replicate. The 35 Under 35 program already proves this model at the young-professional level. NXT extends that flywheel by another decade.",
  },
];

const tiers = [
  { label: "Title Sponsor", detail: "Primary naming rights, top placement, all events." },
  { label: "Event Sponsor", detail: "Per-event brand presence and speaking moment." },
  { label: "Industry Sponsor", detail: "Category-exclusive: align with your field." },
  { label: "Scholarship Sponsor", detail: "Fund a student's conference ticket. Named recognition." },
];

export default function SponsorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink min-h-[55vh] flex flex-col justify-end pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn>
            <Pill dark>For sponsors</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl tracking-tighter text-cream leading-none mb-6">
              Back the next generation. Four years early.
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              MN Rising NXT is the rare opportunity to position your brand in front of the
              highest-quality talent pipeline in the Twin Cities — before any of your competitors
              are even thinking about recruiting them.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Data callout */}
      <section className="bg-orange py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-ink/60 mb-3">
                Twin Cities labor market
              </p>
              <p className="font-display font-extrabold text-5xl md:text-7xl tracking-tighter text-ink mb-4 leading-none">
                0.51
              </p>
              <p className="font-display font-extrabold text-xl tracking-tight text-ink">
                Job seekers per open job.
              </p>
            </div>
            <div>
              <p className="text-ink/80 text-lg leading-relaxed">
                The talent isn&apos;t missing. The access is. The Minnesota Chamber frames this as
                a talent access and development problem — not a shortage. Sponsoring NXT is a
                direct contribution to development at age 16, when habits and aspirations are still
                being shaped.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Arguments */}
      <section className="bg-cream py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Why sponsor</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-16">
              Three reasons this is different.
            </h2>
          </FadeIn>
          <div className="space-y-12">
            {arguments_.map((arg, i) => (
              <FadeIn key={arg.label} delay={i * 80}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-stone-100">
                  <div>
                    <p className="font-mono text-xs tracking-widest uppercase text-orange">
                      {arg.label}
                    </p>
                    <p className="font-display font-extrabold text-xl tracking-tight text-ink mt-3">
                      {arg.headline}
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-stone-600 text-base leading-relaxed">{arg.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="bg-stone-100 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Sponsorship packages</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-ink mb-4">
              Custom packages available.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mb-12 leading-relaxed">
              Every sponsorship is tailored to your goals and budget. The tiers below are starting points.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tiers.map((tier, i) => (
              <FadeIn key={tier.label} delay={i * 60}>
                <div className="bg-cream border border-stone-100 rounded-2xl p-6 shadow-sm text-center">
                  <p className="font-mono text-xs tracking-widest uppercase text-orange mb-3">
                    {tier.label}
                  </p>
                  <p className="text-ink text-sm leading-relaxed">{tier.detail}</p>
                  <p className="mt-4 font-mono text-xs text-stone-600">Custom pricing</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Logo wall placeholder */}
          <FadeIn delay={200}>
            <div className="mt-16 border border-dashed border-stone-100 rounded-2xl p-12 text-center">
              <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-2">
                Sponsor wall
              </p>
              <p className="text-stone-600">
                Sponsor logos displayed here as partnerships are confirmed.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Inquiry form */}
      <section className="bg-ink py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <Pill dark>Sponsor an event</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-cream mb-4">
              Let&apos;s talk.
            </h2>
            <p className="text-stone-600 mb-10">
              Tell us about your company and what you&apos;re looking for. We&apos;ll follow up within 48 hours.
            </p>
            <SponsorForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function SponsorForm() {
  const inputClass =
    "bg-stone-800 border border-stone-800 text-cream placeholder-stone-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange transition-colors duration-150 w-full";
  const labelClass = "font-mono text-xs tracking-widest uppercase text-stone-600 mb-1.5 block";

  return (
    <form action="mailto:mnrisingnxt@gmail.com?subject=Sponsorship inquiry" method="GET" className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="s-name" className={labelClass}>Name <span className="text-orange">*</span></label>
          <input id="s-name" name="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="s-company" className={labelClass}>Company <span className="text-orange">*</span></label>
          <input id="s-company" name="company" required className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="s-role" className={labelClass}>Your role <span className="text-orange">*</span></label>
        <input id="s-role" name="role" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="s-email" className={labelClass}>Email <span className="text-orange">*</span></label>
        <input id="s-email" name="email" type="email" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="s-budget" className={labelClass}>Budget range (optional)</label>
        <select id="s-budget" name="budget" className={inputClass + " bg-stone-800"}>
          <option value="">Prefer not to say</option>
          <option value="<1k">Under $1,000</option>
          <option value="1-5k">$1,000 – $5,000</option>
          <option value="5-10k">$5,000 – $10,000</option>
          <option value="10k+">$10,000+</option>
        </select>
      </div>
      <div>
        <label htmlFor="s-message" className={labelClass}>Message</label>
        <textarea
          id="s-message"
          name="body"
          rows={4}
          placeholder="Tell us about your goals and what you're looking for."
          className={inputClass + " resize-none"}
        />
      </div>
      <button
        type="submit"
        className="mt-2 rounded-pill bg-orange text-cream font-display font-extrabold text-sm tracking-tight px-8 py-4 hover:bg-orange-dark transition-colors duration-150 self-start"
      >
        Send inquiry
      </button>
    </form>
  );
}
