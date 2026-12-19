import Link from "next/link";

type TopicCardProps = {
  href: string;
  emoji: string;
  title: string;
  description: string;
};

export default function TopicCard({ href, emoji, title, description }: TopicCardProps) {
  return (
    <Link href={href} className="group flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:border-brand/40">
      <span className="text-4xl">{emoji}</span>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="flex-1 text-sm text-slate-600">{description}</p>
      <span className="text-brand font-medium transition group-hover:translate-x-1">Ler mais →</span>
    </Link>
  );
}
