export function ServicesStub() {
  return (
    <section className="st-scrub-panel bg-maxae-tint-lilac/35 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="st-reveal max-w-2xl">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-maxae-text md:text-3xl">
            Servicios y proceso (stub)
          </h2>
          <p className="mt-4 text-maxae-muted md:text-lg">
            Aquí irá el mapa de 7 días con entregables por día, límites de alcance, prerequisitos y siguiente paso. Esta
            base está lista para que sustituyas el copy por la versión firmada con legal y pricing.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            'Diagnóstico de posicionamiento y narrativa base',
            'Pilares de contenido y guía de voz (esqueleto)',
            'Dirección visual y criterios de consistencia',
            'Ritmo editorial operativo (plantillas + timeboxing)',
            'Revisión de prueba social y claims acotados',
          ].map((item) => (
            <li
              key={item}
              className="st-card flex gap-3 border border-maxae-line bg-maxae-surface px-4 py-3 text-left text-sm text-maxae-text shadow-sm md:text-base"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-maxae-accent" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
