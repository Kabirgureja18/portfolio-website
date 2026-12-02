import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './motto-reveal.css'

gsap.registerPlugin(ScrollTrigger)

const lines = ['Dum spiro, vinco.', 'As long as I breathe, I conquer.']

export function MottoReveal() {
  const section = useRef<HTMLElement>(null)
  useEffect(() => {
    const element = section.current
    if (!element) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const groups = element.querySelectorAll<HTMLElement>('.motto-line')
      const first = groups[0].querySelectorAll('.motto-char')
      const second = groups[1].querySelectorAll('.motto-char')
      gsap.set([first, second], { color: '#777985' })
      const animation = gsap.timeline({ scrollTrigger: { trigger: element, start: 'top top', end: '+=180%', pin: true, scrub: true, invalidateOnRefresh: true } })
      animation.to(first, { color: '#fff', duration: 1, stagger: .08, ease: 'none' })
        .to(second, { color: '#fff', duration: 1, stagger: .08, ease: 'none' })
        .to({}, { duration: .35 })
      return () => { animation.scrollTrigger?.kill(); animation.kill() }
    }, element)
    return () => media.revert()
  }, [])
  return <section ref={section} className="motto-reveal" aria-label="Dum spiro, vinco. As long as I breathe, I conquer.">
    <div aria-hidden="true">{lines.map((line, lineIndex) => <p key={line} className={`motto-line motto-line-${lineIndex}`}>
      {line.split(' ').map((word, wordIndex) => <span className="motto-word" key={wordIndex}>{Array.from(word).map((char, index) => <span className="motto-char" key={index}>{char}</span>)}{wordIndex < line.split(' ').length - 1 && '\u00a0'}</span>)}
    </p>)}</div>
  </section>
}
