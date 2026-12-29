import { useEffect, useRef } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'

const LENGTH = 1140

// Italy → Morocco pipe that fills as it scrolls into view.
const FlowMap = () => {
  const { t } = useLanguage()
  const { about, home } = translations
  const lineRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const { top } = lineRef.current.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - top) / (window.innerHeight * 0.5)))
      lineRef.current.style.strokeDashoffset = LENGTH * (1 - progress)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div className="flowmap rv d2">
      <svg viewBox="0 0 1200 90" className="ar" aria-hidden="true">
        <rect x="30" y="34" width="1140" height="22" fill="#1E3A5F" /><rect x="30" y="40" width="1140" height="10" fill="#0B1622" />
        <line ref={lineRef} x1="30" y1="45" x2="1170" y2="45" stroke="#9DB8D9" strokeWidth="8" strokeDasharray={LENGTH} />
        <line x1="30" y1="45" x2="1170" y2="45" stroke="#fff" strokeWidth="3" strokeDasharray="3 22" style={{ animation: 'flow 1.1s linear infinite' }} />
        <rect x="10" y="22" width="20" height="46" rx="2" fill="#D1D5DB" /><rect x="1170" y="22" width="20" height="46" rx="2" fill="#D1D5DB" />
        <rect x="590" y="24" width="20" height="42" rx="2" fill="#D1D5DB" />
      </svg>
      <div className="ends">
        <div><span className="mono">{t(about.selection)}</span><b><i className="flag it" /> {t(home.italy)}</b></div>
        <div><span className="mono">{t(about.service)}</span><b>{t(home.morocco)} <i className="flag ma" /></b></div>
      </div>
    </div>
  )
}

export default FlowMap
