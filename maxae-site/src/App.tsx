import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { GlassDetails } from './components/GlassDetails'
import { Hero } from './components/Hero'
import { MethodTeaser } from './components/MethodTeaser'
import { ServicesStub } from './components/ServicesStub'
import { SiteFooter } from './components/SiteFooter'
import { setupMaxaeSiteScroll } from './gsap/maxaeSiteScroll'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

export default function App() {
  const heroRef = useRef<HTMLElement>(null)
  const scrubRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      setupMaxaeSiteScroll({
        reduced,
        heroRoot: heroRef.current,
        scrubWrap: scrubRef.current,
        contentRoot: contentRef.current,
      })
    },
    { dependencies: [reduced], revertOnUpdate: true },
  )

  return (
    <div className="relative min-h-svh bg-maxae-bg text-maxae-text">
      <a
        href="#contenido-principal"
        className="sr-only left-4 top-4 z-[100] rounded-none bg-maxae-accent px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed"
      >
        Saltar al contenido
      </a>
      <Hero ref={heroRef} />
      <div ref={contentRef} className="relative z-10 isolate bg-maxae-bg shadow-[0_-12px_40px_-32px_rgb(15_23_42_/_.14)]">
        <GlassDetails />
        <main id="contenido-principal">
          <div ref={scrubRef}>
            <MethodTeaser />
            <ServicesStub />
          </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
