'use client';

const categories = [
  {
    label: 'Performance Parts',
    icon: (
      <svg width="50" height="44" viewBox="0 0 80 56" fill="none" stroke="#b0b8c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 36c0-10 8-20 20-22"/>
        <path d="M30 14c6-1 12 0 17 3"/>
        <path d="M47 17c8 5 13 14 13 23"/>
        <path d="M10 36h60"/>
        <path d="M28 36V24"/>
        <path d="M40 36V20"/>
        <path d="M52 36V28"/>
        <circle cx="40" cy="14" r="3"/>
        <path d="M40 11V6"/>
        <path d="M36 7h8"/>
      </svg>
    ),
  },
  {
    label: 'Brake System',
    icon: (
      <svg width="50" height="44" viewBox="0 0 80 56" fill="none" stroke="#b0b8c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="40" cy="28" r="20"/>
        <circle cx="40" cy="28" r="10"/>
        <circle cx="40" cy="28" r="3"/>
        <path d="M40 8v8M40 40v8M20 28h8M52 28h8"/>
        <path d="M26 14l5.6 5.6M48.4 36.4L54 42M26 42l5.6-5.6M48.4 19.6L54 14"/>
      </svg>
    ),
  },
  {
    label: 'Helmets',
    icon: (
      <svg width="44" height="48" viewBox="0 0 70 60" fill="none" stroke="#b0b8c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 32C12 18 22 8 35 8s23 10 23 24v8a4 4 0 01-4 4H16a4 4 0 01-4-4v-8z"/>
        <path d="M12 34h56"/>
        <path d="M20 44v4a2 2 0 002 2h26a2 2 0 002-2v-4"/>
        <path d="M27 34v-8"/>
        <path d="M43 34v-8"/>
        <ellipse cx="35" cy="24" rx="8" ry="4"/>
      </svg>
    ),
  },
  {
    label: 'Luggage',
    icon: (
      <svg width="50" height="44" viewBox="0 0 80 56" fill="none" stroke="#b0b8c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="18" width="26" height="22" rx="3"/>
        <rect x="46" y="18" width="26" height="22" rx="3"/>
        <path d="M34 28h12"/>
        <path d="M14 18v-4a4 4 0 014-4h8a4 4 0 014 4v4"/>
        <path d="M50 18v-4a4 4 0 014-4h8a4 4 0 014 4v4"/>
        <path d="M8 29h26M46 29h26"/>
        <circle cx="21" cy="42" r="2.5"/>
        <circle cx="59" cy="42" r="2.5"/>
      </svg>
    ),
  },
  {
    label: 'Lights & Electronics',
    icon: (
      <svg width="50" height="44" viewBox="0 0 80 56" fill="none" stroke="#b0b8c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 8h20l8 14H22L30 8z"/>
        <rect x="22" y="22" width="36" height="14" rx="2"/>
        <path d="M30 36v8M50 36v8"/>
        <path d="M26 44h28"/>
        <circle cx="34" cy="29" r="3"/>
        <circle cx="46" cy="29" r="3"/>
        <path d="M12 22l10 7M68 22l-10 7"/>
      </svg>
    ),
  },
  {
    label: 'Rider Protection',
    icon: (
      <svg width="44" height="50" viewBox="0 0 66 62" fill="none" stroke="#b0b8c8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 14c5-4 12-6 23-6s18 2 23 6v20c0 12-10 22-23 26C20 56 10 46 10 34V14z"/>
        <path d="M23 32l7 7 13-14"/>
        <path d="M10 14h46"/>
      </svg>
    ),
  },
];

export default function CategoryCards() {
  return (
    <section className="w-full bg-white border-t border-[#f3f4f6] py-7">
      <div className="max-w-[1440px] mx-auto px-[clamp(24px,6vw,100px)]">
        <div className="mobile-category-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '14px' }}>
          {categories.map((cat) => (
            <button
              key={cat.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                borderRadius: '18px',
                border: '1.5px solid #e9edf2',
                background: '#ffffff',
                padding: '24px 12px',
                cursor: 'pointer',
                transition: 'box-shadow 0.2s, transform 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.boxShadow = '0 8px 32px rgba(0,0,0,0.10)';
                el.style.transform = 'translateY(-2px)';
                el.style.borderColor = '#d1d5db';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.boxShadow = 'none';
                el.style.transform = 'translateY(0)';
                el.style.borderColor = '#e9edf2';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cat.icon}
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#0d0d1a', textAlign: 'center', lineHeight: 1.3 }}>
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
