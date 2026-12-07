import Reveal from './Reveal.jsx'

export default function Statement() {
  return (
    <section className="section statement">
      <Reveal as="p" className="side">Clothes influence<br />how we look</Reveal>
      <h2 className="statement__title">
        <Reveal as="span" className="line">WEARING WHAT MAKES YOU</Reveal>
        <Reveal as="span" className="line" delay={150}>COMFORTABLE IS A STATEMENT</Reveal>
      </h2>
      <Reveal as="p" className="side side--r" delay={250}>They help create an<br />idea of what we think</Reveal>
    </section>
  )
}
