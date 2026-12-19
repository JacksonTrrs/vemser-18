import Link from "next/link";

type TopicCardProps = {
  href: string;
  emoji: string;
  title: string;
  description: string;
};

export default function TopicCard({ href, emoji, title, description }: TopicCardProps) {
  return (
    <Link href={href}>
      <span>{emoji}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <span>Ler mais →</span>
    </Link>
  );
}
