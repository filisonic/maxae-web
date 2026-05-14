const STEPS = [
  {
    title: 'Reencuadrar la categoría',
    body: 'Cómo te describen hoy frente a cómo debe leerte tu mercado — en lenguaje claro, sin misticismo.',
  },
  {
    title: 'Corregir el mito',
    body: 'Sustituir creencias flojas (“publicar más = pipeline”) por un modelo con entregables visibles.',
  },
  {
    title: 'Palanca diagnóstica',
    body: 'El punto de apalancamiento no obvio hasta que se explica — respetando al comprador escéptico.',
  },
] as const

export function MethodTeaser() {
  return (
    <section
      id="metodo"
      className="st-scrub-panel border-b border-maxae-line bg-maxae-tint-blue/55 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="st-reveal max-w-2xl">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-maxae-text md:text-3xl">
            Método en tres movimientos
          </h2>
          <p className="mt-4 text-maxae-muted md:text-lg">
            Transparencia sobre intriga: cada etapa tiene salidas concretas que puedes enseñar en una propuesta seria.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="st-card border border-maxae-line bg-maxae-surface p-6 shadow-sm md:p-8"
            >
              <span className="font-mono text-xs font-semibold text-maxae-accent">0{i + 1}</span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-maxae-text">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-maxae-muted md:text-base">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="st-reveal mt-12 max-w-3xl border-l-2 border-maxae-accent-dim pl-5 text-sm italic text-maxae-muted">
          <span className="font-semibold not-italic text-maxae-text">Nota de marca:</span> Vaexh sigue siendo
          mnemotécnico visual — no el titular del compromiso. La responsabilidad es humana y nombrable.
        </p>
      </div>
    </section>
  )
}
