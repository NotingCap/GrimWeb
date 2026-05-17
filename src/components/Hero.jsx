export function Hero({ heroSub }) {
  return (
    <section className="hero page" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="bg-grain" />
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-orb orb-3" />
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="swirl1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ECE6DA" stopOpacity="0.6" />
              <stop offset="1" stopColor="#F5F0E8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="swirl2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E3DBC9" stopOpacity="0.55" />
              <stop offset="1" stopColor="#F5F0E8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="foilStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#C9960A" stopOpacity="0" />
              <stop offset="0.5" stopColor="#C9960A" stopOpacity="0.45" />
              <stop offset="1" stopColor="#C9960A" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path fill="url(#swirl1)">
            <animate attributeName="d" dur="14s" repeatCount="indefinite"
              values="M-100 120 C 200 220, 480 60, 720 240 S 1200 280, 1400 160 L 1400 -40 L -100 -40 Z;M-100 160 C 240 120, 460 220, 720 180 S 1180 220, 1400 200 L 1400 -40 L -100 -40 Z;M-100 100 C 220 260, 500 80, 740 220 S 1220 240, 1400 140 L 1400 -40 L -100 -40 Z;M-100 120 C 200 220, 480 60, 720 240 S 1200 280, 1400 160 L 1400 -40 L -100 -40 Z" />
          </path>

          <path fill="url(#swirl2)">
            <animate attributeName="d" dur="18s" repeatCount="indefinite"
              values="M-100 520 C 240 360, 560 580, 820 460 S 1180 380, 1400 520 L 1400 800 L -100 800 Z;M-100 480 C 260 540, 540 400, 800 520 S 1200 460, 1400 480 L 1400 800 L -100 800 Z;M-100 540 C 220 380, 580 600, 840 440 S 1160 420, 1400 540 L 1400 800 L -100 800 Z;M-100 520 C 240 360, 560 580, 820 460 S 1180 380, 1400 520 L 1400 800 L -100 800 Z" />
          </path>

          <path stroke="#1B2A4A" strokeOpacity="0.05" strokeWidth="1.2" fill="none">
            <animate attributeName="d" dur="12s" repeatCount="indefinite"
              values="M-40 380 Q 320 240 640 360 T 1320 320;M-40 360 Q 340 280 660 340 T 1320 360;M-40 400 Q 300 220 620 380 T 1320 300;M-40 380 Q 320 240 640 360 T 1320 320" />
          </path>
          <path stroke="#1B2A4A" strokeOpacity="0.05" strokeWidth="1.2" fill="none">
            <animate attributeName="d" dur="16s" repeatCount="indefinite"
              values="M-40 430 Q 340 300 660 420 T 1320 380;M-40 410 Q 360 340 680 400 T 1320 420;M-40 450 Q 320 280 640 440 T 1320 360;M-40 430 Q 340 300 660 420 T 1320 380" />
          </path>

          <path stroke="url(#foilStroke)" strokeWidth="1.2" fill="none" className="foil-sweep">
            <animate attributeName="d" dur="20s" repeatCount="indefinite"
              values="M-100 280 Q 320 200 640 300 T 1380 260;M-100 320 Q 340 240 660 280 T 1380 300;M-100 260 Q 320 180 640 320 T 1380 240;M-100 280 Q 320 200 640 300 T 1380 260" />
          </path>
        </svg>
      </div>

      <div className="hero-eyebrow">
        <span className="line" />
        <span>Printed in Bangkok · Est. 2024</span>
      </div>

      <h1 className="wordmark" aria-label="GRIM">
        <img src="/assets/logo-nobg.svg" alt="GRIM" />
      </h1>

      <div className="hero-stage">
        <div className="hero-tee">
          <img src="/assets/hero-tshirt.png" alt="GRIM t-shirt &amp; tote" />
        </div>
      </div>

      <div className="hero-meta">
        <div className="hero-tagline">
          WEAR IT YOUR WAY · ใส่ได้ทุกวัน
          {heroSub && <span className="en">{heroSub}</span>}
          อัปโหลดงานของคุณ เลือกผ้าและไซส์ที่ใช่ ดูตัวอย่างได้ทันที
        </div>
        <div className="hero-pager" aria-hidden="true">
          <span className="now" />
          <span className="bar" />
          <span />
        </div>
        <div className="socials" aria-label="ช่องทางติดตาม">
          <a href="#" aria-label="LINE">
            <img src="/assets/line.svg" alt="LINE" width="22" height="21" />
          </a>
        </div>
      </div>
    </section>
  )
}
