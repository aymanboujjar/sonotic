import { useEffect, useRef } from 'react'
import hose from '../assets/hero-hose.webp'

const WIDTH = 900
const HEIGHT = 1153
const STRIP = 3
const SWAY = 62
// Rows between the two couplings: only the hose bends, so the couplings stay on the pipe.
const TOP = 0.13 * HEIGHT
const BOTTOM = 0.87 * HEIGHT

// The S-shaped hose. While the pointer is over it, the picture is redrawn row by row along a travelling wave.
const HeroHose = () => {
  const imageRef = useRef(null)
  const canvasRef = useRef(null)
  const motion = useRef({ hovered: false, energy: 0, frame: 0 })

  const draw = (now) => {
    const m = motion.current
    const image = imageRef.current
    const canvas = canvasRef.current
    const elapsed = Math.min(Math.max(now - m.last, 0), 50)
    m.last = now
    m.phase += elapsed * 0.0052
    m.energy += ((m.hovered ? 1 : 0) - m.energy) * (1 - Math.exp(-elapsed / 260))
    const resting = !m.hovered && m.energy < 0.01

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, WIDTH, HEIGHT)
    for (let y = 0; !resting && y < HEIGHT; y += STRIP) {
      const along = Math.min(Math.max((y - TOP) / (BOTTOM - TOP), 0), 1)
      const height = Math.min(STRIP, HEIGHT - y)
      const shift = SWAY * m.energy * Math.sin(Math.PI * along) ** 2 * Math.sin(along * 5 - m.phase)
      ctx.drawImage(image, 0, y, WIDTH, height, shift, y, WIDTH, height)
    }
    image.style.opacity = resting ? '' : 0
    m.frame = resting ? 0 : requestAnimationFrame(draw)
  }

  const start = () => {
    const m = motion.current
    m.hovered = true
    if (m.frame || !imageRef.current.naturalWidth || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    Object.assign(m, { energy: 0, phase: 0, last: performance.now() })
    m.frame = requestAnimationFrame(draw)
  }
  const stop = () => { motion.current.hovered = false }

  useEffect(() => () => cancelAnimationFrame(motion.current.frame), [])

  return (
    <div className="sbox rv" onPointerEnter={start} onPointerLeave={stop} onPointerCancel={stop}>
      <div className="glow" />
      <img ref={imageRef} className="s" src={hose} width={WIDTH} height={HEIGHT} alt="SONOTIC" draggable="false" data-pipe-start />
      <canvas ref={canvasRef} className="s" width={WIDTH} height={HEIGHT} aria-hidden="true" />
    </div>
  )
}

export default HeroHose
