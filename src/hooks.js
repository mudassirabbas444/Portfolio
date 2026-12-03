import { useEffect, useRef, useState } from 'react'

export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: .12 })
    io.observe(el); return () => io.disconnect()
  }, [])
  return ref
}

export function useTyped(words) {
  const [text, setText] = useState('')
  useEffect(() => {
    let ri = 0, ci = 0, del = false, t
    const tick = () => {
      const w = words[ri]; ci += del ? -1 : 1; setText(w.slice(0, ci))
      let d = del ? 35 : 75
      if (!del && ci === w.length) { del = true; d = 1400 }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % words.length; d = 300 }
      t = setTimeout(tick, d)
    }
    tick(); return () => clearTimeout(t)
  }, [words])
  return text
}

export function useCount(target) {
  const [v, setV] = useState(0)
  useEffect(() => {
    let cur = 0, raf, t = setTimeout(function step() {
      cur += Math.max(.08, target / 40)
      if (cur >= target) setV(target); else { setV(Math.floor(cur)); raf = requestAnimationFrame(step) }
    }, 500)
    return () => { clearTimeout(t); cancelAnimationFrame(raf) }
  }, [target])
  return v
}
