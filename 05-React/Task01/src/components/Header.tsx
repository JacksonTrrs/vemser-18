import { navItems } from "@/data/navigation";
import Container from "./Container";
import Logo from "./Logo";
import NavLink from "./NavLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <Logo compact />
        <nav className="flex gap-1 sm:gap-2">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </Container>
    </header>
  );
}
