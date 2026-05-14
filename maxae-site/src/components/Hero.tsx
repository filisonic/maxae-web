import { forwardRef, useEffect, useRef, useState, type MutableRefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const VIDEO_SRC = '/video/oldcitynew.mp4'
const VAEXH_IMG = '/vaexh-portrait.png'

export const Hero = forwardRef<HTMLElement>(function Hero(_, ref) {
  const wrap = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [posterVisible, setPosterVisible] = useState(true)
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
        y: reduced ? 8 : 14,
        duration: reduced ? 0.38 : 0.58,
        stagger: reduced ? 0.03 : 0.06,
        ease: reduced ? 'power1.out' : 'power3.out',
      })
    },
    { scope: wrap, dependencies: [reduced], revertOnUpdate: true },
  )

  useEffect(() => {
    const v = videoRef.current
    if (!v || reduced) return

    const onMeta = () => ScrollTrigger.refresh()
    v.addEventListener('loadedmetadata', onMeta)
    v.addEventListener('durationchange', onMeta)

    return () => {
      v.removeEventListener('loadedmetadata', onMeta)
      v.removeEventListener('durationchange', onMeta)
    }
  }, [reduced])

  /**
   * `object-cover` crops to fill the viewport (looks “zoomed” when aspect ratios differ).
   * `object-contain` shows the **entire** frame; letterboxing uses the layer behind the media.
   */
  const mediaContainClass = 'absolute inset-0 z-[1] h-full w-full object-contain'

  return (
    <header
      ref={setRefs}
      className="hero-pin-scope relative isolate z-[25] min-h-svh overflow-hidden border-b border-black/10 bg-maxae-bg"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Diorama-matched gutters (pillar/letterbox) — warm stucco + terracotta, not flat black */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_105%_at_50%_42%,rgb(252_247_238)_0%,rgb(239_226_212)_52%,rgb(224_204_184)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(196_154_134)_0%,rgb(245_236_224_/_0.65)_22%,transparent_42%,transparent_58%,rgb(245_236_224_/_0.65)_78%,rgb(196_154_134)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(186_168_152_/_0.55)_0%,transparent_28%,transparent_72%,rgb(186_168_152_/_0.5)_100%)]"
          aria-hidden
        />

        {!reduced && (
          <img
            src="/hero-poster.svg"
            alt=""
            className={`${mediaContainClass} transition-opacity duration-700 ease-out ${
              posterVisible ? 'opacity-95' : 'pointer-events-none opacity-0'
            }`}
            width={1920}
            height={1080}
            decoding="async"
            fetchPriority="high"
            aria-hidden
          />
        )}

        {reduced ? (
          <img
            src="/hero-poster.svg"
            alt="Fotograma del metraje hero (movimiento reducido)"
            className={mediaContainClass}
            width={1920}
            height={1080}
          />
        ) : (
          <video
            ref={videoRef}
            className={`${mediaContainClass} transition-opacity duration-500 ${
              posterVisible ? 'opacity-0' : 'opacity-100'
            }`}
            src={VIDEO_SRC}
            poster="/hero-poster.svg"
            playsInline
            muted
            loop={false}
            autoPlay={false}
            controls={false}
            preload="auto"
            aria-label="Metraje a pantalla completa: avanza con el scroll"
            onLoadedData={() => setPosterVisible(false)}
            onError={() => setPosterVisible(true)}
          />
        )}

        {/* Light touch: vignette barely dims mid; soft band at bottom for caption legibility */}
        <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_100%_70%_at_50%_45%,transparent_45%,rgb(0_0_0_/_.06)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[42%] bg-gradient-to-t from-black/25 via-black/08 to-transparent" />
      </div>

      {/* Agent-first: center stack, minimal copy */}
      <div className="relative z-[3] mx-auto flex min-h-svh max-w-lg flex-col items-center justify-center px-5 pb-16 pt-20 text-center md:max-w-2xl md:pb-20 md:pt-24">
        <p className="hero-text-outlined hero-anim font-heading text-[11px] font-semibold uppercase tracking-[0.28em] text-white">
          MaXaé · posicionamiento y marca
        </p>

        <figure className="hero-anim m-0 mt-8">
          <img
            src={VAEXH_IMG}
            width={432}
            height={540}
            className="mx-auto h-auto w-[min(15.5rem,58vw)] rounded-2xl object-cover shadow-[0_28px_80px_-24px_rgb(0_0_0_/_.75)] ring-2 ring-black/35 ring-offset-2 ring-offset-white/35 md:w-[min(17rem,44vw)]"
            alt="Vaexh, agente de transformación MaXaé"
            decoding="async"
            loading="eager"
          />
          <figcaption className="hero-text-outlined mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/88">
            Vaexh · agente de marca
          </figcaption>
        </figure>

        {!reduced ? (
          <p className="hero-text-outlined hero-anim mt-10 max-w-[20rem] text-[11px] font-semibold leading-relaxed text-white/90 md:max-w-md">
            Un par de pasos de scroll y termina el metraje — luego, el bloque en cristal con el texto y el método.
          </p>
        ) : (
          <a
            href="#glass-details"
            className="hero-anim mt-10 inline-flex min-h-11 items-center justify-center rounded-lg bg-maxae-accent px-7 text-sm font-bold text-white"
          >
            Ver posicionamiento
          </a>
        )}
      </div>
    </header>
  )
})
