import { useEffect, useRef } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { HEIGHT, WIDTH, createHose, textureCoordinates } from './hosePhysics'
import picture from '../assets/hero-hose.webp'

const MARGIN = 420 // room around the picture for the stretched hose; matches `.sbox canvas` in network.css
const SWAY = 0.5

const VERTEX = `#version 300 es
in vec2 position; in vec2 texture_; out vec2 uv;
void main(){ uv = texture_; gl_Position = vec4((position + ${MARGIN}.) / vec2(${WIDTH + MARGIN * 2}., -${HEIGHT + MARGIN * 2}.) * 2. + vec2(-1, 1), 0, 1); }`
const FRAGMENT = `#version 300 es
precision mediump float; uniform sampler2D image; in vec2 uv; out vec4 color;
void main(){ color = texture(image, uv); }`

// Returns a function that draws the hose, or null without WebGL 2 (the plain picture then stays).
const createRenderer = (canvas, image) => {
  const gl = canvas.getContext('webgl2', { antialias: true })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const attribute = (name, data, usage) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, data, usage)
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0)
  }
  const vertices = new Float32Array(textureCoordinates.length)
  attribute('texture_', textureCoordinates, gl.STATIC_DRAW)
  attribute('position', vertices, gl.DYNAMIC_DRAW) // stays bound: the only buffer updated per frame

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  return (hose) => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.round(canvas.clientWidth * ratio)
    const height = Math.round(canvas.clientHeight * ratio)
    if (canvas.width !== width || canvas.height !== height) Object.assign(canvas, { width, height })
    gl.viewport(0, 0, width, height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, hose.vertices(vertices))
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertices.length / 2)
  }
}

// The S-shaped hose: it sways under the pointer, and can be pulled longer or pushed shorter; it springs back.
const HeroHose = () => {
  const { selectedLanguage, t } = useLanguage()
  const boxRef = useRef(null)
  const imageRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const box = boxRef.current
    const image = imageRef.current
    const canvas = canvasRef.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    // The pipe network leaves by the top coupling in Arabic and by the bottom one otherwise.
    const hose = createHose(selectedLanguage === 'ar')
    let render
    let frame = 0
    let last = 0
    let sway = 0
    let hovered = false
    let pulling = false

    const position = (event) => {
      const { left, top, width } = image.getBoundingClientRect()
      return [((event.clientX - left) * WIDTH) / width, ((event.clientY - top) * WIDTH) / width]
    }
    const draw = (now) => {
      const elapsed = Math.min(Math.max(now - last, 0), 40)
      last = now
      sway += ((hovered && !pulling ? SWAY : 0) - sway) * (1 - Math.exp(-elapsed / 260))
      hose.step(elapsed, sway)
      const resting = !hovered && !pulling && sway < 0.01 && hose.isStill()
      if (!resting) render(hose)
      canvas.style.visibility = resting ? '' : 'visible'
      image.style.opacity = resting ? '' : 0
      frame = resting ? 0 : requestAnimationFrame(draw)
    }
    const start = () => {
      if (frame || !image.complete || !image.naturalWidth) return
      render ??= createRenderer(canvas, image)
      if (!render) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
    const enter = () => { hovered = true; start() }
    const leave = () => { hovered = false }
    const down = (event) => {
      const point = event.button === 0 ? hose.pick(...position(event)) : null
      if (point === null) return
      start()
      if (!frame) return
      pulling = true
      box.setPointerCapture(event.pointerId)
      hose.grab(point, ...position(event))
      box.style.cursor = 'grabbing'
    }
    const move = (event) => {
      if (pulling) hose.pull(...position(event))
      else box.style.cursor = hose.pick(...position(event)) === null ? '' : 'grab'
    }
    const up = () => { pulling = false; hose.release(); box.style.cursor = '' }

    const listeners = { pointerenter: enter, pointerleave: leave, pointerdown: down, pointermove: move, pointerup: up, pointercancel: up }
    Object.entries(listeners).forEach(([type, listener]) => box.addEventListener(type, listener))
    return () => {
      Object.entries(listeners).forEach(([type, listener]) => box.removeEventListener(type, listener))
      cancelAnimationFrame(frame)
      image.style.opacity = canvas.style.visibility = box.style.cursor = ''
    }
  }, [selectedLanguage])

  return (
    <div className="sbox rv" ref={boxRef}>
      <div className="glow" />
      <img ref={imageRef} className="s" src={picture} width={WIDTH} height={HEIGHT} alt={t(translations.home.hose)} fetchpriority="high" draggable="false" data-pipe-start />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}

export default HeroHose
