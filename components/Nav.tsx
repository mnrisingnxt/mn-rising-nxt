"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const audienceLinks = [
  { href: "/students", label: "Students" },
  { href: "/parents", label: "Parents" },
  { href: "/schools", label: "Schools" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/professionals", label: "Professionals" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [whoOpen, setWhoOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setWhoOpen(false);
  }, [pathname]);

  const isDark =
    pathname === "/" ||
    pathname === "/why" ||
    pathname.startsWith("/events");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 ${
        scrolled
          ? "py-3 shadow-md backdrop-blur-sm " +
            (isDark ? "bg-ink/95" : "bg-cream/95")
          : "py-5 " + (isDark ? "bg-transparent" : "bg-transparent")
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={`font-display font-extrabold text-lg tracking-tight transition-colors duration-150 ${
            isDark ? "text-cream hover:text-orange" : "text-ink hover:text-orange"
          }`}
        >
          MN RISING{" "}
          <span className="text-orange">NXT</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink href="/why" dark={isDark}>
            Why
          </NavLink>

          {/* Who it's for dropdown */}
          <div className="relative">
            <button
              onMouseEnter={() => setWhoOpen(true)}
              onMouseLeave={() => setWhoOpen(false)}
              onClick={() => setWhoOpen((o) => !o)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors duration-150 ${
                isDark
                  ? "text-cream/80 hover:text-orange"
                  : "text-ink/70 hover:text-orange"
              }`}
              aria-expanded={whoOpen}
              aria-haspopup="true"
            >
              Who it&apos;s for
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-150 ${whoOpen ? "rotate-180" : ""}`}
                viewBox="0 0 12 12"
                fill="none"
              >
                <path
                  d="M2 4l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            {whoOpen && (
              <div
                onMouseEnter={() => setWhoOpen(true)}
                onMouseLeave={() => setWhoOpen(false)}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-44 bg-cream border border-stone-100 rounded-2xl shadow-lg overflow-hidden py-1"
              >
                {audienceLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="block px-4 py-2.5 text-sm text-ink hover:text-orange hover:bg-stone-100 transition-colors duration-150"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink href="/events" dark={isDark}>
            Events
          </NavLink>

          <Link
            href="/signup"
            className="ml-2 px-6 py-2.5 rounded-pill bg-orange text-cream font-display font-extrabold text-sm tracking-tight hover:bg-orange-dark transition-colors duration-150"
          >
            Sign up
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-2 transition-colors ${
            isDark ? "text-cream" : "text-ink"
          }`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className="sr-only">Menu</span>
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-stone-100 px-6 py-6 flex flex-col gap-4">
          <MobileLink href="/why">Why</MobileLink>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">
              Who it&apos;s for
            </p>
            {audienceLinks.map((l) => (
              <MobileLink key={l.href} href={l.href} sub>
                {l.label}
              </MobileLink>
            ))}
          </div>
          <MobileLink href="/events">Events</MobileLink>
          <Link
            href="/signup"
            className="mt-2 px-6 py-3 rounded-pill bg-orange text-cream font-display font-extrabold text-sm tracking-tight text-center hover:bg-orange-dark transition-colors duration-150"
          >
            Sign up
          </Link>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  dark,
  children,
}: {
  href: string;
  dark: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors duration-150 ${
        dark ? "text-cream/80 hover:text-orange" : "text-ink/70 hover:text-orange"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  sub,
  children,
}: {
  href: string;
  sub?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`block text-ink hover:text-orange transition-colors duration-150 ${
        sub ? "pl-3 py-1.5 text-sm" : "text-base font-medium py-1"
      }`}
    >
      {children}
    </Link>
  );
}
