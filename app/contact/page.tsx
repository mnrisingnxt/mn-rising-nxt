import type { Metadata } from "next";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "MN Rising NXT — Contact",
  description: "Get in touch with MN Rising NXT.",
};

const paths = [
  {
    label: "General",
    subject: "General inquiry",
    description: "Questions about MN Rising NXT",
  },
  {
    label: "Press",
    subject: "Press inquiry",
    description: "Media, coverage, interviews",
  },
  {
    label: "Sponsors",
    subject: "Sponsorship inquiry",
    description: "Sponsoring an event or partnership",
  },
  {
    label: "Schools",
    subject: "School partnership inquiry",
    description: "Bringing NXT to your school",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-cream min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <Pill>Contact</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl tracking-tighter text-ink leading-none mb-6">
              Get in touch.
            </h1>
            <p className="text-stone-600 text-lg mb-16 leading-relaxed">
              Every message gets a personal response. Use the path that fits your question
              so it routes correctly.
            </p>
          </FadeIn>

          {/* Contact paths */}
          <FadeIn delay={60}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
              {paths.map((p) => (
                <a
                  key={p.label}
                  href={`mailto:mnrisingnxt@gmail.com?subject=${encodeURIComponent(p.subject)}`}
                  className="group block bg-cream border border-stone-100 rounded-2xl p-6 shadow-sm hover:border-orange transition-colors duration-150"
                >
                  <p className="font-display font-extrabold text-lg tracking-tight text-ink mb-1 group-hover:text-orange transition-colors duration-150">
                    {p.label} →
                  </p>
                  <p className="text-stone-600 text-sm">{p.description}</p>
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Direct links */}
          <FadeIn delay={100}>
            <div className="border-t border-stone-100 pt-10">
              <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-6">
                Direct
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:mnrisingnxt@gmail.com"
                  className="flex items-center gap-3 text-ink hover:text-orange transition-colors duration-150 group"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-stone-600 w-20">
                    Email
                  </span>
                  <span className="text-base group-hover:underline underline-offset-2">
                    mnrisingnxt@gmail.com
                  </span>
                </a>
                <a
                  href="https://instagram.com/mnrisingnxt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink hover:text-orange transition-colors duration-150 group"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-stone-600 w-20">
                    Instagram
                  </span>
                  <span className="text-base group-hover:underline underline-offset-2">
                    @mnrisingnxt
                  </span>
                </a>
                <a
                  href="https://linkedin.com/company/mn-rising-nxt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink hover:text-orange transition-colors duration-150 group"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-stone-600 w-20">
                    LinkedIn
                  </span>
                  <span className="text-base group-hover:underline underline-offset-2">
                    MN Rising NXT
                  </span>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
