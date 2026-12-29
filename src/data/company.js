export const SITE_URL = 'https://sonotic.ma'
export const WHATSAPP = '212661748378'
export const EMAIL = 'sonotic@hotmail.com'
export const ADDRESS = '56, Rue des Gaves (Roches Noires), Casablanca 20290, Maroc'

export const whatsappUrl = (text) =>
  `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const pad = (n) => String(n).padStart(2, '0')
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`SONOTIC, ${ADDRESS}`)}`

// Minutes since midnight, Casablanca time.
const WEEKDAY = [[510, 720], [840, 1110]]
const SATURDAY = [[510, 720]]
export const OPENING = [
  { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], hours: WEEKDAY },
  { days: ['Sat'], hours: SATURDAY },
  { days: ['Sun'], hours: [] },
]

export const casablancaNow = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Africa/Casablanca' }).formatToParts(date)
  const get = (type) => parts.find((p) => p.type === type).value
  return { day: get('weekday'), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

// `until` = closing time when open, or the next opening later the same day.
export const openingStatus = ({ day, minutes }) => {
  const { hours } = OPENING.find(({ days }) => days.includes(day))
  const current = hours.find(([from, to]) => minutes >= from && minutes < to)
  if (current) return { open: true, until: current[1] }
  return { open: false, until: hours.find(([from]) => from > minutes)?.[0] }
}
