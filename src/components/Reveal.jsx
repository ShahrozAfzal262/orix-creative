import { useEffect, useRef, useState } from 'react'

// Scroll par smooth animation.
// variant: 'up' (fade + slide), 'clip' (image curtain reveal), 'fade'
export default function Reveal({
  children,
  delay = 0,
  y = 40,
  variant = 'up',
  className = '',
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${show ? 'in' : ''} ${className}`}
      style={{ '--d': `${delay}ms`, '--y': `${y}px` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
