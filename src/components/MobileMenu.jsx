export function MobileMenu({ open, onClose }) {
  return (
    <div className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
      <div className="top">
        <a className="brand" href="#top" onClick={onClose}>
          <img src="/assets/logo.svg" alt="GRIM" />
        </a>
        <button className="close" onClick={onClose} aria-label="ปิดเมนู">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M18 6 6 18" /><path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
      <ul>
        <li><a href="#top" onClick={onClose}>หน้าแรก</a></li>
        <li><a href="#about" onClick={onClose}>เกี่ยวกับเรา</a></li>
        <li><a href="#collection" onClick={onClose}>คอลเลกชัน</a></li>
      </ul>
      <a className="cta" href="#collection" onClick={onClose}>
        เริ่มออกแบบ
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
        </svg>
      </a>
    </div>
  )
}
