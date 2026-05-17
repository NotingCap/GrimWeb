import { useEffect, useState } from 'react'

export function Header({ onMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 8)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="page">
        <nav className="nav">
          <a className="brand" href="#top" aria-label="GRIM">
            <img src="/assets/logo.svg" alt="GRIM" />
          </a>
          <div className="nav-menu" role="navigation">
            <a href="#top" className="is-active">หน้าแรก</a>
            <a href="#about">เกี่ยวกับเรา</a>
            <a href="#collection">คอลเลกชัน</a>
          </div>
          <a className="nav-cta" href="#collection">
            สั่งทำ
            <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
            </svg>
          </a>
          <button className="menu-toggle" onClick={onMenuOpen} aria-label="เปิดเมนู">
            <span />
          </button>
        </nav>
      </div>
    </header>
  )
}
