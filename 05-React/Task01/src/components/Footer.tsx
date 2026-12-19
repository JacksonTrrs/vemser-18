import Link from "next/link";
import { navItems } from "./links";

export default function Footer() {
  return (
    <footer>
      <div>
        <p>Mini site de estudo - VemSer 18 • Módulo React</p>
        <ul>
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
