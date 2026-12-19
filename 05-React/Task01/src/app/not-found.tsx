import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <p>404</p>
      <h1>Página não encontrada</h1>
      <Link href="/">Voltar ao início</Link>
    </div>
  );
}
