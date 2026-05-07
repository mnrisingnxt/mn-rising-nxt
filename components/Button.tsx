"use client";

import Link from "next/link";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  dark?: boolean;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  dark = false,
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-pill font-display font-extrabold text-sm tracking-tight px-8 py-4 transition-all duration-150 focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2";

  const styles =
    variant === "primary"
      ? dark
        ? "bg-orange text-cream hover:bg-orange-dark"
        : "bg-ink text-cream hover:bg-stone-800"
      : dark
      ? "border-2 border-cream text-cream hover:border-orange hover:text-orange"
      : "border-2 border-ink text-ink hover:border-orange hover:text-orange";

  const combined = `${base} ${styles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combined}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combined}>
      {children}
    </button>
  );
}
