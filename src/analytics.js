// Google Analytics 4. Runs on sonotic.ma only, so previews and local work never reach the reports.
const MEASUREMENT_ID = 'G-9Y4RENC4XF'
const enabled = () => /(^|\.)sonotic\.ma$/.test(window.location.hostname)

let lastPath

function gtag() { window.dataLayer.push(arguments) }

export const startAnalytics = () => {
  if (!enabled()) return
  window.dataLayer = window.dataLayer || []
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  gtag('js', new Date())
  lastPath = window.location.pathname
  gtag('config', MEASUREMENT_ID, { allow_google_signals: false })

  const load = () => {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
    document.head.append(script)
  }
  if (document.readyState === 'complete') load()
  else window.addEventListener('load', load, { once: true })

  document.addEventListener('click', ({ target }) => {
    const href = target.closest?.('a[href]')?.href ?? ''
    if (href.startsWith('https://wa.me/')) trackContact('whatsapp')
    else if (href.startsWith('tel:')) trackContact('phone')
    else if (href.startsWith('mailto:')) trackContact('email')
  }, true)
}

// Google counts the first page itself; this counts the next ones, once their title is in place.
export const trackPage = () => {
  const { pathname, href } = window.location
  if (!enabled() || pathname === lastPath) return
  lastPath = pathname
  gtag('event', 'page_view', { page_title: document.title, page_location: href })
}

// Only the channel is sent, never what the visitor typed.
export const trackContact = (channel) => {
  if (enabled()) gtag('event', `${channel}_click`)
}
