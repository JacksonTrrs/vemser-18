import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Mini Site React",
    template: "%s | Mini Site React",
  },
  description: "Pesquisa sobre transpilação TypeScript, React com Vite e a estrutura do Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased">
        <Header />
        <main className="flex-1 max-w-5xl w-full px-4 py-10 space-y-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
