export function SiteFooter() {
  return (
    <footer
      id="contacto"
      className="border-t border-maxae-line bg-maxae-tint-coral/25 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="st-reveal flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl text-left">
            <h2 className="font-heading text-2xl font-semibold text-maxae-text md:text-3xl">Hablemos con claridad</h2>
            <p className="mt-4 text-maxae-muted md:text-lg">
              Una llamada corta para ver encaje, expectativas y entregables. Sin presión de cierre en caliente —
              filtro mutuo.
            </p>
            <a
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-none bg-maxae-accent px-6 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-accent"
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
