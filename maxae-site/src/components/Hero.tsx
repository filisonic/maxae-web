import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const VIDEO_SRC = '/video/oldcitynew.mp4'

export function Hero() {
  const wrap = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [soundOn, setSoundOn] = useState(false)
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.hero-anim', {
        opacity: 0,
        y: 20,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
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
      ref={wrap}
      className="relative overflow-hidden border-b border-maxae-line bg-maxae-bg"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:flex-row md:items-center md:py-24 lg:gap-16">
        <div className="relative z-10 max-w-xl flex-1 text-left">
          <p className="hero-anim font-heading text-xs font-semibold uppercase tracking-[0.2em] text-maxae-muted">
            MaXaé · posicionamiento y marca
          </p>
          <h1 className="hero-anim mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight text-maxae-text md:text-4xl lg:text-[2.65rem]">
            De experto pasado por alto a la referencia que recomiendan.
          </h1>
          <p className="hero-anim mt-5 text-base leading-relaxed text-maxae-muted md:text-lg">
            Posicionamiento claro, sistema creativo y distribución con intención — sin metáforas que sustituyan al
            proceso.
          </p>
          <div className="hero-anim mt-8 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex min-h-11 items-center justify-center rounded-none bg-maxae-accent px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-accent"
              href="#contacto"
            >
              Ver si encaja — llamada breve
            </a>
            <a
              className="inline-flex min-h-11 items-center justify-center border border-maxae-line px-5 text-sm font-medium text-maxae-text transition-colors hover:border-maxae-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maxae-text"
              href="#metodo"
            >
              Ver mapa de 7 días
            </a>
          </div>
        </div>

        <div className="relative flex-1">
          <div className="relative aspect-video w-full overflow-hidden border border-maxae-line bg-maxae-surface shadow-[0_0_0_1px_rgba(255,255,255,0.03)] will-change-transform">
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
                  className="rounded-none border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Pausa / play
                </button>
                <button
                  type="button"
                  onClick={() => setSoundOn((s) => !s)}
                  className="rounded-none border border-white/20 bg-black/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-pressed={soundOn}
                >
                  {soundOn ? 'Silenciar' : 'Activar sonido'}
                </button>
              </div>
            )}
          </div>
          <p className="mt-3 max-w-md text-left text-xs leading-snug text-maxae-muted">
            Metraje como señal de oficio: capas, intención, construcción — no decoración.
          </p>
        </div>
      </div>
    </header>
  )
}
