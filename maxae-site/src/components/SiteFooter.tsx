export function SiteFooter() {
  return (
    <footer
      id="contacto"
      className="border-t border-maxae-line bg-maxae-tint-coral py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="st-reveal flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl text-left">
            <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold tracking-[-0.04em] text-maxae-text">
              Hablemos con claridad
            </h2>
            <p className="mt-5 text-[1.03rem] leading-relaxed tracking-[-0.01em] text-maxae-muted md:text-lg md:leading-relaxed">
              Una llamada corta para ver encaje, expectativas y entregables. Sin presión de cierre en caliente —
              filtro mutuo.
            </p>
            <a
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-md bg-maxae-accent px-6 text-sm font-semibold text-white shadow-[0_8px_24px_-12px_rgb(255_0_110_/_.45)] transition-opacity hover:opacity-92 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-accent-dim"
              href="mailto:hola@maxae.es?subject=Solicitud%20de%20llamada%20MaXa%C3%A9"
            >
              Escribir para agendar
            </a>
          </div>
          <div className="text-left text-sm text-maxae-muted">
            <p className="font-heading font-semibold text-maxae-text">MaXaé</p>
            <p className="mt-1">Branding y posicionamiento con criterio B2B.</p>
          </div>
        </div>

        <div className="st-reveal mt-16 flex flex-col gap-4 border-t border-maxae-line pt-8 text-xs text-maxae-muted md:flex-row md:items-center md:justify-between">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <a className="underline-offset-4 hover:text-maxae-text hover:underline" href="#">
              Privacidad (placeholder)
            </a>
            <a className="underline-offset-4 hover:text-maxae-text hover:underline" href="#">
              Cookies (placeholder)
            </a>
            <a className="underline-offset-4 hover:text-maxae-text hover:underline" href="#">
              Términos del servicio (placeholder)
            </a>
          </nav>
          <p>© {new Date().getFullYear()} MaXaé. Metraje hero local: ver README.</p>
        </div>
      </div>
    </footer>
  )
}
