const tones = {
  indigo: "border-indigo-200 bg-indigo-50",
  emerald: "border-emerald-200 bg-emerald-50",
  amber: "border-amber-200 bg-amber-50",
  sky: "border-sky-200 bg-sky-50",
};

type InfoCardProps = {
  title: string;
  children: React.ReactNode;
  // O tipo vem das chaves de `tones`: uma cor nova só precisa ser adicionada lá.
  tone?: keyof typeof tones;
};

export default function InfoCard({ title, children, tone = "indigo" }: InfoCardProps) {
  return (
    <div className={`rounded-xl border p-5 ${tones[tone]}`}>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
