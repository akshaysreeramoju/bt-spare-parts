import BikeAnimation from './BikeAnimation';

export default function Hero() {
  return (
    <section
      className="mobile-hero-section"
      style={{
        position: 'relative',
        width: '100%',
        height: 'calc(100vh - 72px)',
        marginTop: '72px',
        background: '#ffffff',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Left: Giant Typography */}
      <div
        className="mobile-hero-text-wrap"
        style={{
          position: 'relative',
          zIndex: 10,
          paddingLeft: 'clamp(24px, 6vw, 100px)',
          userSelect: 'none',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {(['SPARE', 'PARTS', 'BIKES'] as const).map((word, i) => {
          const labels = ['GENUINE', 'QUALITY', 'SERVICE'];
          const isLast = i === 2;
          return (
            <div
              key={word}
              className="mobile-hero-word-row"
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                marginBottom: isLast ? 0 : 'clamp(-16px, -2vw, -32px)',
                zIndex: i,
              }}
            >
              <h1
                className="mobile-hero-h1"
                style={{
                  fontSize: 'clamp(70px, 11vw, 170px)',
                  fontWeight: 900,
                  lineHeight: 0.86,
                  letterSpacing: '-0.04em',
                  color: '#0d0d1a',
                  textTransform: 'uppercase',
                  margin: 0,
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {word}
              </h1>
              <span
                style={{
                  position: 'absolute',
                  left: '100%',
                  top: '50%',
                  transform: 'translateX(14px) translateY(-50%) rotate(-90deg)',
                  transformOrigin: 'center',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.22em',
                  color: i === 2 ? '#6b7280' : '#9ca3af',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {labels[i]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Right: Bike Animation — fills right ~65%, overflows right edge */}
      <div
        className="mobile-hero-bike-wrap"
        style={{
          position: 'absolute',
          right: '-4%',
          top: '0',
          width: '65%',
          height: '100%',
        }}
      >
        <BikeAnimation />
      </div>
    </section>
  );
}
