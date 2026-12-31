// The hose in hero-hose.webp as an elastic line. Units are pixels of that picture.
export const WIDTH = 900
export const HEIGHT = 1153

const BEND = 0.93 // radius of the two bends of the S, in the units the picture was rendered with
const COUPLING = 4 // points per metal coupling; they move as one rigid block
const HOSE = 48 // points along the rubber
const COUNT = HOSE + COUPLING * 2
const HALF_WIDTH = 0.5
const MAX_PULL = 390
const TENSION = 0.5
const STIFFNESS = 0.08
const RETURN = 0.0006
const DAMPING = 0.9925

// Same camera as the render: 24° lens, 12 units away, hose turned by 0.22 rad.
const project = ([x, y]) => {
  const depth = 12 - x * Math.sin(0.22)
  return [WIDTH / 2 + (2713 * x * Math.cos(0.22)) / depth, HEIGHT / 2 - (2713 * y) / depth]
}

// Point at distance `s` along the S, from the top coupling to the bottom one.
const ARM = 1.8 - 0.1
const ARC = Math.PI * BEND
const LENGTH = ARM * 2 + ARC * 2 + 0.4
const along = (s) => {
  if (s > LENGTH / 2) { const [x, y] = along(LENGTH - s); return [-x, -y] }
  const top = ARM + 0.2 // the top arm runs past the centre before bending
  if (s < top) return [1.8 - s, 2 * BEND]
  if (s < top + ARC) { const a = Math.PI / 2 + (s - top) / BEND; return [-0.1 + BEND * Math.cos(a), BEND + BEND * Math.sin(a)] }
  return [-0.1 + (s - top - ARC), 0]
}

const distances = Array.from({ length: COUNT }, (_, i) => {
  const metal = 0.72
  if (i < COUPLING) return (metal * i) / COUPLING
  if (i >= COUNT - COUPLING) return LENGTH - (metal * (COUNT - 1 - i)) / COUPLING
  return metal + ((LENGTH - 2 * metal) * (i - COUPLING)) / (HOSE - 1)
})
const rest = distances.map((s) => project(along(s)))
// Edges of the hose on both sides of each point.
const edges = distances.map((s) => {
  const [x, y] = along(s)
  const [ax, ay] = along(Math.max(s - 0.01, 0))
  const [bx, by] = along(Math.min(s + 0.01, LENGTH))
  const l = Math.hypot(bx - ax, by - ay)
  const nx = (-(by - ay) / l) * HALF_WIDTH
  const ny = ((bx - ax) / l) * HALF_WIDTH
  return [project([x + nx, y + ny]), project([x - nx, y - ny])]
})
export const textureCoordinates = new Float32Array(edges.flat(2).map((v, i) => v / (i % 2 ? HEIGHT : WIDTH)))

// `fixedTop`: which coupling is attached to the pipe network; the other one hangs free.
export const createHose = (fixedTop) => {
  const u = new Float32Array(COUNT * 2) // displacement from rest, x and y
  const v = new Float32Array(COUNT * 2)
  const bend = new Float32Array(COUNT * 2)
  const first = COUPLING
  const last = COUNT - COUPLING - 1
  const fixed = fixedTop ? first : last
  let grabbed = null
  let time = 0

  const curve = (a, i, k) => (i > first ? a[(i - 1) * 2 + k] - a[i * 2 + k] : 0) + (i < last ? a[(i + 1) * 2 + k] - a[i * 2 + k] : 0)

  const substep = (sway) => {
    time += 1 / 480
    for (let i = first; i <= last; i++) for (let k = 0; k < 2; k++) bend[i * 2 + k] = curve(u, i, k)
    for (let i = first; i <= last; i++) {
      for (let k = 0; k < 2; k++) {
        const j = i * 2 + k
        const push = k ? 0 : sway * Math.sin(i * 0.24 - time * 5)
        v[j] = (v[j] + TENSION * bend[j] - STIFFNESS * curve(bend, i, k) - RETURN * u[j] + push) * DAMPING
      }
    }
    for (let i = first; i <= last; i++) {
      for (let k = 0; k < 2; k++) {
        const j = i * 2 + k
        if (i === fixed) u[j] = v[j] = 0
        else if (grabbed?.point === i) { v[j] = 0; u[j] += (grabbed.pull[k] - u[j]) * 0.08 } else u[j] += v[j]
      }
    }
  }

  return {
    // Nearest point to a position, or null when it is off the hose.
    pick(x, y) {
      let best = null
      let reach = 85
      rest.forEach(([rx, ry], i) => {
        const d = Math.hypot(rx + u[i * 2] - x, ry + u[i * 2 + 1] - y)
        if (d < reach) { reach = d; best = Math.min(Math.max(i, first), last) }
      })
      return best === fixed ? null : best
    },
    grab(point, x, y) { grabbed = { point, from: [x - u[point * 2], y - u[point * 2 + 1]], pull: [u[point * 2], u[point * 2 + 1]] } },
    pull(x, y) {
      const dx = x - grabbed.from[0]
      const dy = y - grabbed.from[1]
      const d = Math.hypot(dx, dy) || 1
      const limit = (MAX_PULL * Math.tanh(d / MAX_PULL)) / d // gets harder the further it is pulled
      grabbed.pull = [dx * limit, dy * limit]
    },
    release() { grabbed = null },
    step(elapsed, sway) {
      for (let n = Math.round(elapsed * 0.48); n > 0; n--) substep(sway)
      for (let i = 0; i < COUPLING; i++) {
        for (let k = 0; k < 2; k++) {
          u[i * 2 + k] = u[first * 2 + k]
          u[(COUNT - 1 - i) * 2 + k] = u[last * 2 + k]
        }
      }
    },
    isStill: () => !grabbed && u.every((d) => Math.abs(d) < 0.6) && v.every((d) => Math.abs(d) < 0.02),
    // Triangle strip: both edges of the hose at each point, turned and thinned with the stretch.
    vertices(out) {
      for (let i = 0; i < COUNT; i++) {
        const a = Math.max(i - 1, 0)
        const b = Math.min(i + 1, COUNT - 1)
        const rx = rest[b][0] - rest[a][0]
        const ry = rest[b][1] - rest[a][1]
        const tx = rx + u[b * 2] - u[a * 2]
        const ty = ry + u[b * 2 + 1] - u[a * 2 + 1]
        const r2 = rx * rx + ry * ry
        const stretch = Math.sqrt((tx * tx + ty * ty) / r2) || 1
        const metal = i < COUPLING || i >= COUNT - COUPLING
        const width = metal ? 1 : Math.min(Math.max(stretch ** -0.3, 0.78), 1.12)
        const cos = metal ? 1 : ((rx * tx + ry * ty) / (r2 * stretch)) * width
        const sin = metal ? 0 : ((rx * ty - ry * tx) / (r2 * stretch)) * width
        for (let side = 0; side < 2; side++) {
          const ex = edges[i][side][0] - rest[i][0]
          const ey = edges[i][side][1] - rest[i][1]
          out[i * 4 + side * 2] = rest[i][0] + u[i * 2] + ex * cos - ey * sin
          out[i * 4 + side * 2 + 1] = rest[i][1] + u[i * 2 + 1] + ex * sin + ey * cos
        }
      }
      return out
    },
  }
}
