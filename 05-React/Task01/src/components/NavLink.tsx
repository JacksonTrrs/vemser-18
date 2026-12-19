"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className="aria-[current=page]:bg-brand aria-[current=page]:text-white rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition" aria-current={isActive ? "page" : undefined}>
      {children}
    </Link>
  );
}
