import Reveal from './Reveal.jsx'
import { brands } from '../data.js'

export default function Brands() {
  return (
    <section className="section brands">
      <Reveal as="h2" className="title-c">SHOP BY WORLD CLASS BRANDS</Reveal>
      <div className="logos">
        {brands.map((b, i) => (
          <Reveal key={b.name} delay={(i % 5) * 70 + Math.floor(i / 5) * 120} y={24} className="logo">
            <a href="#arrivals" className={`wm wm--${b.style}`}>{b.name}</a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
