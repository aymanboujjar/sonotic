import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Routes, useLocation, useNavigationType } from 'react-router-dom'
import logo from '../assets/logo-mark.png'

const RISE_MS = 780
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// <Routes> that swaps pages while a wave covers the screen.
const TideRoutes = ({ children }) => {
  const location = useLocation()
  const navigationType = useNavigationType()
  const [shown, setShown] = useState(location)
  const tideRef = useRef(null)
  const scrollPositions = useRef({})
  const nextScroll = useRef(0)

  const ebb = () => {
    tideRef.current.classList.remove('up')
    tideRef.current.classList.add('away')
  }

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const timer = setTimeout(ebb, reducedMotion() ? 0 : 650)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (location === shown) return
    if (location.pathname === shown.pathname) {
      setShown(location)
      ebb()
      return
    }
    scrollPositions.current[shown.key] = window.scrollY
    nextScroll.current = navigationType === 'POP' ? scrollPositions.current[location.key] ?? 0 : 0
    if (reducedMotion()) {
      setShown(location)
      return
    }
    const tide = tideRef.current
    if (!tide.classList.contains('up')) {
      tide.classList.remove('away')
      tide.style.transition = 'none'
      tide.getBoundingClientRect() // commit the start position before animating
      tide.style.transition = ''
      tide.classList.add('up')
    }
    const timer = setTimeout(() => {
      setShown(location)
      ebb()
    }, RISE_MS)
    return () => clearTimeout(timer)
    // `shown` is left out on purpose: only a navigation may start the tide.
  }, [location])

  useLayoutEffect(() => {
    window.scrollTo({ top: nextScroll.current, behavior: 'instant' })
  }, [shown.pathname])

  return (
    <>
      <main><Routes location={shown}>{children}</Routes></main>
      <div className="tide up" ref={tideRef} aria-hidden="true">
        <svg viewBox="0 0 2880 62" preserveAspectRatio="none"><path d="M0 40 Q180 0 360 40 T720 40 T1080 40 T1440 40 T1800 40 T2160 40 T2520 40 T2880 40 V62 H0z" fill="#1E3A5F" /></svg>
        <div className="body" />
        <div className="lbl"><img src={logo} alt="" /><span className="mono" style={{ color: 'rgba(255,255,255,.7)' }}>SONOTIC</span></div>
      </div>
    </>
  )
}

export default TideRoutes
