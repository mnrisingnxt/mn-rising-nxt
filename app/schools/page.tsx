import type { Metadata } from "next";
import Pill from "@/components/Pill";
import StatCard from "@/components/StatCard";
import FadeIn from "@/components/FadeIn";
export const metadata: Metadata = {
  title: "MN Rising NXT — For Schools",
  description:
    "For DECA advisors, NHS sponsors, and school counselors. Bring MN Rising NXT to your students.",
  openGraph: {
    title: "MN Rising NXT — For Schools",
    description: "Bringing MN Rising NXT to your school.",
    images: [{ url: "/og/schools.png", width: 1200, height: 630 }],
  },
};

const asks = [
  {
    ask: "Share our signup link",
    detail: "One post on your school newsletter or DECA channel. Five minutes.",
  },
  {
    ask: "Nominate two to five students",
    detail: "Identify your most motivated students and send them directly to mnrisingnxt.com.",
  },
  {
    ask: "Mention it in class or club",
    detail: "A 60-second mention at DECA, NHS, or a business class. That's the reach we need.",
  },
  {
    ask: "Connect us with your department head",
    detail: "Help us establish the school-to-school-counselor pipeline for future cohorts.",
  },
  {
    ask: "Co-host a pre-event info session",
    detail: "Optional. We'll present to your students for 20 minutes before the mixer.",
  },
];

export default function SchoolsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink min-h-[55vh] flex flex-col justify-end pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn>
            <Pill dark>For schools</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl tracking-tighter text-cream leading-none mb-6">
              Bringing MN Rising NXT to your school.
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              For DECA advisors, NHS sponsors, and school counselors who want to give their most
              motivated students a real professional advantage.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Research */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>The case</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-12">
              Why this matters for your students.
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              stat="#1"
              description="Predictor of upward mobility is cross-class friendships — not grades, not test scores."
              source="Chetty, Nature 2022"
            />
            <StatCard
              stat="+$174/mo"
              description="Lifetime monthly earnings boost from career-academy-style high school professional exposure."
              source="CLEAR Career Academies"
            />
            <StatCard
              stat="67%"
              description="Twin Cities youth workforce retention — highest in Minnesota. Students who get connected here, stay here."
              source="MN DEED"
            />
          </div>
        </div>
      </section>

      {/* What we ask */}
      <section className="bg-stone-100 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>What we ask</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl md:text-4xl tracking-tight text-ink mb-4">
              Five specific asks. All low-lift.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mb-12 leading-relaxed">
              We designed this to be easy for advisors and counselors with full plates. None of these take more than an hour total.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {asks.map((item, i) => (
              <FadeIn key={item.ask} delay={i * 60}>
                <div className="bg-cream rounded-2xl border border-stone-100 p-8 shadow-sm">
                  <p className="font-mono text-xs tracking-widest uppercase text-orange mb-3">
                    Ask {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-display font-extrabold text-lg tracking-tight text-ink mb-2">
                    {item.ask}
                  </p>
                  <p className="text-stone-600 text-sm leading-relaxed">{item.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Partner schools */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Schools</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-ink mb-4">
              Schools we&apos;re partnering with.
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              This list grows with every partnership. If your school isn&apos;t here yet, let&apos;s fix that.
            </p>
          </FadeIn>
          <div className="mt-12 border border-dashed border-stone-100 rounded-2xl p-12 text-center">
            <p className="text-stone-600">
              Partnership list launching with the first mixer. Inquire below to be on it.
            </p>
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section className="bg-ink py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <Pill dark>Get in touch</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-cream mb-4">
              Want to bring this to your school?
            </h2>
            <p className="text-stone-600 mb-10">
              Fill this in and we&apos;ll follow up within 48 hours.
            </p>
            <SchoolInquiryForm />
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function SchoolInquiryForm() {
  return (
    <form
      action="mailto:mnrisingnxt@gmail.com"
      method="GET"
      encType="text/plain"
      className="flex flex-col gap-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Your name" name="name" required />
        <Field label="School" name="school" required />
      </div>
      <Field label="Your role" name="role" placeholder="e.g. DECA advisor, counselor" required />
      <Field label="Email" name="email" type="email" required />
      <Textarea label="Message" name="body" placeholder="Tell us about your school and students." />
      <button
        type="submit"
        className="mt-2 rounded-pill bg-orange text-cream font-display font-extrabold text-sm tracking-tight px-8 py-4 hover:bg-orange-dark transition-colors duration-150 self-start"
      >
        Send inquiry
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-mono text-xs tracking-widest uppercase text-stone-600">
        {label}
        {required && <span className="text-orange ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="bg-stone-800 border border-stone-800 text-cream placeholder-stone-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange transition-colors duration-150"
      />
    </div>
  );
}

function Textarea({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-mono text-xs tracking-widest uppercase text-stone-600">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        rows={4}
        className="bg-stone-800 border border-stone-800 text-cream placeholder-stone-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-orange transition-colors duration-150 resize-none"
      />
    </div>
  );
}
