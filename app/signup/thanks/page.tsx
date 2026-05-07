import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "MN Rising NXT — You're on the list.",
  description: "Welcome to MN Rising NXT.",
};

export default function ThanksPage() {
  return (
    <section className="bg-orange min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20">
      <div className="max-w-2xl mx-auto">
        <p className="font-mono text-xs tracking-widest uppercase text-ink/60 mb-6">
          MN Rising NXT
        </p>
        <h1 className="font-display font-extrabold text-6xl sm:text-8xl tracking-tighter text-ink leading-none mb-8">
          You&apos;re on the list.
        </h1>
        <p className="text-ink/80 text-xl leading-relaxed mb-12 max-w-lg mx-auto">
          Check your email for a confirmation. We&apos;ll be in touch as soon as the next mixer date is locked.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button href="/why" variant="primary">
            Read the case →
          </Button>
          <Button
            href="https://instagram.com/mnrisingnxt"
            variant="outline"
          >
            Follow @mnrisingnxt
          </Button>
        </div>

        <div className="border-t border-ink/20 pt-10">
          <p className="text-ink/60 text-sm mb-4">
            Know someone who needs to see this?
          </p>
          <p className="font-mono text-sm text-ink font-medium">
            mnrisingnxt.com/students
          </p>
        </div>
      </div>
    </section>
  );
}
