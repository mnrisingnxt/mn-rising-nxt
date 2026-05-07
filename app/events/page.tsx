import type { Metadata } from "next";
import Pill from "@/components/Pill";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "MN Rising NXT — Events",
  description: "Upcoming and past MN Rising NXT mixers and events.",
  openGraph: {
    title: "MN Rising NXT — Events",
    description: "Upcoming NXT mixers. Get in the room.",
    images: [{ url: "/og/events.png", width: 1200, height: 630 }],
  },
};

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink min-h-[50vh] flex flex-col justify-end pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <FadeIn>
            <Pill dark>Events</Pill>
            <h1 className="mt-6 font-display font-extrabold text-5xl sm:text-6xl tracking-tighter text-cream leading-none mb-6">
              Get in the room.
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl leading-relaxed">
              NXT mixers are free for students and happen alongside MN Rising Professionals events.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Upcoming */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill>Upcoming</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-ink mb-12">
              Next mixer.
            </h2>
          </FadeIn>
          <FadeIn delay={60}>
            <div className="border border-dashed border-stone-100 rounded-2xl p-16 text-center">
              <p className="font-display font-extrabold text-xl text-ink mb-4">
                Date to be announced.
              </p>
              <p className="text-stone-600 mb-8">
                Sign up and you&apos;ll be the first to hear when the next mixer is confirmed.
              </p>
              <Button href="/signup" variant="primary">
                Sign up to hear first
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Past events */}
      <section className="bg-ink py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <Pill dark>Past events</Pill>
            <h2 className="mt-6 font-display font-extrabold text-3xl tracking-tight text-cream mb-12">
              Where we&apos;ve been.
            </h2>
          </FadeIn>
          <FadeIn delay={60}>
            <div className="border border-dashed border-stone-800 rounded-2xl p-16 text-center">
              <p className="text-stone-600">
                Past event recaps will appear here after the first mixer.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
