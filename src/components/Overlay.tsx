"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // Section 1 (Intro Name): 0% to 25%
  const opacity1 = useTransform(progress, [0, 0.05, 0.15, 0.25], [0, 1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.2], [30, -30]);

  // Section 2 (Now first text): 25% to 55%
  const opacity2 = useTransform(progress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.25, 0.5], [50, -50]);

  // Section 3 (Now second text): 55% to 90%
  const opacity3 = useTransform(progress, [0.55, 0.65, 0.8, 0.95], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.55, 0.85], [50, -50]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Section 1: Intro Name */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-32 px-10 text-center"
      >
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white uppercase mb-4">
          Anurag Kumar <span className="text-white/30 font-light">Prajapati</span>
        </h1>
        <div className="h-[1px] w-48 bg-white/20 mb-6" />
        <p className="text-white/50 text-sm md:text-base tracking-[0.4em] uppercase font-light">
          Full Stack Developer & AI Engineer
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-end justify-center px-10 md:px-32 lg:px-48 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6 max-w-2xl text-white">
          I build digital experiences.
        </h2>
        <div className="h-[1px] w-24 bg-white/30 mb-6 ml-auto" />
        <p className="text-white/70 text-lg md:text-xl font-light max-w-md ml-auto">
          Specializing in React, Next.js, and complex interactive animations that feel alive.
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-start justify-center px-10 md:px-32 lg:px-48"
      >
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6 max-w-2xl text-white whitespace-pre-line">
          {"Bridging design and\nengineering."}
        </h2>
        <div className="h-[1px] w-24 bg-white/30 mb-6" />
        <p className="text-white/70 text-lg md:text-xl font-light max-w-md">
          Every pixel considered. Every interaction engineered for maximum impact and performance.
        </p>
      </motion.div>
    </div>
  );
}
