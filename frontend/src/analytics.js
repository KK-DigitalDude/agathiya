// Google Analytics is set up in index.html. Paste a Meta Pixel ID here to switch it on; while empty nothing is loaded.
const PIXEL_ID = '' // Meta (Facebook) Pixel, e.g. '123456789012345'

const add = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s) }

function load() {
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
  if (!PIXEL_ID) return
  const events = ['pointerdown', 'keydown', 'scroll']
  const go = () => { events.forEach((e) => removeEventListener(e, go)); load() }
  events.forEach((e) => addEventListener(e, go, { passive: true, once: true }))
}
