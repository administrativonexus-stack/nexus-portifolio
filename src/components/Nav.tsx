"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "5537997796420";
const WA_MSG = process.env.NEXT_PUBLIC_WA_MSG_GERAL ?? "Olá! Quero saber mais sobre os serviços da Nexus.";
const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`;

export default function Nav() {
  const pathname = usePathname();
  const isPortfolio = pathname?.startsWith("/portfolio");

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-[5vw] py-5 border-b border-white/[0.06] backdrop-blur-[12px] bg-preto/70">
      <Link
        href="/"
        className="font-syne font-extrabold text-2xl tracking-tight text-branco"
      >
        NE<span className="text-accent">X</span>US
      </Link>

      <div className="hidden md:flex items-center gap-6">
        <Link
          href="/portfolio"
          className={`text-sm font-medium transition-colors ${
            isPortfolio ? "text-accent" : "text-muted hover:text-branco"
          }`}
        >
          Portfólio
        </Link>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-preto bg-accent px-6 py-2.5 rounded-full transition-opacity hover:opacity-85"
        >
          Falar agora →
        </a>
      </div>

      {/* Mobile CTA */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden text-sm font-medium text-preto bg-accent px-5 py-2 rounded-full"
      >
        Falar →
      </a>
    </nav>
  );
}
