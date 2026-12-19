import PageHero from "@/components/PageHero";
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
export default function Home() {
  return (
    <>
      <PageHero badge="Pesquisa · Módulo React" title="Do TypeScript ao Next.js" subtitle="Um mini site feito com Next.js (App Router) e Tailwind CSS para resumir os principais conceitos do ecossistema React." />

      <div>
        {topics.map((topic) => (
          <TopicCard key={topic.href} {...topic} />
        ))}
      </div>

      <section>
        <h2>Como este site foi construído</h2>
        <ul>
          <li>
            ✅ Componentes <code>Header</code> e <code>Footer</code> no layout raiz
          </li>
          <li>
            ✅ Navegação com o componente <code>&lt;Link&gt;</code>
          </li>
          <li>
            ✅ Passagem de props (<code>PageHero</code>, <code>TopicCard</code>, <code>InfoCard</code>…)
          </li>
          <li>
            ✅ 4 rotas: <code>/</code>, <code>/typescript</code>, <code>/react-vite</code>, <code>/nextjs</code>
          </li>
          <li>
            ✅ App Router (pasta <code>app/</code>)
          </li>
          <li>✅ Estilização com Tailwind CSS</li>
        </ul>
      </section>
    </>
  );
}
