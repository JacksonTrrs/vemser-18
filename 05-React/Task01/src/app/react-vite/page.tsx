import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import InfoCard from "@/components/InfoCard";
import CardGrid from "@/components/CardGrid";
import CodeBlock from "@/components/CodeBlock";

export const metadata: Metadata = { title: "React + Vite" };

const estrutura = `
meu-app/
├── index.html          # ponto de entrada (carrega /src/main.tsx)
├── package.json
├── vite.config.ts      # configuração do Vite + plugin React
├── tsconfig.json
├── public/             # arquivos estáticos servidos como estão
└── src/
    ├── main.tsx        # cria a raiz com o React DOM
    ├── App.tsx         # componente principal
    ├── assets/
    └── components/
`;

const mainTsx = `
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`;

const routerCode = `
import { createBrowserRouter, RouterProvider, Link, Outlet } from "react-router";

function Layout() {
  return (
    <>
      <nav>
        <Link to="/">Início</Link> | <Link to="/sobre">Sobre</Link>
      </nav>
      <Outlet /> {/* aqui entra a rota filha */}
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "sobre", element: <Sobre /> },
      { path: "usuarios/:id", element: <Usuario /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
`;

export default function ReactVitePage() {
  return (
    <>
      <PageHero badge="Tópico 2" title="Estrutura do React puro com Vite" subtitle="O React é apenas uma biblioteca de UI. Com o Vite como ferramenta de build, montamos uma SPA (Single Page Application) escolhendo cada peça: renderização, rotas, estado…" />

      <Section title="Criando o projeto">
        <CodeBlock filename="terminal" code="npm create vite@latest meu-app -- --template react-ts" />
        <p>
          O <strong>Vite</strong> oferece um servidor de desenvolvimento muito rápido (usa ES Modules nativos do navegador) e gera o build de produção otimizado. Diferente do Next.js, tudo roda no <strong>cliente</strong>: o servidor entrega um HTML quase vazio e o JavaScript monta a página.
        </p>
        <CodeBlock filename="estrutura de pastas" code={estrutura} />
      </Section>

      <Section title="React DOM">
        <p>
          O pacote <code>react</code> descreve componentes, hooks e o Virtual DOM. Quem conecta isso ao <strong>DOM real do navegador</strong> é o <code>react-dom</code>. Ele compara as mudanças (reconciliação) e atualiza apenas o necessário na página.
        </p>
        <CodeBlock filename="src/main.tsx" code={mainTsx} />
        <CardGrid cols={3}>
          <InfoCard title="react-dom/client" tone="sky">
            <p>
              <code>createRoot</code> e <code>hydrateRoot</code>: renderizam e hidratam a aplicação no navegador.
            </p>
          </InfoCard>
          <InfoCard title="react-dom/server" tone="sky">
            <p>Funções para gerar HTML no servidor (SSR), usadas por frameworks como o Next.js.</p>
          </InfoCard>
          <InfoCard title="react-dom" tone="sky">
            <p>
              Utilitários como <code>createPortal</code> e <code>flushSync</code>. Versão atual: <strong>19.x</strong>, sempre igual à do <code>react</code>.
            </p>
          </InfoCard>
        </CardGrid>
      </Section>

      <Section title="React Router">
        <CardGrid cols={3}>
          <InfoCard title="📦 Versão" tone="amber">
            <p>
              Linha atual: <strong>v8</strong> (8.x no npm em dez/2026). A v7 (2024) unificou o React Router com o framework Remix e passou a usar o pacote único <code>react-router</code> (antes <code>react-router-dom</code>).
            </p>
          </InfoCard>
          <InfoCard title="🏭 Fabricante" tone="amber">
            <p>
              Criado em 2014 por <strong>Michael Jackson</strong> e <strong>Ryan Florence</strong>. Mantido pela equipe <strong>Remix</strong> (Remix Software, adquirida pela <strong>Shopify</strong> em 2022). Código aberto, licença MIT.
            </p>
          </InfoCard>
          <InfoCard title="🧭 Aplicação" tone="amber">
            <p>
              Faz o roteamento no <strong>cliente</strong>: troca o componente exibido conforme a URL sem recarregar a página. Suporta rotas aninhadas, parâmetros, <code>loader</code> e <code>action</code>.
            </p>
          </InfoCard>
        </CardGrid>
        <p>
          Ele pode ser usado em três modos: <strong>declarativo</strong> (<code>&lt;BrowserRouter&gt;</code> + <code>&lt;Routes&gt;</code>), <strong>data</strong> (<code>createBrowserRouter</code>, mostrado abaixo) e <strong>framework</strong> (com plugin do Vite, SSR e rotas por arquivo — o antigo Remix).
        </p>
        <CodeBlock filename="src/main.tsx (com React Router)" code={routerCode} />
      </Section>
    </>
  );
}
