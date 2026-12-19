import Link from "next/link";
import { navItems } from "./links";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-6 flex flex-col gap-4 sm:flex-row sm:justify-between text-sm text-slate-500">
        <p className="">Mini site de estudo - VemSer 18 • Módulo React</p>
        <ul className="flex justify-between px-4 py-3">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
