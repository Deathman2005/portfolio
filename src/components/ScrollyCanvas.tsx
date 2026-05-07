"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 75;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Map scroll progress to image sequence
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(2, "0");
      img.src = `/sequence/frame_${frameNum}_delay-0.067s.png`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const drawImage = (index: number) => {
    if (!canvasRef.current || !images[index]) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];

    // Ensure actual canvas pixel dimensions match window
    const dpr = window.devicePixelRatio || 1;
    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    // Only resize canvas if window size changed (optimization)
    if (canvas.width !== winWidth * dpr || canvas.height !== winHeight * dpr) {
      canvas.width = winWidth * dpr;
      canvas.height = winHeight * dpr;
      ctx.scale(dpr, dpr);
    }

    // Object-fit: cover logic
    const scale = Math.max(winWidth / img.width, winHeight / img.height);
    const x = winWidth / 2 - (img.width / 2) * scale;
    const y = winHeight / 2 - (img.height / 2) * scale;

    ctx.clearRect(0, 0, winWidth, winHeight);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (loaded) {
      drawImage(Math.round(latest));
    }
  });

  // Initial draw & resize handler
  useEffect(() => {
    if (loaded) {
      drawImage(Math.round(frameIndex.get()));
      
      const handleResize = () => {
        drawImage(Math.round(frameIndex.get()));
      };
      
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [loaded]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#0a0a0a]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Loading State */}
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a] z-50">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              <p className="text-white/50 text-sm tracking-widest uppercase">Loading assets</p>
            </div>
          </div>
        )}
        
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 block w-full h-full"
          style={{ width: "100%", height: "100%" }}
        />
        
        {/* Overlay Parallax Text */}
        <Overlay progress={scrollYProgress} />
      </div>
    </div>
  );
}
