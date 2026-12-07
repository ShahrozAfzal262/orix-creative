import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import { footerCols } from '../data.js'

// New York ka live local time
const nyTime = () =>
  new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit' })

export default function Footer() {
  const [time, setTime] = useState(nyTime)

  useEffect(() => {
    const t = setInterval(() => setTime(nyTime()), 15000)
    return () => clearInterval(t)
  }, [])

  return (
    <footer className="footer" id="footer">
      <Reveal className="footer__top">
        <div className="footer__contact">
          <div><h4>EMAIL</h4><a href="mailto:info@proshop.com">info@proshop.com</a></div>
          <div><h4>CALL US</h4><a href="tel:+001435678634432">+001 435 678 634 432</a></div>
          <div><h4>TAX NUMBER</h4><span>435 678 634 432</span></div>
          <div className="pay">
            <span className="pay__visa">VISA</span>
            <span className="pay__mc"><i /><i /></span>
            <span className="pay__a">valu</span>
            <span className="pay__b">sympl.</span>
          </div>
        </div>
        <div className="footer__links">
          {footerCols.map(([title, links]) => (
            <div key={title}>
              <h4>{title}</h4>
              {links.map((l) => <a key={l} href="#top">{l}</a>)}
            </div>
          ))}
        </div>
      </Reveal>

      <div className="footer__bottom">
        <span>New York, USA</span>
        <span>Local Time - {time}</span>
        <a href="#top">Privacy &amp; Cookie Policy</a>
        <a href="#top">Privacy Policy</a>
        <span>Site by orix creative</span>
        <a href="#top">Terms of Service</a>
        <span>©{new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
