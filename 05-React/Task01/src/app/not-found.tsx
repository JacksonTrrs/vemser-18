import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-content-center gap-4 text-center">
      <p className="text-8xl font-black text-brand/20">404</p>
      <h1>Página não encontrada</h1>
      <Link href="/" className="rounded-lg bg-brand px-4 py-2 text-white">
        Voltar ao início
      </Link>
    </div>
  );
}
