import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * MaXaé scroll choreography (full motion):
 * 1) chapterPinScrub — Pins the hero for ~1.8× viewport scroll while a timeline scrubs
 *    chapter panels (opacity / y / scale, transform-only) and a horizontal “strip” (xPercent).
 * 2) sectionsScrub — One ScrollTrigger + timeline with scrub ~0.65 over the method + services
 *    wrapper (two panels: autoAlpha, y, scale — transform-only).
 * 3) cardStagger — ScrollTrigger.batch on `.st-card` for staggered enter (y + opacity).
 * 4) stReveal — Per-element scroll enters on `.st-reveal` (stronger than previous defaults).
 *
 * prefers-reduced-motion: no pin, no scrub timelines; static layout + short opacity-only reveals.
 */
export function setupMaxaeSiteScroll(opts: {
  reduced: boolean
  heroRoot: HTMLElement | null
  scrubWrap: HTMLElement | null
  contentRoot: HTMLElement | null
}): void {
  const { reduced, heroRoot, scrubWrap, contentRoot } = opts

  if (reduced) {
    setupReducedMotionReveals(contentRoot)
    return
  }

  if (heroRoot) {
    const stripInner = heroRoot.querySelector<HTMLElement>('.hero-strip-inner')
    const panels = heroRoot.querySelectorAll<HTMLElement>('.hero-chapter-panel')

    const chapterTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroRoot,
        start: 'top top',
        end: '+=185%',
        pin: true,
        scrub: 0.82,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    if (panels.length) {
      chapterTl.fromTo(
        panels,
        { autoAlpha: 0, y: 44, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.55 },
        0,
      )
    }
    if (stripInner) {
      chapterTl.fromTo(stripInner, { xPercent: 0 }, { xPercent: -42, duration: 0.95 }, 0.05)
    }
  }

  if (scrubWrap) {
    const panels = scrubWrap.querySelectorAll<HTMLElement>('.st-scrub-panel')
    if (panels.length >= 2) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: scrubWrap,
            start: 'top 72%',
            end: 'bottom 36%',
            scrub: 0.68,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          panels[0],
          { autoAlpha: 0.4, y: 48, scale: 0.982 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'none' },
          0,
        )
        .fromTo(
          panels[1],
          { autoAlpha: 0.35, y: 56, scale: 0.978 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'none' },
          0.28,
        )
    }
  }

  ScrollTrigger.batch('.st-card', {
    interval: 0.08,
    batchMax: 8,
    onEnter: (batch) => {
      gsap.from(batch, {
        autoAlpha: 0,
        y: 32,
        duration: 0.62,
        stagger: 0.11,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    },
    start: 'top 87%',
    once: true,
  })

  const revealEls = gsap.utils.toArray<HTMLElement>('.st-reveal', contentRoot ?? undefined)
  revealEls.forEach((el) => {
    gsap.from(el, {
      autoAlpha: 0,
      y: 36,
      duration: 0.72,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        toggleActions: 'play none none none',
      },
    })
  })
}

function setupReducedMotionReveals(contentRoot: HTMLElement | null): void {
  const revealEls = gsap.utils.toArray<HTMLElement>('.st-reveal', contentRoot ?? undefined)
  revealEls.forEach((el) => {
    gsap.from(el, {
      autoAlpha: 0,
      duration: 0.42,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 93%',
        once: true,
      },
    })
  })

  ScrollTrigger.batch('.st-card', {
    batchMax: 10,
    onEnter: (batch) => {
      gsap.from(batch, {
        autoAlpha: 0,
        duration: 0.38,
        stagger: 0.05,
        ease: 'power1.out',
        overwrite: 'auto',
      })
    },
    start: 'top 92%',
    once: true,
  })
}
