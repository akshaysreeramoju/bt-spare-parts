'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  rating: number;
}

interface ProductScrollerProps {
  title: string;
  viewAllLink: string;
  viewAllText: string;
  products: Product[];
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.floor(rating);
        const half = !filled && star <= rating + 0.5 && star > Math.floor(rating);
        return (
          <svg
            key={star}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            style={{ flexShrink: 0 }}
          >
            {half ? (
              <>
                <defs>
                  <linearGradient id={`half-${star}`}>
                    <stop offset="50%" stopColor="#FACC15" />
                    <stop offset="50%" stopColor="#E5E7EB" />
                  </linearGradient>
                </defs>
                <polygon
                  points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                  fill={`url(#half-${star})`}
                  stroke="#FACC15"
                  strokeWidth="1"
                />
              </>
            ) : (
              <polygon
                points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                fill={filled ? '#FACC15' : '#E5E7EB'}
                stroke={filled ? '#FACC15' : '#E5E7EB'}
                strokeWidth="1"
              />
            )}
          </svg>
        );
      })}
    </div>
  );
}

export default function ProductScroller({ title, viewAllLink, viewAllText, products }: ProductScrollerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth / 2;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 500);
    }
  };

  return (
    <div className={`w-full max-w-[1440px] mx-auto px-[clamp(24px,6vw,100px)] py-16 ${inter.className}`}>
      <style>{`.ps-scroller::-webkit-scrollbar { display: none; }`}</style>
      {/* Header */}
      <div className="flex items-start justify-between mb-12">
        <div className="flex flex-col gap-3">
          <h2 className="text-[clamp(40px,5vw,56px)] font-bold text-[#141423] tracking-tight leading-none">
            {title}
          </h2>
          <a
            href={viewAllLink}
            className="text-base font-medium flex items-center gap-1 transition-colors duration-300 no-underline"
            style={{ color: '#6B7280', textDecoration: 'none' }}
          >
            {viewAllText} <span style={{ fontSize: '18px', lineHeight: 1 }}>↗</span>
          </a>
        </div>

        {/* Navigation Buttons - Top Right */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              border: '1.5px solid #D1D5DB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'white',
              cursor: canScrollLeft ? 'pointer' : 'not-allowed',
              opacity: canScrollLeft ? 1 : 0.35,
              transition: 'all 0.2s',
              color: '#374151',
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              border: '1.5px solid #D1D5DB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'white',
              cursor: canScrollRight ? 'pointer' : 'not-allowed',
              opacity: canScrollRight ? 1 : 0.35,
              transition: 'all 0.2s',
              color: '#374151',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Scroller Container */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="ps-scroller flex gap-6 snap-x snap-mandatory"
        style={{
          overflowX: 'auto',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        } as React.CSSProperties}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="flex-none snap-start group"
            style={{ width: 280 }}
          >
            {/* Card */}
            <div
              style={{
                background: '#F5F5F5',
                borderRadius: 24,
                padding: '24px 24px 20px 24px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'box-shadow 0.3s, transform 0.3s',
                minHeight: 340,
              }}
              className="hover:shadow-xl hover:-translate-y-1"
            >
              {/* Product Image */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1/1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                  overflow: 'hidden',
                }}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={220}
                  height={220}
                  style={{ objectFit: 'contain', transition: 'transform 0.4s' }}
                  className="group-hover:scale-105"
                />
              </div>

              {/* Star Rating */}
              <div style={{ marginBottom: 10 }}>
                <StarRating rating={product.rating} />
              </div>

              {/* Product Name */}
              <p style={{
                fontWeight: 700,
                fontSize: 15,
                color: '#111827',
                textAlign: 'center',
                marginBottom: 6,
              }}>
                {product.name}
              </p>

              {/* Price */}
              <p style={{
                fontWeight: 800,
                fontSize: 20,
                color: '#111827',
                textAlign: 'center',
                marginBottom: 8,
              }}>
                ₹{product.price}
              </p>

              {/* Shopping Bag Button - Bottom Right */}
              <button
                style={{
                  position: 'absolute',
                  bottom: 16,
                  right: 16,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'white',
                  border: '1px solid #E5E7EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                  transition: 'background 0.2s, color 0.2s',
                  color: '#6B7280',
                }}
              >
                <ShoppingBag size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
