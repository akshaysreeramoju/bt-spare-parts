'use client';

import { useState, useEffect } from 'react';
import { Oswald } from 'next/font/google';
import PartAnimation from './PartAnimation';

const oswald = Oswald({ subsets: ['latin'], weight: ['700'] });

const slides = [
  {
    left: 'PERFORMANCE',
    right: 'TYRES',
    folder: '/tire',
  },
  {
    left: 'HEAVY DUTY',
    right: 'CHAIN',
    folder: '/chain',
  },
  {
    left: 'BRAKE',
    right: 'SYSTEM',
    folder: '/disk',
  },
  {
    left: 'ENGINE',
    right: 'BLOCK',
    folder: '/Engine',
  },
  {
    left: 'PRO',
    right: 'SUSPENSION',
    folder: '/shockob',
  },
];

export default function QualityBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="w-full bg-white py-16 relative z-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-[clamp(24px,6vw,100px)]">

        {/* Title Banner */}
        <div className="flex justify-center mb-6">
          <div className="bg-[#f8f9fa] py-4 px-12 md:px-20 -skew-x-[15deg] inline-block">
            <h2 className={`${oswald.className} skew-x-[15deg] m-0 text-[clamp(28px,5vw,54px)] font-bold text-[#141423] uppercase tracking-wide leading-none`}>
              Driven to Deliver Quality
            </h2>
          </div>
        </div>

        {/* Content Area: Centered Animation Flanked by Split Typography */}
        <div className="relative flex items-center justify-between min-h-[500px] mt-4 w-full mobile-quality-banner-wrap">
          
          {/* Left Side Label */}
          <div className="flex-1 flex justify-start items-center z-10 select-none mobile-quality-title-left">
            <h3 className={`${oswald.className} text-[clamp(40px,6vw,80px)] font-black text-[#141423] uppercase tracking-tighter leading-none mobile-quality-title-text`}>
              {slide.left}
            </h3>
          </div>

          {/* Center Animation */}
          <div className="flex-[1.5] flex items-center justify-center relative z-20 mobile-quality-anim-wrap">
            <div className="w-full max-w-[550px] aspect-square relative flex items-center justify-center">
              {slides.map((s, i) => (
                <PartAnimation
                  key={s.folder}
                  folder={s.folder}
                  isActive={i === active}
                />
              ))}
            </div>
          </div>

          {/* Right Side Label */}
          <div className="flex-1 flex justify-end items-center z-10 select-none text-right mobile-quality-title-right">
            <h3 className={`${oswald.className} text-[clamp(40px,6vw,80px)] font-black text-[#141423] uppercase tracking-tighter leading-none text-[#141423] mobile-quality-title-text`}>
              {slide.right}
            </h3>
          </div>

          {/* Background Label (Optional subtle shadow effect) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.03]">
             <h3 className={`${oswald.className} text-[clamp(60px,20vw,240px)] font-black text-gray-900 uppercase tracking-tighter leading-none select-none text-center mobile-quality-bg-text`}>
                {slide.right}
             </h3>
          </div>

        </div>



        {/* Carousel Indicators */}
        <div className="flex justify-center gap-3 mt-16">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1 transition-all duration-300 ${
                active === i ? 'w-12 bg-[#141423]' : 'w-4 bg-gray-200 hover:bg-gray-300'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


