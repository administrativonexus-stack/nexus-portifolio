import Link from "next/link";

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "5537997796420";
const waHref = `https://wa.me/${WA_NUMBER}`;

export default function Footer() {
  return (
    <footer className="flex justify-between items-center flex-wrap gap-4 px-[5vw] py-12 border-t border-white/[0.06]">
      <Link href="/" className="font-syne font-extrabold text-2xl tracking-tight text-branco">
        NE<span className="text-accent">X</span>US
      </Link>
      <p className="text-xs text-muted">© 2025 Nexus. Todos os direitos reservados.</p>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-accent hover:opacity-80 transition-opacity"
      >
        WhatsApp →
      </a>
    </footer>
  );
}
