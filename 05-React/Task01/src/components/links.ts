export type NavItem = {
  href: string;
  label: string;
};

export const navItems: NavItem[] = [
  { href: "/", label: "Início" },
  { href: "/typescript", label: "TS → JS" },
  { href: "/react-vite", label: "React + Vite" },
  { href: "/nextjs", label: "Next.js" },
];
