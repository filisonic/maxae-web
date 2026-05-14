import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Hero } from './components/Hero'
import { MethodTeaser } from './components/MethodTeaser'
import { ServicesStub } from './components/ServicesStub'
import { SiteFooter } from './components/SiteFooter'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

export default function App() {
  const contentRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      const root = contentRef.current
      if (!root) return
      const els = gsap.utils.toArray<HTMLElement>('.st-reveal', root)
      els.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 89%',
            toggleActions: 'play none none none',
          },
        })
      })
    },
    { scope: contentRef, dependencies: [reduced], revertOnUpdate: true },
  )

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#contenido-principal"
        className="sr-only left-4 top-4 z-[100] rounded-none bg-maxae-accent px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed"
      >
        Saltar al contenido
      </a>
      <Hero />
      <div ref={contentRef}>
        <main id="contenido-principal">
          <MethodTeaser />
          <ServicesStub />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
