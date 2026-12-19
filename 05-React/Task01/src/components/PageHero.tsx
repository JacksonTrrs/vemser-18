type PageHeroProps = {
  badge: string;
  title: string;
  subtitle: string;
};

export default function PageHero({ badge, title, subtitle }: PageHeroProps) {
  return (
    <section className="py-12 text-center">
      <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{badge}</span>
      <h1 className="bg-linear-to-r from-brand to-violet-600 bg-clip-text text-transparent text-5xl font-extrabold tracking-tight leading-tight">{title}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">{subtitle}</p>
    </section>
  );
}
