export default function Pill({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-block font-mono text-xs tracking-widest uppercase px-3 py-1 rounded-pill ${
        dark
          ? "bg-orange text-cream"
          : "bg-orange text-cream"
      }`}
    >
      {children}
    </span>
  );
}
