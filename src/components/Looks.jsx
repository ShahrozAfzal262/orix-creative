import Reveal from './Reveal.jsx'
import { looks } from '../data.js'

export default function Looks() {
  return (
    <section className="section looks">
      {looks.map((l, i) => (
        <Reveal key={l.title} variant="clip" delay={i * 180} className="look">
          <img src={l.img} alt={l.title} loading="lazy" />
          <span className="look__tag">{l.title}</span>
          <a href="#arrivals" className="look__btn">SHOP NOW</a>
        </Reveal>
      ))}
    </section>
  )
}
