import Link from "next/link";
import NavLink from "./NavLink";
import { navItems } from "./links";

export default function Header() {
  return (
    <header>
      <div>
        <Link href="/">⚛️ Mini Site React</Link>
        <nav>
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
