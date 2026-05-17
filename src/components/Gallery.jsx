export function Gallery() {
  return (
    <section className="gallery page" aria-label="ภาพจากสตูดิโอ">
      <article className="gallery-card">
        <div className="photo" aria-hidden="true">
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="400" height="300" fill="#1B2A4A" />
            <g opacity="0.85">
              <rect x="30" y="240" width="340" height="6" fill="#3a4a6e" />
              <line x1="60" y1="50" x2="60" y2="246" stroke="#3a4a6e" strokeWidth="2" />
              <line x1="340" y1="50" x2="340" y2="246" stroke="#3a4a6e" strokeWidth="2" />
              <line x1="60" y1="60" x2="340" y2="60" stroke="#3a4a6e" strokeWidth="2" />
            </g>
            <g transform="translate(110 75)">
              <path d="M 0 12 L 14 4 Q 30 16 46 4 L 60 12 L 80 22 L 70 40 L 60 36 L 60 130 Q 60 134 56 134 L 24 134 Q 20 134 20 130 L 20 36 L 10 40 L 0 22 Z" fill="#4a5878" />
            </g>
            <g transform="translate(200 75)">
              <path d="M 0 12 L 14 4 Q 30 16 46 4 L 60 12 L 80 22 L 70 40 L 60 36 L 60 130 Q 60 134 56 134 L 24 134 Q 20 134 20 130 L 20 36 L 10 40 L 0 22 Z" fill="#5a6a8a" />
              <rect x="28" y="60" width="24" height="24" fill="#1B2A4A" opacity="0.7" />
            </g>
            <g transform="translate(290 75)">
              <path d="M 0 12 L 14 4 Q 30 16 46 4 L 60 12 L 80 22 L 70 40 L 60 36 L 60 130 Q 60 134 56 134 L 24 134 Q 20 134 20 130 L 20 36 L 10 40 L 0 22 Z" fill="#3a4a6e" />
              <text x="40" y="100" fontFamily="Gill Sans" fontWeight="900" fontSize="14" fill="#C9960A" textAnchor="middle">G</text>
            </g>
            <path d="M 0 0 L 400 0 L 400 80 Q 200 140 0 80 Z" fill="#ffffff" opacity="0.05" />
          </svg>
        </div>
        <div className="caption"><span className="th">ในสตูดิโอ</span>IN THE STUDIO</div>
      </article>

      <article className="gallery-card">
        <div className="photo" aria-hidden="true">
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <defs>
              <linearGradient id="galFoil" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F9E08A" />
                <stop offset="0.5" stopColor="#C9960A" />
                <stop offset="1" stopColor="#9A6E08" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="#0f1830" />
            <g transform="translate(80 70)">
              <rect width="240" height="160" rx="2" fill="#2A3A5E" />
              <rect x="14" y="14" width="212" height="132" fill="#1B2A4A" opacity="0.4" />
              <g transform="translate(120 80)" textAnchor="middle">
                <text fontFamily="Gill Sans" fontWeight="900" fontSize="28" letterSpacing="3" fill="url(#galFoil)">GRIM</text>
                <text y="14" fontFamily="Gill Sans" fontWeight="500" fontSize="6" letterSpacing="2.4" fill="#F5F0E8" opacity="0.7">FOIL EDITION · NO. 042/200</text>
              </g>
            </g>
            <circle cx="320" cy="60" r="40" fill="url(#galFoil)" opacity="0.16" />
          </svg>
        </div>
        <div className="caption"><span className="th">รุ่นฟอยล์ลิมิเต็ด</span>FOIL EDITION · 200 NO.</div>
      </article>

      <article className="gallery-card">
        <div className="photo" aria-hidden="true">
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
            <rect width="400" height="300" fill="#1c2a48" />
            <rect x="0" y="200" width="400" height="100" fill="#0f1830" />
            <rect x="40" y="120" width="320" height="100" fill="#2A3A5E" opacity="0.7" />
            <g transform="translate(80 110)">
              <path d="M 0 12 L 24 0 Q 50 22 76 0 L 100 12 L 130 30 L 116 56 L 100 48 L 100 180 Q 100 184 96 184 L 34 184 Q 30 184 30 180 L 30 48 L 14 56 L 0 30 Z" fill="#F5F0E8" opacity="0.92" />
              <rect x="44" y="80" width="44" height="50" fill="#1B2A4A" />
            </g>
            <rect x="280" y="40" width="14" height="120" fill="#3a4a6e" />
            <rect x="240" y="40" width="100" height="20" fill="#3a4a6e" />
            <circle cx="290" cy="50" r="6" fill="#C9960A" />
            <text x="380" y="280" fontFamily="Gill Sans" fontWeight="500" fontSize="9" letterSpacing="2" fill="#F5F0E8" opacity="0.5" textAnchor="end">HAND-PRINTED</text>
          </svg>
        </div>
        <div className="caption"><span className="th">งานสั่งทำของลูกค้า</span>CUSTOM ORDERS</div>
      </article>
    </section>
  )
}
