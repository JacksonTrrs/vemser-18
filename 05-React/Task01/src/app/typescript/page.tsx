import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import InfoCard from "@/components/InfoCard";
import CardGrid from "@/components/CardGrid";
import CodeBlock from "@/components/CodeBlock";

export const metadata: Metadata = { title: "Transpilação TS → JS" };

const tsCode = `
interface Usuario {
  nome: string;
  idade: number;
}

const saudar = (u: Usuario): string => \`Olá, \${u.nome}!\`;

enum Papel { Admin, Aluno }

console.log(saudar({ nome: "Ana", idade: 22 }), Papel.Aluno);
`;

const jsCode = `
const saudar = (u) => \`Olá, \${u.nome}!\`;

var Papel;
(function (Papel) {
  Papel[Papel["Admin"] = 0] = "Admin";
  Papel[Papel["Aluno"] = 1] = "Aluno";
})(Papel || (Papel = {}));

console.log(saudar({ nome: "Ana", idade: 22 }), Papel.Aluno);
`;

const tsconfig = `
{
  "compilerOptions": {
    "target": "ES2017",      // versão do JS gerado
    "module": "esnext",      // formato dos imports/exports
    "strict": true,          // checagem de tipos rigorosa
    "jsx": "react-jsx",      // como transformar JSX
    "noEmit": true,          // tsc só checa; o bundler gera o JS
    "outDir": "dist",        // pasta de saída (quando emite)
    "sourceMap": true        // mapeia o JS de volta ao TS
  }
}
`;

export default function TypescriptPage() {
  return (
    <>
      <PageHero badge="Tópico 1" title="Transpilação do TypeScript para JavaScript" subtitle="Navegadores e o Node.js executam JavaScript. Por isso, todo código TypeScript precisa ser transformado (transpilado) antes de rodar." />

      <Section title="O que é transpilar?">
        <p>
          <strong>Transpilar</strong> é converter código de uma linguagem para outra de nível de abstração parecido. No caso do TypeScript, o processo faz duas coisas principais:
        </p>
        <ol>
          <li>
            <strong>Remove os tipos</strong> (<em>type erasure</em>): interfaces, <code>type</code>, anotações e genéricos somem do resultado — eles só existem em tempo de desenvolvimento.
          </li>
          <li>
            <strong>Converte a sintaxe</strong> para a versão de JavaScript escolhida no <code>target</code> (ex.: <code>enum</code> vira um objeto, e recursos modernos podem ser reescritos para versões antigas).
          </li>
        </ol>
      </Section>

      <Section title="Antes e depois">
        <CardGrid cols={1}>
          <CodeBlock filename="usuario.ts (entrada)" code={tsCode} />
          <CodeBlock filename="usuario.js (saída do tsc)" code={jsCode} />
        </CardGrid>
        <p>
          Repare: a <code>interface Usuario</code> e as anotações <code>: string</code> desapareceram. Já o <code>enum</code> gerou código real, pois existe em tempo de execução.
        </p>
      </Section>

      <Section title="Checagem de tipos × geração de código">
        <p>São duas etapas diferentes, e as ferramentas modernas costumam separá-las:</p>
        <CardGrid cols={2}>
          <InfoCard title="tsc (TypeScript Compiler)" tone="indigo">
            <p>
              O compilador oficial da Microsoft. <strong>Checa os tipos</strong> e também pode emitir o <code>.js</code>. Comando: <code>npx tsc</code>. A versão 7 do TypeScript trouxe um compilador reescrito em Go, bem mais rápido.
            </p>
          </InfoCard>
          <InfoCard title="esbuild, SWC e Babel" tone="emerald">
            <p>
              Apenas <strong>removem os tipos</strong> e convertem a sintaxe, sem checar erros — por isso são muito rápidos. O Vite usa o esbuild/Oxc e o Next.js usa o SWC (escrito em Rust).
            </p>
          </InfoCard>
        </CardGrid>
        <p>
          Em projetos Vite e Next.js o <code>tsconfig.json</code> costuma ter <code>&quot;noEmit&quot;: true</code>: o <code>tsc</code> (ou o editor) só valida os tipos, e o bundler gera o JavaScript final.
        </p>
      </Section>

      <Section title="tsconfig.json — opções importantes">
        <CodeBlock filename="tsconfig.json" code={tsconfig} />
      </Section>

      <Section title="Fluxo resumido">
        <div className="flex flex-wrap items-center gap-2">
          {["Código .ts / .tsx", "Checagem de tipos", "Remoção de tipos", "Conversão para o target", "JavaScript .js"].map((step, i, arr) => (
            <span key={step} className="flex items-center gap-2">
              <span className="rounded-full bg-brand/10 px-4 py-2 text-sm font-medium text-brand">{step}</span>
              {i < arr.length - 1 && <span className="text-slate-400">→</span>}
            </span>
          ))}
        </div>
      </Section>
    </>
  );
}
