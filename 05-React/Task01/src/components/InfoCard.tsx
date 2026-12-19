type InfoCardProps = {
  title: string;
  children: React.ReactNode;
  tone?: "indigo" | "emerald" | "amber" | "sky";
};

const tones = {
  indigo: "",
  emerald: "",
  amber: "",
  sky: "",
};

export default function InfoCard({ title, children, tone = "indigo" }: InfoCardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
