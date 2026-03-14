'use client';

import { useState } from 'react';

const slides = [
  {
    title: 'Wheel & Tyres',
    price: '₹31.32',
    description:
      'Performance Tyres Are High-Performance Racing Tyres Specifically Designed To Deliver Optimal Grip, Speed, And Durability Under Extreme Conditions.',
    image: '/bike-tyres.png',
    bg: 'linear-gradient(120deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  },
  {
    title: 'Suspension',
    price: '₹899.00',
    description:
      'Premium Gold-Anodized Shock Absorbers Built For Razor-Sharp Handling. Fully Adjustable Compression And Rebound For The Track.',
    image: '/suspension.png',
    bg: 'linear-gradient(120deg, #2c1e0b 0%, #4a3411 50%, #2b1d07 100%)',
  },
  {
    title: 'Brake System',
    price: '₹345.50',
    description:
      'High-Carbon Steel Drilled Brake Discs Teamed With Red Monoblock Calipers For Maximum Stopping Power And Heat Dissipation.',
    image: '/brake.png',
    bg: 'linear-gradient(120deg, #2b0b0b 0%, #4a1313 50%, #1c0606 100%)',
  },
  {
    title: 'Engine Block',
    price: '₹4,250.00',
    description:
      'Complete Forged Aluminum Engine Block With Titanium Internals. Built To Withstand Unimaginable Redline RPMs.',
    image: '/engine.png',
    bg: 'linear-gradient(120deg, #1c1c1c 0%, #2d2d2d 50%, #111111 100%)',
  },
  {
    title: 'Drive Chain',
    price: '₹129.99',
    description:
      'Heavy-Duty Premium Gold O-Ring Drive Chain. Maximum Tensile Strength Required For Superbike Torques Without Stretching.',
    image: '/chain.png',
    bg: 'linear-gradient(120deg, #1f1f0a 0%, #3d3b10 50%, #171505 100%)',
  },
];

export default function FeaturedProduct() {
  const [active, setActive] = useState(0);

  const slide = slides[active];

  return (
    <section style={{ width: '100%', padding: '0 0 48px 0', background: '#f9f9f9' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 clamp(24px, 6vw, 100px)' }}>

        {/* Banner */}
        <div
          className="mobile-feature-wrap"
          style={{
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            background: slide.bg,
            height: '420px',
            display: 'flex',
            alignItems: 'center',
            transition: 'background 0.5s ease',
          }}
        >
          {/* Blurred bike bg watermark */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url(/bikes/ezgif-frame-001.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.08,
            filter: 'blur(4px)',
            transition: 'opacity 0.5s ease',
          }} />

          {/* Left: Text content */}
          <div 
            className="mobile-feature-text-wrap"
            style={{
            position: 'relative', zIndex: 2,
            padding: 'clamp(32px, 5vw, 72px)',
            maxWidth: '520px',
          }}>
            <h2 
              key={`title-${active}`}
              style={{
              fontSize: 'clamp(28px, 4vw, 54px)',
              fontWeight: 900,
              color: '#ffffff',
              textTransform: 'uppercase',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              margin: '0 0 16px 0',
              fontFamily: 'Inter, sans-serif',
              animation: 'fadeInUp 0.5s ease forwards',
            }}>
              {slide.title}
            </h2>

            <p 
              key={`price-${active}`}
              style={{
              fontSize: 'clamp(36px, 5vw, 62px)',
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: 1,
              margin: '0 0 20px 0',
              fontFamily: 'Inter, sans-serif',
              animation: 'fadeInUp 0.5s ease 0.1s forwards',
              opacity: 0,
            }}>
              {slide.price}
            </p>

            <p 
              key={`desc-${active}`}
              className="mobile-feature-desc"
              style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.7,
              margin: '0 0 36px 0',
              fontFamily: 'Inter, sans-serif',
              maxWidth: '380px',
              animation: 'fadeInUp 0.5s ease 0.2s forwards',
              opacity: 0,
            }}>
              {slide.description}
            </p>

            <button
              style={{
                background: '#ffffff',
                color: '#0d0d1a',
                border: 'none',
                borderRadius: '100px',
                padding: '14px 36px',
                fontSize: '13px',
                fontWeight: 800,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                fontFamily: 'Inter, sans-serif',
                animation: 'fadeInUp 0.5s ease 0.3s forwards',
                opacity: 0,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
              }}
            >
              Shop Now
            </button>
          </div>

          {/* Right: Product Image */}
          <div 
            className="mobile-feature-img-wrap"
            style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '55%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            zIndex: 2,
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={`img-${active}`}
              src={slide.image}
              alt={slide.title}
              style={{
                height: '110%',
                width: 'auto',
                objectFit: 'contain',
                objectPosition: 'center',
                transform: slide.title === 'Wheel & Tyres' ? 'translateY(-5%)' : 'translateY(0)',
                filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.6))',
                animation: 'slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }}
            />
          </div>
        </div>

        {/* Carousel Dots */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginTop: '20px',
        }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? '28px' : '10px',
                height: '10px',
                borderRadius: '100px',
                border: 'none',
                background: i === active ? '#0d0d1a' : '#c9cdd4',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                padding: 0,
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>

      {/* Global styles for animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px) \${slide.title === 'Wheel & Tyres' ? 'translateY(-5%)' : 'translateY(0)'}; }
          to { opacity: 1; transform: translateX(0) \${slide.title === 'Wheel & Tyres' ? 'translateY(-5%)' : 'translateY(0)'}; }
        }
      `}} />
    </section>
  );
}
