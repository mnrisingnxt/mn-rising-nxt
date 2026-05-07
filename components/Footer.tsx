import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero echo */}
        <p className="font-display font-extrabold text-4xl md:text-6xl tracking-tighter text-cream mb-16 max-w-2xl leading-none">
          Start before they tell you to.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-stone-800 pt-10">
          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-4">
              Pages
            </p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
              {[
                { href: "/about", label: "About" },
                { href: "/why", label: "Why it matters" },
                { href: "/events", label: "Events" },
                { href: "/signup", label: "Sign up" },
                { href: "/students", label: "For students" },
                { href: "/parents", label: "For parents" },
                { href: "/schools", label: "For schools" },
                { href: "/sponsors", label: "For sponsors" },
                { href: "/professionals", label: "For professionals" },
                { href: "/contact", label: "Contact" },
                { href: "/privacy", label: "Privacy" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-cream/70 hover:text-orange transition-colors duration-150"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Connect */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-4">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.instagram.com/mnrisingnxt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-cream/70 hover:text-orange transition-colors duration-150"
              >
                @mnrisingnxt on Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/mn-rising-nxt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-cream/70 hover:text-orange transition-colors duration-150"
              >
                LinkedIn
              </a>
              <a
                href="mailto:mnrisingnxt@gmail.com"
                className="text-sm text-cream/70 hover:text-orange transition-colors duration-150"
              >
                mnrisingnxt@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Footer footer */}
        <div className="mt-10 pt-6 border-t border-stone-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="font-mono text-xs text-stone-600">
            Powered by{" "}
            <a
              href="https://mnrisingprofessionals.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream transition-colors duration-150"
            >
              MN Rising Professionals
            </a>
          </p>
          <p className="font-mono text-xs text-stone-600">
            © {year} MN Rising NXT
          </p>
        </div>
      </div>
    </footer>
  );
}
