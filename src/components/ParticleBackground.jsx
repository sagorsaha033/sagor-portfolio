import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let dots = [], frame, mouse = { x: -999, y: -999 }
    const size = () => {
      c.width = innerWidth; c.height = innerHeight
      dots = Array.from({ length: innerWidth < 700 ? 35 : 80 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }))
    }
    const line = (a, b, max) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      if (d > max) return
      x.strokeStyle = `rgba(0,168,255,${(1 - d / max) * .3})`
      x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke()
    }
    const draw = () => {
      x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#2563EB'
      dots.forEach((p, i) => {
        p.x = (p.x + p.vx + c.width) % c.width; p.y = (p.y + p.vy + c.height) % c.height
        x.fillRect(p.x, p.y, 2, 2)
        dots.slice(i + 1).forEach(q => line(p, q, 120))
        line(p, mouse, 180)
      })
      if (!still) frame = requestAnimationFrame(draw)
    }
    const move = e => { mouse = { x: e.clientX, y: e.clientY } }
    size(); draw()
    addEventListener('resize', size); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />
}
