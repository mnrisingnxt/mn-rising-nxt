import type { Metadata } from "next";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "MN Rising NXT — Sign up",
  description: "Get in the room. 30 seconds. Free. You're in.",
  openGraph: {
    title: "MN Rising NXT — Sign up",
    description: "30 seconds. Free. You're in.",
    images: [{ url: "/og/signup.png", width: 1200, height: 630 }],
  },
};

export default function SignupPage() {
  return (
    <>
      <section className="bg-ink min-h-screen pt-28 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <Pill dark>Sign up</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl tracking-tighter text-cream leading-none mb-4">
              Get in the room.
            </h1>
            <p className="text-stone-600 text-lg mb-12">
              30 seconds. Free. You&apos;re in.
            </p>
          </FadeIn>

          {/* Tally embed */}
          <FadeIn delay={80}>
            <div
              className="rounded-2xl overflow-hidden bg-stone-800 border border-stone-800"
              style={{ minHeight: 600 }}
            >
              <iframe
                src="https://tally.so/embed/mBLOa4?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                loading="lazy"
                width="100%"
                height="600"
                frameBorder={0}
                marginHeight={0}
                marginWidth={0}
                title="MN Rising NXT signup form"
                className="w-full"
              />
            </div>
            <p className="mt-4 font-mono text-xs text-stone-600 text-center">
              If the form doesn&apos;t load,{" "}
              <a
                href="https://tally.so/r/mBLOa4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange hover:text-orange-dark transition-colors duration-150 underline underline-offset-2"
              >
                open it directly →
              </a>
            </p>
          </FadeIn>

          {/* What happens next */}
          <FadeIn delay={160}>
            <div className="mt-16 border-t border-stone-800 pt-12">
              <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-8">
                What happens next
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { n: "1", label: "Confirmation email", body: "You'll get a confirmation right away. Save it." },
                  { n: "2", label: "Added to the community", body: "We'll add you to the NXT community channels." },
                  { n: "3", label: "See you at the mixer", body: "We'll send details as soon as the next date is locked." },
                ].map((step) => (
                  <div key={step.n} className="flex flex-col">
                    <p className="font-display font-extrabold text-4xl text-orange tracking-tighter mb-3">
                      {step.n}
                    </p>
                    <p className="font-display font-extrabold text-base tracking-tight text-cream mb-2">
                      {step.label}
                    </p>
                    <p className="text-stone-600 text-sm leading-relaxed">{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
