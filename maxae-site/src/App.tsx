import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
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
    <div className="flex min-h-svh flex-col text-maxae-text">
      <a
        href="#contenido-principal"
        className="sr-only left-4 top-4 z-[100] rounded-none bg-maxae-accent px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed"
      >
        Saltar al contenido
      </a>
      <Hero ref={heroRef} />
      <div ref={contentRef}>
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
