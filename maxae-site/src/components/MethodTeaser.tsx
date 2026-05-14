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

const glassStep =
  'rounded-2xl border border-white/22 bg-black/50 px-7 py-8 shadow-[0_28px_80px_-44px_rgb(0_0_0_/_.5)] backdrop-blur-2xl ring-1 ring-white/14 supports-[backdrop-filter]:bg-black/40 md:px-9'

export function MethodTeaser() {
  return (
    <section
      id="metodo"
      className="st-scrub-panel relative overflow-hidden border-b border-maxae-line/60 bg-maxae-tint-blue py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-95"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(760px_360px_at_12%_-10%,rgb(255_255_255_/_.6),transparent_60%),radial-gradient(820px_400px_at_92%_20%,rgb(184_198_239_/_.25),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-6">
        <div className="st-reveal mx-auto max-w-2xl text-center md:text-left">
          <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.375rem)] font-bold leading-[1.12] tracking-[-0.04em] text-maxae-text">
            Método en tres movimientos
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-relaxed tracking-[-0.01em] text-maxae-muted md:mx-0 md:text-lg md:leading-relaxed">
            Transparencia sobre intriga: cada etapa tiene salidas concretas que puedes enseñar en una propuesta seria.
          </p>
        </div>

        <ol className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`st-card glass-method-card ${glassStep} text-left text-white`}>
              <span className="inline-block font-mono text-[11px] font-bold tabular-nums text-maxae-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.03em] text-white">{s.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/78 md:text-base">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="st-reveal mx-auto mt-12 max-w-3xl rounded-2xl border border-black/10 bg-white/65 px-5 py-4 text-center text-sm leading-relaxed text-maxae-muted shadow-[0_20px_50px_-40px_rgb(15_23_42_/_.15)] backdrop-blur-xl md:text-left">
          <span className="font-semibold text-maxae-text">Nota de marca:</span> Vaexh sigue siendo mnemotécnico
          visual — no el titular del compromiso. La responsabilidad es humana y nombrable.
        </p>
      </div>
    </section>
  )
}
