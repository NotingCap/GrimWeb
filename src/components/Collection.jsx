import { useState, useEffect, useCallback } from 'react'
import { COLLECTION } from '../data/collection'
import { TeeSVG } from './TeeSVG'

const N = COLLECTION.length

export function Collection({ foilPalette, autoplay, autoplaySpeed }) {
  const [current, setCurrent] = useState(0)
  const [changing, setChanging] = useState(false)

  const goTo = useCallback((idx) => {
    const next = ((idx % N) + N) % N
    setChanging(true)
    setTimeout(() => {
      setCurrent(next)
      setChanging(false)
    }, 180)
  }, [])

  const prev = () => goTo(current - 1)
  const next = () => goTo(current + 1)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') goTo(current - 1)
      if (e.key === 'ArrowRight') goTo(current + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, goTo])

  useEffect(() => {
    if (!autoplay) return
    const id = setInterval(() => goTo(current + 1), (autoplaySpeed || 4) * 1000)
    return () => clearInterval(id)
  }, [autoplay, autoplaySpeed, current, goTo])

  const c = COLLECTION[current]
  const p = COLLECTION[(current - 1 + N) % N]
  const n = COLLECTION[(current + 1) % N]

  return (
    <section className="collection page" id="collection">
      <div className="collection-rail">
        <button className="collection-side left" onClick={prev} aria-label="ก่อนหน้า">
          <span className="label">
            <svg className="ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Prev
          </span>
          <div className="preview-wrap">
            <TeeSVG d={p} foilPalette={foilPalette} uid="prev" />
          </div>
        </button>

        <div className={`collection-feature${changing ? ' is-changing' : ''}`}>
          <div className="tee">
            <TeeSVG d={c} foilPalette={foilPalette} uid="main" />
          </div>
        </div>

        <button className="collection-side right" onClick={next} aria-label="ถัดไป">
          <span className="label">
            Next
            <svg className="ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </span>
          <div className="preview-wrap">
            <TeeSVG d={n} foilPalette={foilPalette} uid="next" />
          </div>
        </button>
      </div>

      <div className="collection-bottom">
        <div className="collection-title">GRIM FOR YOUR OWN</div>
        <div className="collection-counter">
          <span className="now">{c.id}</span>
          <span className="track" style={{ '--p': `${((current + 1) / N) * 100}%` }} />
          <span className="indices">
            {COLLECTION.map((item, i) => (
              <button
                key={item.id}
                className={i === current ? 'is-active' : ''}
                onClick={() => goTo(i)}
              >
                {item.id}
              </button>
            ))}
          </span>
        </div>
        <a className="collection-cta" href="#">
          เริ่มออกแบบ
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
          </svg>
        </a>
      </div>
    </section>
  )
}
