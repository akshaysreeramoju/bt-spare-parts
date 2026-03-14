'use client';

import { useEffect, useRef, useState } from 'react';

interface PartAnimationProps {
  folder: string;
  isActive: boolean;
}

const FRAME_COUNT = 40;

export default function PartAnimation({ folder, isActive }: PartAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const isHoveringRef = useRef(false);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);

  // Preload frames for the specific folder
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const padded = String(i).padStart(3, '0');
      img.src = `${folder}/ezgif-frame-${padded}.jpg`;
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
  }, [folder]);

  // Run animation when loaded and active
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
    
    const logW = canvas.width / dpr;
    const logH = canvas.height / dpr;

    const drawFrame = (frameIdx: number) => {
      const img = imagesRef.current[Math.round(frameIdx)];
      if (!img) return;
      ctx.clearRect(0, 0, logW, logH);

      // Handle transparent mix-blend via canvas if needed, 
      // but here we rely on the CSS mix-blend-multiply
      const scale = Math.min(logW / img.naturalWidth, logH / img.naturalHeight);
      const x = (logW - img.naturalWidth * scale) / 2;
      const y = (logH - img.naturalHeight * scale) / 2;
      ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
    };

    drawFrame(0);

    const SPEED = 1.5;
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
  }, [isLoaded, isActive]);

  return (
    <div
      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 cursor-pointer lg:cursor-crosshair ${
        isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}
      onMouseEnter={() => { isHoveringRef.current = true; }}
      onMouseLeave={() => { isHoveringRef.current = false; }}
      onClick={() => { isHoveringRef.current = !isHoveringRef.current; }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-[#141423] rounded-full animate-spin" />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain mix-blend-multiply transition-opacity duration-700"
        style={{ 
          opacity: isLoaded ? 1 : 0,
          filter: 'contrast(1.1) brightness(1.05)',
          WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 80%)',
          maskImage: 'radial-gradient(circle, black 40%, transparent 80%)'
        }}
      />
    </div>
  );
}
