import React, { forwardRef, useEffect, useRef, useImperativeHandle } from 'react';

export interface WheelCanvasHandle {
  setFrame: (index: number) => void;
}

export const WheelCanvas = forwardRef<WheelCanvasHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameCount = 192;

  useEffect(() => {
    // Preload images
    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = `/frames/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
        imagesRef.current[i - 1] = img;
      }
    };

    preloadImages();

    // Initial draw
    const img = new Image();
    img.src = '/frames/ezgif-frame-001.jpg';
    img.onload = () => {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height);
        }
      }
    };
  }, []);

  useImperativeHandle(ref, () => ({
    setFrame: (index: number) => {
      const img = imagesRef.current[index];
      if (img && canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
          ctx.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height);
        }
      }
    },
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center overflow-hidden bg-black">
      <canvas
        ref={canvasRef}
        width={1920}
        height={1080}
        className="w-full h-full object-cover opacity-60"
      />
    </div>
  );
});

WheelCanvas.displayName = 'WheelCanvas';
