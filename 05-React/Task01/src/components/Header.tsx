import Link from "next/link";
import NavLink from "./NavLink";
import { navItems } from "./links";

export default function Header() {
  return (
    <header className="z-10 border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex gap-2 font-bold">
          ⚛️ Mini Site React
        </Link>
        <nav className="flex gap-2 font-bold">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
