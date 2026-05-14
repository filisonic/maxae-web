/** Shared “glass down” surfaces (frosty on soft wash — same vocabulary as hero overlays). */

const DETAIL_PANELS = [
  { kicker: 'Marco', title: 'Categoría legible', body: 'Cómo te leen frente a cómo debe verte el mercado.' },
  { kicker: 'Proceso', title: '7 días con salidas', body: 'Cada etapa deja un entregable defendible ante stakeholders.' },
  { kicker: 'Confianza', title: 'Filtro mutuo', body: 'Llamada corta: encaje, expectativas y límites sin presión.' },
] as const

const STRIP = [
  'Posicionamiento',
  'Narrativa',
  'Distribución',
  'Criterio B2B',
  'Entregables visibles',
  'Mapa de 7 días',
] as const

const glassCard =
  'rounded-2xl border border-white/25 bg-black/55 px-6 py-5 shadow-[0_28px_80px_-44px_rgb(0_0_0_/_.55)] backdrop-blur-2xl ring-1 ring-white/15 supports-[backdrop-filter]:bg-black/42'

export function GlassDetails() {
  return (
    <section
      id="glass-details"
      className="glass-details-section relative scroll-mt-8 overflow-hidden border-b border-maxae-line/70 bg-maxae-bg py-16 md:py-24"
      aria-label="Posicionamiento y detalles"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(900px_420px_at_50%_0%,rgb(232_240_252_/_.9),transparent_65%),radial-gradient(700px_380px_at_90%_40%,rgb(240_233_251_/_.55),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-6">
        <div className="st-reveal mx-auto max-w-3xl text-center">
          <h1 className="font-display text-[clamp(1.85rem,4.2vw,3.35rem)] font-bold leading-[1.05] tracking-[-0.045em] text-maxae-text">
            De experto pasado por alto a la referencia que recomiendan.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[1.05rem] leading-relaxed tracking-[-0.012em] text-maxae-muted md:text-lg md:leading-relaxed">
            Posicionamiento claro, sistema creativo y distribución con intención — sin metáforas que sustituyan al
            proceso.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-maxae-accent px-7 text-sm font-bold text-white shadow-[0_12px_36px_-16px_rgb(255_0_110_/_.45)] transition-opacity hover:opacity-92 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-accent-dim"
              href="#contacto"
            >
              Ver si encaja — llamada breve
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-maxae-text/14 bg-white/55 px-6 text-sm font-semibold text-maxae-text shadow-[0_20px_50px_-40px_rgb(15_23_42_/_.18)] backdrop-blur-xl transition-colors hover:bg-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-text"
              href="#metodo"
            >
              Ver método
            </a>
          </div>
        </div>

        <div className="glass-details-intro-panels mt-16 grid gap-4 sm:grid-cols-3">
          {DETAIL_PANELS.map((d) => (
            <article key={d.title} className={`glass-details-card ${glassCard} text-left text-white`}>
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">{d.kicker}</p>
              <p className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-white md:text-xl">{d.title}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-white/78 md:text-sm">{d.body}</p>
            </article>
          ))}
        </div>

        <blockquote
          className={`glass-details-quote st-reveal mx-auto mt-10 max-w-3xl ${glassCard} text-center text-[1rem] font-medium leading-snug text-white/92 md:text-[1.08rem] md:leading-snug [&_cite]:mt-4 [&_cite]:block [&_cite]:font-heading [&_cite]:text-[11px] [&_cite]:font-semibold [&_cite]:uppercase [&_cite]:tracking-[0.2em] [&_cite]:text-white/55 [&_cite]:not-italic`}
        >
          &ldquo;No es adornar más post: es hacer legible <span className="text-white">cómo sirves</span> y quién debe
          recomendarte.&rdquo;
          <cite>Vaexh · voz estratégica</cite>
        </blockquote>

        <div
          className={`glass-details-strip mt-10 overflow-hidden rounded-2xl border border-white/22 bg-black/48 py-4 shadow-[0_24px_70px_-40px_rgb(0_0_0_/_.45)] backdrop-blur-2xl ring-1 ring-white/12 supports-[backdrop-filter]:bg-black/38`}
        >
          <div className="glass-details-strip-inner flex w-max gap-12 whitespace-nowrap px-6 font-heading text-[11px] font-semibold uppercase tracking-[0.24em] text-white/72">
            {[...STRIP, ...STRIP].map((label, i) => (
              <span key={`${label}-${i}`} className="inline-flex items-center gap-4">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-maxae-accent" aria-hidden />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
