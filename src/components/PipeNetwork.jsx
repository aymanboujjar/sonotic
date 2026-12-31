import { useEffect, useRef } from 'react'

const NS = 'http://www.w3.org/2000/svg'
const VALVE_RADIUS = 17
const HEADER_HEIGHT = 84

// Layout position inside the page. Ignores transforms, so running reveal animations don't shift the pipe.
const positionIn = (el, page) => {
  let x = 0
  let y = 0
  for (let node = el; node && node !== page; node = node.offsetParent) {
    x += node.offsetLeft
    y += node.offsetTop
  }
  return { x, y }
}

// Right-angled path through the points, with rounded corners.
const pathThrough = (points, maxRadius) => {
  const corners = [[points[0].x, points[0].y]]
  points.slice(1).forEach((b, i) => {
    const a = points[i]
    if (a.fromLogo) corners.push([b.x, a.y])
    else if (Math.abs(a.x - b.x) >= 2) corners.push([a.x, b.y - 74], [b.x, b.y - 74])
    corners.push([b.x, b.y])
  })
  return corners.reduce((d, p, i) => {
    if (!i) return `M${p[0]} ${p[1]}`
    const q = corners[i - 1]
    const n = corners[i + 1]
    if (!n) return `${d} L${p[0]} ${p[1]}`
    const before = [Math.sign(p[0] - q[0]), Math.sign(p[1] - q[1])]
    const after = [Math.sign(n[0] - p[0]), Math.sign(n[1] - p[1])]
    const r = Math.min(maxRadius, Math.hypot(p[0] - q[0], p[1] - q[1]) / 2, Math.hypot(n[0] - p[0], n[1] - p[1]) / 2)
    return `${d} L${p[0] - before[0] * r} ${p[1] - before[1] * r} Q${p[0]} ${p[1]} ${p[0] + after[0] * r} ${p[1] + after[1] * r}`
  }, '')
}

const draw = (host, page) => {
  host.replaceChildren()
  const width = page.offsetWidth
  const height = page.offsetHeight
  const nodes = [...page.querySelectorAll('[data-node]')].map((el) => {
    const { x, y } = positionIn(el, page)
    return { x: x + 1, y, el, end: el.hasAttribute('data-end') }
  })
  if (!nodes.length) return null

  const logo = page.querySelector('[data-pipe-start]')
  let start = { x: nodes[0].x, y: HEADER_HEIGHT }
  if (logo) {
    const { x, y } = positionIn(logo, page)
    // The hose has a coupling at the bottom left and one at the top right: leave by the one on the pipe's side.
    const [across, down] = nodes[0].x > x + logo.offsetWidth / 2 ? [0.92, 0.12] : [0.08, 0.86]
    start = { x: x + logo.offsetWidth * across, y: y + logo.offsetHeight * down, fromLogo: true }
  }

  const d = pathThrough([start, ...nodes], Math.min(46, width * 0.04))
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('class', 'pipe')
  svg.setAttribute('width', width)
  svg.setAttribute('height', height)
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = ['shell', 'rim', 'core', 'water', 'flow', 'empty'].map((c) => `<path class="${c}" d="${d}"/>`).join('')
  if (!logo) svg.innerHTML += `<rect class="bolt" x="${start.x - 17}" y="${HEADER_HEIGHT}" width="34" height="9" rx="2"/>`
  host.append(svg)

  // "empty" covers the part of the pipe the water hasn't reached yet.
  const empty = svg.querySelector('.empty')
  const length = empty.getTotalLength()
  empty.style.strokeDasharray = `${length} ${length}`
  const samples = []
  for (let l = 0; l <= length; l += 8) {
    const { x, y } = empty.getPointAtLength(l)
    samples.push({ l, x, y })
  }

  const valves = nodes.map((node) => {
    const nearest = samples.reduce((best, s) =>
      Math.hypot(s.x - node.x, s.y - node.y) < Math.hypot(best.x - node.x, best.y - node.y) ? s : best)
    const group = document.createElementNS(NS, 'g')
    group.setAttribute('class', 'valve')
    group.innerHTML = [['halo', 16], ['ring', VALVE_RADIUS], ['dot', 7]]
      .map(([c, r]) => `<circle class="${c}" cx="${node.x}" cy="${node.y}" r="${r}"/>`).join('')
    svg.append(group)

    let label = null
    if (node.el.dataset.label && width > 700) {
      label = document.createElement('span')
      label.className = 'nlab mono'
      label.textContent = node.el.dataset.label
      label.style.top = `${node.y}px`
      const onRight = node.x > width / 2
      label.style[onRight ? 'right' : 'left'] = `${onRight ? width - node.x : node.x}px`
      label.style.transform = `translate(${onRight ? -32 : 32}px,-50%)`
      label.style.color = node.el.closest('.light') ? 'var(--muted)' : 'rgba(255,255,255,.65)'
      host.append(label)
    }
    let drop = null
    if (node.end) {
      drop = document.createElement('span')
      drop.className = 'drop'
      drop.style.left = `${node.x - 5}px`
      drop.style.top = `${node.y + VALVE_RADIUS + 1}px`
      host.append(drop)
    }
    return { at: nearest.l, group, label, drop }
  })
  return { length, samples, empty, valves }
}

const fill = (network, page) => {
  const front = window.innerHeight * 0.62 - page.getBoundingClientRect().top
  let filled = 0
  for (const { l, y } of network.samples) {
    if (y <= front) filled = l
    else if (y > front + 40) break
  }
  network.empty.style.strokeDashoffset = -filled
  network.valves.forEach(({ at, group, label, drop }) => {
    const lit = filled >= at - 8
    group.classList.toggle('lit', lit)
    label?.classList.toggle('lit', lit)
    drop?.classList.toggle('go', lit)
  })
}

// Must be a direct child of a `.page`. It draws a pipe through every [data-node] of that page and
// fills it with water on scroll. The nodes inside the host are managed here, never by React.
const PipeNetwork = ({ redrawKey }) => {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    const page = host.parentElement
    let network = null
    let frame = 0
    let cancelled = false

    const update = () => network && fill(network, page)
    // Wait a frame: on a language change `dir` is set after this effect runs.
    const redraw = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        network = draw(host, page)
        update()
      })
    }

    redraw()
    document.fonts?.ready.then(() => !cancelled && redraw())
    const resize = new ResizeObserver(redraw)
    resize.observe(page)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [redrawKey])

  return <div ref={hostRef} />
}

export default PipeNetwork
