type SectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function Section({ title, children }: SectionProps) {
  return (
    <section>
      <h2 className="font-bold text-2xl mb-6 border-l-4 border-brand pl-3">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
