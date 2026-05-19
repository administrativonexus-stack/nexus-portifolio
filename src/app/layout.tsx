import type { Metadata } from "next";
import { Syne, Bebas_Neue, Cormorant_Garamond, Figtree } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-syne",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "Nexus — Presença Digital que Gera Resultados",
  description:
    "A Nexus coloca sua empresa no topo do Google Maps e entrega um site profissional que converte visitantes em clientes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${syne.variable} ${bebas.variable} ${cormorant.variable} ${figtree.variable} font-figtree antialiased`}
      >
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
