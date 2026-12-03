import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './motto-reveal.css'

gsap.registerPlugin(ScrollTrigger)

export function MottoReveal() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = section.current
    if (!element) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const glow = element.querySelector('.motto-glow')
      const copy = element.querySelector('.motto-copy')
      const latin = element.querySelector('.motto-latin')
      const translation = element.querySelector('.motto-translation')
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: element, start: 'top top', end: '+=160%', pin: true, scrub: true, invalidateOnRefresh: true },
        defaults: { ease: 'none' },
      })
      timeline.fromTo(glow, { scale: .25, opacity: .35 }, { scale: 2.6, opacity: .9, duration: .42 }, 0)
        .fromTo(latin, { filter: 'blur(12px)', opacity: .35 }, { filter: 'blur(0px)', opacity: 1, duration: .28 }, .12)
        .fromTo(translation, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .24 }, .31)
        .to(glow, { opacity: 0, scale: 3, duration: .35 }, .52)
        .to(copy, { yPercent: -65, opacity: 0, duration: .3 }, .72)
      return () => { timeline.scrollTrigger?.kill(); timeline.kill() }
    }, element)
    return () => media.revert()
  }, [])

  return <section ref={section} className="motto-reveal" aria-label="Dum spiro, vinco. As long as I breathe, I conquer.">
    <div className="motto-glow" aria-hidden="true" />
    <div className="motto-copy" aria-hidden="true">
      <p className="motto-latin">Dum spiro, vinco.</p>
      <p className="motto-translation">As long as I breathe, I conquer.</p>
    </div>
  </section>
}
