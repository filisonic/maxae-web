import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Hero: pinned distance = `HERO_PIN_VH × viewport` height in px. Lower finishes the clip with less scrolling.
 * Below: `.glass-details-section`; method + services.
 */
const HERO_PIN_VH = 0.88

export function setupMaxaeSiteScroll(opts: {
  reduced: boolean
  heroRoot: HTMLElement | null
  scrubWrap: HTMLElement | null
  contentRoot: HTMLElement | null
}): void {
  const { reduced, heroRoot, scrubWrap, contentRoot } = opts

  if (reduced) {
    setupReducedMotionReveals(contentRoot)
    requestAnimationFrame(() => ScrollTrigger.refresh())
    return
  }

  if (heroRoot) {
    const video = heroRoot.querySelector<HTMLVideoElement>('video')
    if (video) {
      video.pause()
      video.loop = false
      video.currentTime = 0
    }

    const chapterTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: heroRoot,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * HERO_PIN_VH)}`,
        pin: true,
        scrub: 0.22,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    chapterTl.to({}, { duration: 1, ease: 'none' }, 0)

    chapterTl.eventCallback('onUpdate', () => {
      const v = heroRoot.querySelector<HTMLVideoElement>('video')
      if (!v || !Number.isFinite(v.duration) || v.duration <= 0) return
      const p = chapterTl.progress()
      const target = Math.min(Math.max(0, p * (v.duration - 0.04)), v.duration - 0.04)
      if (Math.abs(v.currentTime - target) > 0.035) v.currentTime = target
    })
  }

  const glassSection = document.querySelector('.glass-details-section')
  const stripInner = glassSection?.querySelector('.glass-details-strip-inner')
  if (glassSection && stripInner) {
    gsap.timeline({
      scrollTrigger: {
        trigger: glassSection,
        start: 'top 78%',
        once: true,
      },
      defaults: { ease: 'power2.out' },
    }).fromTo(stripInner, { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.52 }, 0)
  }

  ScrollTrigger.batch('.glass-details-card', {
    interval: 0.08,
    batchMax: 6,
    once: true,
    start: 'top 86%',
    onEnter: (batch) => {
      gsap.from(batch, {
        autoAlpha: 0,
        y: 28,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    },
  })

  if (scrubWrap) {
    const panels = scrubWrap.querySelectorAll<HTMLElement>('.st-scrub-panel')
    if (panels.length >= 2) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: scrubWrap,
            start: 'top 76%',
            end: 'bottom 40%',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(panels[0], { y: 40 }, { y: 0, duration: 1, ease: 'none' }, 0)
        .fromTo(panels[1], { y: 48 }, { y: 0, duration: 1, ease: 'none' }, 0.18)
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

  requestAnimationFrame(() => ScrollTrigger.refresh())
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
