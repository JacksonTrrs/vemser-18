import Link from "next/link";
import { navItems } from "@/data/navigation";
import Container from "./Container";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="flex flex-col gap-6 py-8 sm:flex-row sm:justify-between">
        <div className="space-y-1">
          <Logo />
          <p className="text-sm text-slate-500">Pesquisa sobre o ecossistema React.</p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="text-slate-600 transition hover:text-brand" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-slate-200">
        <Container className="py-4 text-xs text-slate-400">
          <p>Mini site de estudo · VemSer 18 · Módulo React</p>
        </Container>
      </div>
    </footer>
  );
}
