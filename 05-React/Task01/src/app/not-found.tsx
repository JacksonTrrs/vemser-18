import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-content-center gap-4 text-center">
      <p className="text-8xl font-black text-brand/20">404</p>
      <h1 className="text-2xl font-bold">Página não encontrada</h1>
      <Link href="/" className="btn-primary justify-self-center px-4 py-2">
        Voltar ao início
      </Link>
    </div>
  );
}
