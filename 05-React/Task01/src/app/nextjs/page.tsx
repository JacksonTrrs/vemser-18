import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import InfoCard from "@/components/InfoCard";
import CardGrid from "@/components/CardGrid";
import CodeBlock from "@/components/CodeBlock";
import Counter from "@/components/Counter";

export const metadata: Metadata = { title: "Next.js" };

const appRouterTree = `
app/
├── layout.tsx          # layout raiz (Header + Footer)
├── page.tsx            # rota "/"
├── loading.tsx         # UI de carregamento (opcional)
├── not-found.tsx       # página 404 (opcional)
├── typescript/
│   └── page.tsx        # rota "/typescript"
├── blog/
│   ├── layout.tsx      # layout só do blog
│   └── [slug]/
│       └── page.tsx    # rota dinâmica "/blog/:slug"
└── api/
    └── route.ts        # Route Handler (API)
`;

const pagesRouterTree = `
pages/
├── _app.tsx            # componente que envolve todas as páginas
├── _document.tsx       # estrutura <html> e <body>
├── index.tsx           # rota "/"
├── sobre.tsx           # rota "/sobre"
├── blog/
│   └── [slug].tsx      # rota dinâmica "/blog/:slug"
└── api/
    └── hello.ts        # API Route
`;

const serverCode = `
// app/usuarios/page.tsx — Server Component (padrão)
export default async function Usuarios() {
  const res = await fetch("https://api.exemplo.com/usuarios");
  const usuarios = await res.json();

  return (
    <ul>
      {usuarios.map((u) => <li key={u.id}>{u.nome}</li>)}
    </ul>
  );
}
`;

const clientCode = `
"use client"; // marca a fronteira cliente

import { useState } from "react";

export default function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      {label}: {count}
    </button>
  );
}
`;

export default function NextjsPage() {
  return (
    <>
      <PageHero badge="Tópico 3" title="Estrutura do framework Next.js" subtitle="O Next.js (da Vercel) é um framework sobre o React que já traz roteamento por arquivos, renderização no servidor, otimização de imagens e fontes, e build com SWC/Turbopack." />

      <Section title="App Router">
        <p>
          Introduzido no Next.js 13 e hoje o <strong>padrão recomendado</strong>. As rotas ficam na pasta <code>app/</code>: cada pasta é um segmento da URL e o arquivo <code>page.tsx</code> torna a rota pública. Arquivos especiais (<code>layout</code>, <code>loading</code>, <code>error</code>, <code>not-found</code>) organizam a interface.
        </p>
        <CodeBlock filename="estrutura com App Router" code={appRouterTree} />
        <ul>
          <li>
            Componentes são <strong>Server Components por padrão</strong>.
          </li>
          <li>Layouts aninhados que mantêm o estado entre navegações.</li>
          <li>
            Busca de dados com <code>async/await</code> direto no componente.
          </li>
          <li>
            Streaming com <code>loading.tsx</code> e <code>&lt;Suspense&gt;</code>.
          </li>
          <li>Este próprio site usa o App Router! 🎉</li>
        </ul>
      </Section>

      <Section title="Pages Router">
        <p>
          O modelo <strong>original</strong> do Next.js, ainda suportado. As rotas ficam na pasta <code>pages/</code> e cada arquivo vira uma rota. Todos os componentes são do tipo cliente (hidratados no navegador) e a busca de dados usa funções especiais.
        </p>
        <CodeBlock filename="estrutura com Pages Router" code={pagesRouterTree} />
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm [&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th>Característica</th>
                <th>App Router</th>
                <th>Pages Router</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 [&_tr]:hover:bg-slate-50">
              <tr>
                <td>Pasta</td>
                <td>
                  <code>app/</code>
                </td>
                <td>
                  <code>pages/</code>
                </td>
              </tr>
              <tr>
                <td>Arquivo de rota</td>
                <td>
                  <code>pasta/page.tsx</code>
                </td>
                <td>
                  <code>arquivo.tsx</code>
                </td>
              </tr>
              <tr>
                <td>Componente padrão</td>
                <td>Server Component</td>
                <td>Client Component</td>
              </tr>
              <tr>
                <td>Busca de dados</td>
                <td>
                  <code>async/await</code> + <code>fetch</code>
                </td>
                <td>
                  <code>getServerSideProps</code>, <code>getStaticProps</code>
                </td>
              </tr>
              <tr>
                <td>Layouts</td>
                <td>
                  <code>layout.tsx</code> aninhados
                </td>
                <td>
                  <code>_app.tsx</code> (global)
                </td>
              </tr>
              <tr>
                <td>APIs</td>
                <td>
                  <code>route.ts</code> (Route Handlers)
                </td>
                <td>
                  <code>pages/api/*</code>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Server Components × Client Components">
        <CardGrid cols={2}>
          <InfoCard title="🖥️ Server Component" tone="indigo">
            <p>
              Renderizado <strong>no servidor</strong>. É o padrão no App Router.
            </p>
            <ul>
              <li>
                Pode ser <code>async</code> e acessar banco/APIs direto
              </li>
              <li>Mantém segredos (chaves de API) fora do navegador</li>
              <li>Não envia JavaScript do componente ao cliente</li>
              <li>
                ❌ Sem <code>useState</code>, <code>useEffect</code> ou <code>onClick</code>
              </li>
            </ul>
          </InfoCard>
          <InfoCard title="🧑‍💻 Client Component" tone="emerald">
            <p>
              Marcado com <code>&quot;use client&quot;</code> no topo do arquivo. É pré-renderizado em HTML e depois <strong>hidratado</strong> no navegador.
            </p>
            <ul>
              <li>
                Usa estado e efeitos (<code>useState</code>, <code>useEffect</code>)
              </li>
              <li>
                Responde a eventos (<code>onClick</code>, <code>onChange</code>)
              </li>
              <li>
                Acessa APIs do navegador (<code>window</code>, <code>localStorage</code>)
              </li>
            </ul>
          </InfoCard>
        </CardGrid>
        <CardGrid cols={1}>
          <CodeBlock filename="Server Component" code={serverCode} />
          <CodeBlock filename="components/Counter.tsx" code={clientCode} />
        </CardGrid>
        <p>
          <strong>Dica:</strong> mantenha a maior parte da página como Server Component e use <code>&quot;use client&quot;</code> só nas partes interativas. Esta página é um Server Component, mas o contador abaixo é um Client Component que recebe a prop <code>label</code>:
        </p>
        <Counter label="Contador interativo (Client Component)" />
        <p>
          O menu do topo também é um Client Component (<code>NavLink</code>), pois usa o hook <code>usePathname</code> para destacar a rota ativa.
        </p>
      </Section>
    </>
  );
}
