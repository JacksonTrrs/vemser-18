// Classes completas: o Tailwind precisa encontrá-las escritas no código.
const columns = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

type CardGridProps = {
  children: React.ReactNode;
  cols?: keyof typeof columns;
};

export default function CardGrid({ children, cols = 2 }: CardGridProps) {
  return <div className={`grid gap-4 ${columns[cols]}`}>{children}</div>;
}
