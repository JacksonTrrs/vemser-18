type PageHeroProps = {
  badge: string;
  title: string;
  subtitle: string;
};

export default function PageHero({ badge, title, subtitle }: PageHeroProps) {
  return (
    <section>
      <span>{badge}</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </section>
  );
}
