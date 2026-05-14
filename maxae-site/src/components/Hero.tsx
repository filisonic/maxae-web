import { forwardRef, useEffect, useRef, useState, type MutableRefObject } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const VIDEO_SRC = '/video/oldcitynew.mp4'

const STRIP_ITEMS = [
  'Posicionamiento claro',
  'Entregables visibles',
  'Criterio B2B',
  'Sin metáforas sustitutivas',
  'Mapa de 7 días',
  'Filtro mutuo en la llamada',
] as const

export const Hero = forwardRef<HTMLElement>(function Hero(_, ref) {
  const wrap = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [soundOn, setSoundOn] = useState(false)
  const reduced = usePrefersReducedMotion()

  const setRefs = (node: HTMLElement | null) => {
    wrap.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) (ref as MutableRefObject<HTMLElement | null>).current = node
  }

  useGSAP(
    () => {
      gsap.from('.hero-anim', {
        opacity: 0,
        y: reduced ? 12 : 20,
        duration: reduced ? 0.48 : 0.75,
        stagger: reduced ? 0.05 : 0.1,
        ease: reduced ? 'power1.out' : 'power3.out',
      })
    },
    { scope: wrap, dependencies: [reduced], revertOnUpdate: true },
  )

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = !soundOn
    if (soundOn) void v.play().catch(() => setSoundOn(false))
  }, [soundOn])

  return (
    <header
      ref={setRefs}
      className="relative overflow-hidden border-b border-maxae-line bg-maxae-surface/80 shadow-[inset_0_1px_0_0_rgb(255_255_255_/_.65)] backdrop-blur-[2px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_70%_20%,rgb(240_233_251_/_.35),transparent_60%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:flex-row md:items-center md:py-24 lg:gap-16">
        <div className="relative z-10 max-w-xl flex-1 text-left">
          <p className="hero-anim font-heading text-xs font-semibold uppercase tracking-[0.2em] text-maxae-muted">
            MaXaé · posicionamiento y marca
          </p>
          <h1 className="hero-anim mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-maxae-text md:text-4xl lg:text-[2.65rem]">
            De experto pasado por alto a la referencia que recomiendan.
          </h1>
          <p className="hero-anim mt-5 text-base leading-relaxed text-maxae-muted md:text-lg">
            Posicionamiento claro, sistema creativo y distribución con intención — sin metáforas que sustituyan al
            proceso.
          </p>
          <div className="hero-anim mt-8 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-none bg-maxae-accent px-6 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-accent"
              href="#contacto"
            >
              Ver si encaja — llamada breve
            </a>
            <a
              className="inline-flex min-h-11 items-center justify-center border border-maxae-line bg-maxae-surface px-5 text-sm font-medium text-maxae-text shadow-sm transition-colors hover:border-maxae-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-text"
              href="#metodo"
            >
              Ver mapa de 7 días
            </a>
          </div>
        </div>

        <div className="relative flex-1">
          <div className="hero-anim relative aspect-video w-full overflow-hidden rounded-lg border border-maxae-line bg-maxae-elevated shadow-[0_18px_48px_-24px_rgb(20_18_16_/_.35),0_0_0_1px_rgb(255_255_255_/_.8)_inset] ring-1 ring-white/60 will-change-transform">
            {reduced ? (
              <img
                src="/hero-poster.svg"
                alt="Fotograma del metraje hero: capas y oficio (movimiento reducido)"
                className="h-full w-full object-cover"
                width={1920}
                height={1080}
              />
            ) : (
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                src={VIDEO_SRC}
                poster="/hero-poster.svg"
                playsInline
                autoPlay
                loop
                muted={!soundOn}
                controls={false}
                preload="metadata"
                aria-label="Metraje en bucle: metáfora de capas, intención y oficio"
              />
            )}
            {!reduced && (
              <div className="absolute bottom-3 right-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const v = videoRef.current
                    if (!v) return
                    if (v.paused) void v.play()
                    else v.pause()
                  }}
                  className="rounded-none border border-maxae-line bg-white/90 px-3 py-1.5 text-xs font-medium text-maxae-text shadow-sm backdrop-blur-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-text"
                >
                  Pausa / play
                </button>
                <button
                  type="button"
                  onClick={() => setSoundOn((s) => !s)}
                  className="rounded-none border border-maxae-line bg-white/90 px-3 py-1.5 text-xs font-medium text-maxae-text shadow-sm backdrop-blur-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-text"
                  aria-pressed={soundOn}
                >
                  {soundOn ? 'Silenciar' : 'Activar sonido'}
                </button>
              </div>
            )}
          </div>
          <p className="hero-anim mt-3 max-w-md text-left text-xs leading-snug text-maxae-muted">
            Metraje como señal de oficio: capas, intención, construcción — no decoración.
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 md:pb-20">
        <div className="hero-chapter-panel grid gap-3 sm:grid-cols-3">
          <div className="border border-maxae-line bg-maxae-tint-blue/90 px-4 py-3 shadow-sm backdrop-blur-sm">
            <p className="font-heading text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-maxae-muted">
              Marco
            </p>
            <p className="mt-1 font-heading text-lg font-semibold text-maxae-text">Categoría legible</p>
            <p className="mt-1 text-sm leading-snug text-maxae-muted">Cómo te leen hoy vs. cómo debe verte el mercado.</p>
          </div>
          <div className="border border-maxae-line bg-maxae-tint-lilac/90 px-4 py-3 shadow-sm backdrop-blur-sm">
            <p className="font-heading text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-maxae-muted">
              Proceso
            </p>
            <p className="mt-1 font-heading text-lg font-semibold text-maxae-text">7 días con salidas</p>
            <p className="mt-1 text-sm leading-snug text-maxae-muted">Cada etapa enseña un entregable en propuesta seria.</p>
          </div>
          <div className="border border-maxae-line bg-maxae-tint-coral/90 px-4 py-3 shadow-sm backdrop-blur-sm sm:col-span-1">
            <p className="font-heading text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-maxae-muted">
              Confianza
            </p>
            <p className="mt-1 font-heading text-lg font-semibold text-maxae-text">Filtro mutuo</p>
            <p className="mt-1 text-sm leading-snug text-maxae-muted">Llamada corta: encaje, expectativas, límites claros.</p>
          </div>
        </div>

        <div
          className="hero-chapter-panel mt-6 overflow-hidden border border-maxae-line bg-maxae-surface/90 py-3 shadow-sm backdrop-blur-sm"
          aria-hidden
        >
          <div className="hero-strip-inner flex w-max gap-10 whitespace-nowrap px-4 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-maxae-muted will-change-transform">
            {[...STRIP_ITEMS, ...STRIP_ITEMS].map((label, i) => (
              <span key={`${label}-${i}`} className="inline-flex items-center gap-3">
                <span className="h-1 w-1 shrink-0 rounded-full bg-maxae-accent" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
})
