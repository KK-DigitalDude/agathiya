// Paste your IDs here to switch tracking on. While both are empty nothing is loaded.
const GA_ID = '' // Google Analytics 4, e.g. 'G-XXXXXXXXXX'
const PIXEL_ID = '' // Meta (Facebook) Pixel, e.g. '123456789012345'

const add = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s) }

function load() {
  if (GA_ID) {
    add('https://www.googletagmanager.com/gtag/js?id=' + GA_ID)
    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', GA_ID)
  }
  if (PIXEL_ID) {
    const q = window.fbq = function () { q.callMethod ? q.callMethod.apply(q, arguments) : q.queue.push(arguments) }
    q.queue = []; q.loaded = true; q.version = '2.0'
    add('https://connect.facebook.net/en_US/fbevents.js')
    q('init', PIXEL_ID)
    q('track', 'PageView')
  }
}

// Load after the first interaction so tracking never slows the first paint.
export function initAnalytics() {
  if (!GA_ID && !PIXEL_ID) return
  const events = ['pointerdown', 'keydown', 'scroll']
  const go = () => { events.forEach((e) => removeEventListener(e, go)); load() }
  events.forEach((e) => addEventListener(e, go, { passive: true, once: true }))
}
