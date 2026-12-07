import { useEffect, useRef } from 'react'
import { heroImage, heroBrands, imgStyle } from '../data.js'

const Letters = ({ text, base = 0, step = 55 }) =>
  text.split('').map((ch, i) => (
    <span key={i} className="char" style={{ '--i': base + i * step + 'ms' }}>
      {ch}
    </span>
  ))

export default function Hero() {
  const ref = useRef(null)

  // Parallax: re-render ke baghair CSS variable update hota hai (smooth 60fps)
  useEffect(() => {
    const el = ref.current
    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, window.innerHeight)
      el.style.setProperty('--p', (y / window.innerHeight).toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="hero" id="top" ref={ref}>
      <h1 className="hero__title" aria-label="Luxurious vibe">
        <span className="hero__word"><Letters text="LUXURIOUS" base={200} /></span>
        <span className="hero__vibe"><Letters text="VIBE" base={900} step={70} /></span>
      </h1>

      <img className="hero__model" src={heroImage} style={imgStyle(heroImage)} alt="Model wearing a black henley tee" />

      <p className="hero__note hero__note--l">ALL LIMITED EDITION<br />IN ONE PIECE</p>
      <a className="hero__note hero__note--r" href="#arrivals">SHOP NOW<br />ALL BRANDS</a>

      <div className="hero__brands">
        {heroBrands.map((b, i) => (
          <span key={b} style={{ '--i': 1300 + i * 120 + 'ms' }}>{b}</span>
        ))}
      </div>
    </section>
  )
}
