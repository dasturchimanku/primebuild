import Link from "next/link";

export default function Logo({ white = false }: { white?: boolean }) {
  return (
    <Link href="/" aria-label="PrimeBuild Projects" className="flex flex-col leading-none select-none">
      <span
        className="font-heading text-xl"
        style={{
          color: white ? "#FFFFFF" : "var(--foreground)",
          fontWeight: 600,
          letterSpacing: "0.05em",
        }}
      >
        PRIMEBUILD
      </span>
      <span
        className="text-[9px] tracking-[0.25em] uppercase font-sans"
        style={{ color: "var(--gold)" }}
      >
        Projects
      </span>
    </Link>
  );
}
