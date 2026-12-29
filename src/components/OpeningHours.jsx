import { useEffect, useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { OPENING, casablancaNow, openingStatus } from '../data/company'

// Range drawn by the tracks: 8:00 to 19:00.
const START = 480
const SPAN = 660
const percent = (minutes) => `${(minutes / SPAN) * 100}%`

const OpeningHours = () => {
  const { t, selectedLanguage } = useLanguage()
  const { contact } = translations
  const [now, setNow] = useState(null)

  // Set after mount: the prerendered HTML must not freeze an "open now".
  useEffect(() => {
    setNow(casablancaNow())
    const timer = setInterval(() => setNow(casablancaNow()), 30000)
    return () => clearInterval(timer)
  }, [])

  const time = (minutes) => {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return selectedLanguage === 'fr' ? `${h}h${m || ''}` : `${h}:${String(m).padStart(2, '0')}`
  }
  const { open, until } = now ? openingStatus(now) : {}
  const showNow = now && now.minutes >= START && now.minutes <= START + SPAN

  return (
    <div className="oh">
      <p className={open ? 'status on' : 'status'} style={now ? undefined : { visibility: 'hidden' }}>
        <span>{now && <>{t(open ? contact.open : contact.closed)}{until && <>, {t(open ? contact.closesAt : contact.opensAt)} <bdi>{time(until)}</bdi></>}</>}</span>
      </p>
      {OPENING.map(({ days, hours }, i) => {
        const today = now && days.includes(now.day)
        return (
          <div className={today ? 'd today' : 'd'} key={days[0]}>
            <div>
              <span>{t(contact.days[i])}</span>
              <span dir={hours.length ? 'ltr' : undefined}>{hours.map(([from, to]) => `${time(from)}–${time(to)}`).join(' / ') || t(contact.dayClosed)}</span>
            </div>
            <div className="track" aria-hidden="true">
              {hours.map(([from, to]) => <i key={from} style={{ insetInlineStart: percent(from - START), width: percent(to - from) }} />)}
              {today && showNow && <u style={{ insetInlineStart: percent(now.minutes - START) }} />}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default OpeningHours
