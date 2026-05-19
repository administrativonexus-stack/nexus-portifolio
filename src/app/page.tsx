import Link from "next/link";

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "5537997796420";
const WA_MSG_GERAL     = process.env.NEXT_PUBLIC_WA_MSG_GERAL     ?? "Olá! Quero saber mais sobre os serviços da Nexus.";
const WA_MSG_CONTRATAR = process.env.NEXT_PUBLIC_WA_MSG_CONTRATAR ?? "Quero contratar um serviço da Nexus!";

const waGeral     = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG_GERAL)}`;
const waContratar = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG_CONTRATAR)}`;

const PRICING = {
  gmn:  { valor: "R$ 350" },
  site: { original: "R$ 1.000", atual: "R$ 500", desconto: "50% OFF" },
};

export default function HomePage() {
  return (
    <main>

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center pt-36 pb-24 px-[5vw] overflow-hidden">
        {/* Glows */}
        <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(200,245,66,0.12) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[50px] left-[-50px] w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(66,245,197,0.08) 0%, transparent 70%)" }} />

        <div className="relative max-w-4xl animate-[fadeIn_0.8s_ease_forwards]" style={{ opacity: 0, transform: "translateY(30px)" }}>
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-accent border border-accent/30 px-4 py-1.5 rounded-full mb-8"
            style={{ animationDelay: "0.1s" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Presença digital profissional
          </div>

          <h1
            className="font-cormorant font-semibold text-branco leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
          >
            Seu negócio<br />
            <em className="not-italic text-accent">bem posicionado.</em>
          </h1>

          <p className="font-figtree font-medium text-branco mb-3"
            style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)" }}>
            Mais visibilidade. Mais contatos. Mais clientes.
          </p>

          <p className="font-figtree font-light text-muted max-w-lg leading-relaxed mb-12"
            style={{ fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}>
            A Nexus coloca sua empresa no topo do Google Maps e entrega um site profissional
            que converte visitantes em clientes — por um preço que cabe no seu bolso.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#servicos"
              className="font-figtree font-medium text-preto bg-accent px-8 py-4 rounded-full hover:-translate-y-0.5 hover:opacity-90 transition-all duration-200"
            >
              Ver serviços
            </a>
            <a
              href={waGeral}
              target="_blank"
              rel="noopener noreferrer"
              className="font-figtree font-normal text-branco border border-white/20 px-8 py-4 rounded-full hover:border-accent hover:bg-accent/5 transition-all duration-200"
            >
              Falar via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ───────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-b border-white/[0.06] px-[5vw] py-16">
        {[
          { num: "5×",   label: "mais visibilidade no Google" },
          { num: "48h",  label: "para seu perfil no ar" },
          { num: PRICING.site.atual, label: "site profissional completo" },
          { num: "100%", label: "satisfação garantida" },
        ].map(({ num, label }, i) => (
          <div key={i} className="px-4 py-4 border-r border-white/[0.06] last:border-r-0">
            <p className="font-bebas text-accent leading-none mb-1"
              style={{ fontSize: "3.5rem", letterSpacing: "0.04em" }}>
              {num}
            </p>
            <p className="text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>

      {/* ── SERVIÇOS ──────────────────────────────────────────────── */}
      <section id="servicos" className="px-[5vw] py-28">
        <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-3">O que oferecemos</p>
        <h2 className="font-cormorant font-semibold text-branco leading-tight tracking-tight mb-3 max-w-lg"
          style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)" }}>
          Escolha seu<br /><em className="not-italic text-accent">plano ideal</em>
        </h2>
        <p className="text-muted text-base max-w-md leading-relaxed mb-12">
          Dois serviços pensados para colocar sua empresa na vitrine digital que os seus clientes usam todos os dias.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {/* Card 1 — GMN */}
          <div className="bg-cinza border border-white/[0.07] rounded-3xl p-10 hover:border-accent/40 hover:-translate-y-1 transition-all duration-300">
            <div className="w-13 h-13 rounded-[14px] bg-accent/15 flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c8f542" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <h3 className="font-cormorant text-[1.7rem] font-semibold mb-3 tracking-tight">Google Meu Negócio</h3>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Apareça quando alguém na sua cidade buscar pelo seu serviço. Configuramos e otimizamos seu perfil completo no Google Maps.
            </p>
            <div className="mb-6">
              <p className="font-bebas text-branco leading-none" style={{ fontSize: "4rem", letterSpacing: "0.04em" }}>
                {PRICING.gmn.valor} <span className="font-figtree text-xl text-muted" style={{ letterSpacing: 0 }}>/ único</span>
              </p>
            </div>
            <ul className="space-y-3 mb-8 text-sm text-muted">
              {["Criação e verificação do perfil", "Fotos e descrição otimizadas", "Configuração de horários e serviços", "Primeiras avaliações orientadas", "Entrega em até 48 horas"].map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <span className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center text-accent text-xs shrink-0">✓</span>
                  {item}
                </li>
              ))}
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-accent/25 flex items-center justify-center text-accent text-xs shrink-0">★</span>
                <strong className="text-accent">Estratégia secreta pra sua empresa aparecer no topo</strong>
              </li>
            </ul>
          </div>

          {/* Card 2 — Site (destaque) */}
          <div className="relative bg-cinza border border-accent/30 rounded-3xl p-10 hover:-translate-y-1 transition-all duration-300"
            style={{ background: "linear-gradient(135deg, rgba(200,245,66,0.05) 0%, #1a1a1a 60%)" }}>
            <span className="absolute top-6 right-6 text-[0.7rem] font-bold tracking-[0.1em] uppercase text-preto bg-accent px-3 py-1 rounded-full">
              🔥 Mais procurado
            </span>
            <div className="w-13 h-13 rounded-[14px] bg-accent2/15 flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#42f5c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
              </svg>
            </div>
            <h3 className="font-cormorant text-[1.7rem] font-semibold mb-3 tracking-tight">Site Próprio</h3>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Um site profissional, rápido e feito pra converter. Sua vitrine digital funcionando 24h por dia, 7 dias por semana.
            </p>
            <div className="mb-6">
              <p className="font-bebas text-[1.3rem] text-red-400 line-through mb-1" style={{ letterSpacing: "0.04em" }}>
                De {PRICING.site.original}
              </p>
              <p className="font-bebas text-branco leading-none" style={{ fontSize: "4rem", letterSpacing: "0.04em" }}>
                {PRICING.site.atual} <span className="font-figtree text-xl text-muted" style={{ letterSpacing: 0 }}>/ único</span>
              </p>
              <span className="inline-block text-xs font-semibold text-accent2 bg-accent2/15 px-3 py-1 rounded-full mt-2">
                {PRICING.site.desconto} — oferta limitada
              </span>
            </div>
            <ul className="space-y-3 text-sm text-muted">
              {["Design exclusivo e responsivo", "Domínio .com.br incluído", "Otimizado para Google (SEO)", "Botão de WhatsApp integrado", "Formulário de contato", "Entrega em até 7 dias úteis"].map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <span className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center text-accent text-xs shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href={waContratar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-bebas text-2xl tracking-widest text-preto bg-accent px-20 py-4 rounded-full hover:-translate-y-1 hover:opacity-90 transition-all duration-200"
            style={{ boxShadow: "0 0 30px rgba(200,245,66,0.25)" }}
          >
            QUERO ESSE SERVIÇO
          </a>
        </div>
      </section>

      {/* ── POR QUÊ NEXUS ─────────────────────────────────────────── */}
      <section className="px-[5vw] py-24 bg-cinza border-t border-b border-white/5">
        <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-3">Por que a Nexus</p>
        <h2 className="font-cormorant font-semibold text-branco leading-tight tracking-tight mb-12"
          style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)" }}>
          Resultados reais,<br /><em className="not-italic text-accent">sem complicação</em>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: "01", title: "Entrega rápida", desc: "Sem espera de meses. Seu negócio online em dias, não semanas." },
            { num: "02", title: "Preço justo",    desc: "Qualidade profissional por um valor acessível para pequenas empresas." },
            { num: "03", title: "Suporte humano", desc: "Atendimento direto, sem robôs. Você fala com quem fez o seu projeto." },
            { num: "04", title: "Foco em resultado", desc: "Cada detalhe é pensado para atrair clientes e gerar contato." },
          ].map(({ num, title, desc }) => (
            <div key={num} className="bg-cinza border border-white/[0.07] rounded-[18px] p-8 hover:border-accent/20 transition-colors">
              <p className="text-[0.7rem] font-semibold tracking-[0.25em] text-accent mb-4">{num}</p>
              <p className="font-cormorant text-[1.35rem] font-semibold mb-2">{title}</p>
              <p className="text-sm text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA FINAL ─────────────────────────────────────────────── */}
      <section className="text-center px-[5vw] py-32"
        style={{ background: "linear-gradient(180deg, transparent, rgba(200,245,66,0.03) 50%, transparent)" }}>
        <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-4">Pronto para começar?</p>
        <h2 className="font-cormorant font-semibold text-branco leading-tight tracking-tight mb-4 mx-auto"
          style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)", maxWidth: 700 }}>
          Não deixe seu<br /><em className="not-italic text-accent">concorrente sair na frente</em>
        </h2>
        <p className="text-muted text-base max-w-md mx-auto mb-10 leading-relaxed">
          Cada dia sem presença digital é dinheiro deixado na mesa. Fale agora com a gente e comece hoje.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href={waContratar}
            target="_blank"
            rel="noopener noreferrer"
            className="font-figtree font-medium text-preto bg-accent px-10 py-4 rounded-full hover:-translate-y-0.5 hover:opacity-90 transition-all duration-200"
          >
            💬 Falar no WhatsApp
          </a>
          <a href="#servicos"
            className="font-figtree text-branco border border-white/20 px-10 py-4 rounded-full hover:border-accent hover:bg-accent/5 transition-all duration-200">
            Ver planos
          </a>
        </div>
      </section>

    </main>
  );
}
