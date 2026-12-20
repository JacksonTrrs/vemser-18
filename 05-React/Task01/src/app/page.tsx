import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import TopicCard from "@/components/TopicCard";

const topics = [
  {
    href: "/typescript",
    emoji: "🔁",
    title: "Transpilação TS → JS",
    description: "Como o código TypeScript vira JavaScript: tsc, remoção de tipos, target e ferramentas como esbuild e SWC.",
  },
  {
    href: "/react-vite",
    emoji: "⚡",
    title: "React puro com Vite",
    description: "Estrutura de um projeto React + Vite, o papel do React DOM e do React Router (versão, uso e mantenedor).",
  },
  {
    href: "/nextjs",
    emoji: "▲",
    title: "Framework Next.js",
    description: "App Router vs Pages Router e a diferença entre Server Components e Client Components.",
  },
];

const features = [
  {
    icon: "🧩",
    title: "Layout raiz",
    text: (
      <>
        Componentes <code>Header</code> e <code>Footer</code> compartilhados por todas as páginas.
      </>
    ),
  },
  {
    icon: "🔗",
    title: "Navegação",
    text: (
      <>
        Troca de página sem recarregar, com o componente <code>&lt;Link&gt;</code>.
      </>
    ),
  },
  {
    icon: "📦",
    title: "Props",
    text: (
      <>
        Componentes reutilizáveis como <code>PageHero</code>, <code>TopicCard</code> e <code>InfoCard</code>.
      </>
    ),
  },
  {
    icon: "🗺️",
    title: "4 rotas",
    text: (
      <>
        <code>/</code>, <code>/typescript</code>, <code>/react-vite</code> e <code>/nextjs</code>.
      </>
    ),
  },
  {
    icon: "📁",
    title: "App Router",
    text: (
      <>
        Rotas definidas pelas pastas dentro de <code>app/</code>.
      </>
    ),
  },
  {
    icon: "🎨",
    title: "Tailwind CSS",
    text: <>Estilização com classes utilitárias e tema próprio.</>,
  },
];

export default function Home() {
  return (
    <>
      <PageHero badge="Pesquisa · Módulo React" title="Do TypeScript ao Next.js" subtitle="Um mini site feito com Next.js (App Router) e Tailwind CSS para resumir os principais conceitos do ecossistema React." />

      <Section title="Tópicos da pesquisa">
        <div className="grid gap-6 md:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard key={topic.href} {...topic} />
          ))}
        </div>
      </Section>

      <Section title="Como este site foi construído">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat) => (
            <li key={feat.title} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand/40 hover:shadow-md">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand/10 text-xl">
                {feat.icon}
              </span>
              <div>
                <h3 className="font-semibold">{feat.title}</h3>
                <p className="text-sm text-slate-600">{feat.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
