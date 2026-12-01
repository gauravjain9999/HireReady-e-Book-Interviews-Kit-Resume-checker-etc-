import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* Scroll to top on page change, or to #anchor when the URL has one.
   Links can pass state={{ keepScroll: true }} to stay put (e.g. filter chips). */
export default function ScrollToTop() {
  const { pathname, hash, state } = useLocation()
  const keep = state?.keepScroll
  useEffect(() => {
    if (keep) return
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) return el.scrollIntoView()
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, keep])
  return null
}
