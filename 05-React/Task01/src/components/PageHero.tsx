type PageHeroProps = {
  badge: string;
  title: string;
  subtitle: string;
};

export default function PageHero({ badge, title, subtitle }: PageHeroProps) {
  return (
    <section className="py-8 text-center sm:py-12">
      <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{badge}</span>
      <h1 className="mt-4 bg-linear-to-r from-brand to-violet-600 bg-clip-text text-3xl leading-tight font-extrabold tracking-tight text-balance text-transparent sm:text-5xl">{title}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">{subtitle}</p>
    </section>
  );
}
