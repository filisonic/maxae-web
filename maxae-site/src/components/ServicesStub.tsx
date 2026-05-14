const glassLi =
  'rounded-2xl border border-white/20 bg-black/46 px-5 py-4 text-left text-[0.9375rem] font-medium leading-snug tracking-[-0.01em] text-white shadow-[0_22px_60px_-42px_rgb(0_0_0_/_.48)] backdrop-blur-2xl ring-1 ring-white/12 supports-[backdrop-filter]:bg-black/36 md:text-base'

export function ServicesStub() {
  return (
    <section className="st-scrub-panel relative overflow-hidden bg-maxae-tint-lilac py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-90" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(720px_380px_at_80%_-8%,rgb(255_255_255_/_.55),transparent_58%),radial-gradient(660px_360px_at_0%_55%,rgb(232_184_239_/_.2),transparent_58%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-6">
        <div className="st-reveal mx-auto max-w-2xl text-center md:text-left">
          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.375rem)] font-bold leading-[1.12] tracking-[-0.04em] text-maxae-text">
            Servicios y proceso (stub)
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-relaxed tracking-[-0.01em] text-maxae-muted md:mx-0 md:text-lg md:leading-relaxed">
            Aquí irá el mapa de 7 días con entregables por día, límites de alcance, prerequisitos y siguiente paso. Esta
            base está lista para que sustituyas el copy por la versión firmada con legal y pricing.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5">
          {[
            'Diagnóstico de posicionamiento y narrativa base',
            'Pilares de contenido y guía de voz (esqueleto)',
            'Dirección visual y criterios de consistencia',
            'Ritmo editorial operativo (plantillas + timeboxing)',
            'Revisión de prueba social y claims acotados',
          ].map((item) => (
            <li key={item} className={`st-card flex gap-3 ${glassLi}`}>
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-maxae-accent shadow-[0_0_16px_rgb(255_0_110_/_.5)]" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
