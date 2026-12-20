import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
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
    <html lang="pt-BR" className="scroll-smooth">
      <body className="flex min-h-screen flex-col bg-slate-50 leading-relaxed text-slate-800 antialiased">
        <Header />
        <main className="flex-1">
          <Container className="space-y-16 py-10">{children}</Container>
        </main>
        <Footer />
      </body>
    </html>
  );
}
