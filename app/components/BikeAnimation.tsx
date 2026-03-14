'use client';

import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 40;

export default function BikeAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const isHoveringRef = useRef(false);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);

  // Preload all 40 frames
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const padded = String(i).padStart(3, '0');
      img.src = `/bikes/ezgif-frame-${padded}.jpg`;
      const index = i - 1;
      img.onload = () => {
        images[index] = img;
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = images;
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = images;
          setIsLoaded(true);
        }
      };
    }

    return () => { cancelAnimationFrame(rafRef.current); };
  }, []);

  // Run animation after images loaded
  useEffect(() => {
    if (!isLoaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const firstImg = imagesRef.current[0];

    // Set canvas resolution
    canvas.width = (firstImg?.naturalWidth || 1200) * dpr;
    canvas.height = (firstImg?.naturalHeight || 800) * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const logW = canvas.width / dpr;
    const logH = canvas.height / dpr;

    const drawFrame = (frameIdx: number) => {
      const img = imagesRef.current[Math.round(frameIdx)];
      if (!img) return;
      ctx.clearRect(0, 0, logW, logH);

      // Scale to fill (like object-fit: contain with slight zoom)
      const scale = Math.min(logW / img.naturalWidth, logH / img.naturalHeight) * 1.05;
      const x = (logW - img.naturalWidth * scale) / 2;
      const y = (logH - img.naturalHeight * scale) / 2;
      ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
    };

    drawFrame(0);

    const SPEED = 1.4;
    const loop = () => {
      const target = isHoveringRef.current ? FRAME_COUNT - 1 : 0;
      let updated = false;

      if (currentFrameRef.current < target) {
        currentFrameRef.current = Math.min(currentFrameRef.current + SPEED, target);
        updated = true;
      } else if (currentFrameRef.current > target) {
        currentFrameRef.current = Math.max(currentFrameRef.current - SPEED, target);
        updated = true;
      }

      if (updated) drawFrame(currentFrameRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isLoaded]);

  return (
    <div
      className="relative w-full h-full cursor-pointer lg:cursor-crosshair select-none"
      onMouseEnter={() => { isHoveringRef.current = true; }}
      onMouseLeave={() => { isHoveringRef.current = false; }}
      onClick={() => { isHoveringRef.current = !isHoveringRef.current; }}
    >
      {/* Loading state */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[12px] font-semibold tracking-[0.2em] text-[#9ca3af] uppercase animate-pulse">
            Loading...
          </span>
        </div>
      )}

      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain transition-opacity duration-600 ease-in-out"
        style={{
          opacity: isLoaded ? 1 : 0,
        }}
      />

      {/* Hover/Tap hint */}
      {isLoaded && (
        <>
          <div className="hidden lg:block absolute bottom-[16px] right-[20px] text-[10px] font-semibold tracking-[0.2em] text-[#9ca3af] uppercase pointer-events-none opacity-70">
            Hover to reveal internals
          </div>
          <div className="block lg:hidden absolute bottom-[16px] right-1/2 translate-x-1/2 text-[10px] font-semibold tracking-[0.2em] text-[#9ca3af] uppercase pointer-events-none opacity-70">
            Tap to reveal internals
          </div>
        </>
      )}
    </div>
  );
}
