type InfoCardProps = {
  title: string;
  children: React.ReactNode;
  tone?: "indigo" | "emerald" | "amber" | "sky";
};

const tones = {
  indigo: "border-indigo-200 bg-indigo-50",
  emerald: "border-emerald-200 bg-emerald-50",
  amber: "border-amber-200 bg-amber-50",
  sky: "border-sky-200 bg-sky-50",
};

export default function InfoCard({ title, children, tone = "indigo" }: InfoCardProps) {
  return (
    <div className={`rounded-xl border p-5 ${tones[tone]}`}>
      <h3 className="font-semibold mb-2">{title}</h3>
      <div>{children}</div>
    </div>
  );
}
