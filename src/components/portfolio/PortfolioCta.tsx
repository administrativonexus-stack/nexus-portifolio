const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "5537997796420";
const WA_MSG    = process.env.NEXT_PUBLIC_WA_MSG_CONTRATAR ?? "Quero contratar um serviço da Nexus!";
const waHref    = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`;

export default function PortfolioCta() {
  return (
    <section className="relative text-center py-32 px-[5vw]">
      {/* Glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(200,245,66,0.04) 50%, transparent)",
        }}
      />

      <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-4">
        Pronto para começar?
      </p>
      <h2 className="font-cormorant font-semibold text-branco mb-4 mx-auto text-center max-w-2xl leading-[1.1] tracking-tight"
        style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)" }}
      >
        Posicione seu negócio em um<br />
        <em className="not-italic text-accent">nível superior</em>
      </h2>
      <p className="text-muted text-base max-w-md mx-auto mb-10 leading-relaxed">
        Cada projeto que entregamos é pensado para gerar resultado real. Fale com a gente e comece hoje.
      </p>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block font-bebas text-2xl tracking-widest text-preto bg-accent px-16 py-4 rounded-full transition-all duration-200 hover:-translate-y-1 hover:opacity-90"
        style={{ boxShadow: "0 0 35px rgba(200,245,66,0.3)" }}
      >
        QUERO MINHA PRESENÇA DIGITAL
      </a>
    </section>
  );
}
