import Reveal from './Reveal.jsx'
import { seasonal, imgStyle } from '../data.js'

const Tile = ({ src, delay }) => (
  <Reveal variant="clip" delay={delay} className="tile">
    <img src={src} style={imgStyle(src)} alt="Seasonal product" loading="lazy" />
  </Reveal>
)

export default function Seasonal() {
  return (
    <section className="section seasonal">
      <div className="seasonal__head">
        <Reveal as="p" className="side">Wearing what makes<br />you comfortable</Reveal>
        <h2 className="title-c">
          <Reveal as="span" className="line">NEW ARRIVALS</Reveal>
          <Reveal as="span" className="line" delay={120}>FOR UPCOMING SEASON</Reveal>
        </h2>
        <Reveal as="p" className="side side--r" delay={200}>A statement, and people will<br />respect your individuality</Reveal>
      </div>

      <div className="seasonal__grid">
        <div className="seasonal__col">
          {seasonal.left.map((s, i) => <Tile key={s} src={s} delay={i * 140} />)}
        </div>
        <Reveal variant="clip" delay={100} className="seasonal__main">
          <img src={seasonal.main} alt="Seasonal collection" loading="lazy" />
          <span className="look__tag">SEASONAL COLLECTIONS</span>
        </Reveal>
        <div className="seasonal__col">
          {seasonal.right.map((s, i) => <Tile key={s} src={s} delay={200 + i * 140} />)}
        </div>
      </div>
    </section>
  )
}
