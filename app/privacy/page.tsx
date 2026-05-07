import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MN Rising NXT — Privacy",
  description: "Privacy policy for MN Rising NXT.",
};

export default function PrivacyPage() {
  return (
    <section className="bg-cream min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-4">
          Privacy
        </p>
        <h1 className="font-display font-extrabold text-4xl tracking-tighter text-ink mb-12">
          Privacy policy.
        </h1>

        <div className="prose prose-base text-stone-600 leading-relaxed space-y-8">
          <section>
            <h2 className="font-display font-extrabold text-xl text-ink mb-3">
              What we collect
            </h2>
            <p>
              When you sign up for MN Rising NXT, we collect the information you provide through
              the signup form: your name, email, phone (optional), school, grade, fields of
              interest, and how you heard about us. We also optionally collect parent contact
              information for students who are under 18.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-ink mb-3">
              How we use it
            </h2>
            <p>
              We use your information to contact you about upcoming events, send the pre-event
              briefing, and notify you when the next mixer is confirmed. We do not sell your data.
              We do not share it with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-ink mb-3">
              Photo and communications consent
            </h2>
            <p>
              If you check the consent box in the signup form, you are giving us permission to use
              photographs taken at NXT events in social media and marketing materials. Photos of
              identifiable minors are treated as private by default until you have provided consent.
              You may withdraw consent at any time by emailing mnrisingnxt@gmail.com.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-ink mb-3">
              Data storage
            </h2>
            <p>
              Signup data is stored in Google Sheets via our Tally.so form integration. Both
              services are covered by their own privacy policies. We retain your data for as long
              as you are an active participant in MN Rising NXT programs.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-ink mb-3">
              Your rights
            </h2>
            <p>
              You may request to view, correct, or delete your data at any time. Email
              mnrisingnxt@gmail.com with your request. We will respond within 30 days.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-ink mb-3">
              Contact
            </h2>
            <p>
              Questions about this policy:{" "}
              <a
                href="mailto:mnrisingnxt@gmail.com?subject=Privacy question"
                className="text-orange hover:text-orange-dark transition-colors duration-150 underline underline-offset-2"
              >
                mnrisingnxt@gmail.com
              </a>
            </p>
          </section>

          <p className="font-mono text-xs text-stone-600 pt-4 border-t border-stone-100">
            Last updated: May 2026
          </p>
        </div>
      </div>
    </section>
  );
}
