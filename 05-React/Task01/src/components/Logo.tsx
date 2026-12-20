import Link from "next/link";

type LogoProps = {
  // Esconde o nome em telas pequenas (usado no Header)
  compact?: boolean;
};

export default function Logo({ compact = false }: LogoProps) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 font-bold whitespace-nowrap">
      <span aria-hidden="true">⚛️</span>
      <span className={compact ? "hidden sm:inline" : undefined}>Mini Site React</span>
    </Link>
  );
}
