import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BrandMark } from './BrandLogo';

interface IntroVidroProps {
  onComplete: () => void;
}

/**
 * 7-stage liquid glass refraction & chromatic dispersion intro sequence.
 * Reproduces the 53-intro-vidro-componente keyframe progression:
 *  1. Round magnifying droplet over monogram center
 *  2-3. Expanding squircle lens with cyan/amber chromatic dispersion
 *  4-5. Crisp beveled glass tile settling around the normalized monogram
 *  6-7. Glass dissolves, leaving the sharp green monogram before revealing store
 */
export const IntroVidro: React.FC<IntroVidroProps> = ({ onComplete }) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdTime = prefersReduced ? 450 : 2150;
    const exitTime = prefersReduced ? 750 : 2550;

    const t1 = window.setTimeout(() => setFadingOut(true), holdTime);
    const t2 = window.setTimeout(() => onComplete(), exitTime);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  const times = [0, 0.16, 0.34, 0.54, 0.72, 0.88, 1];
  const duration = 1.95;

  return (
    <motion.div
      aria-label="Mateus Imports"
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOut ? 0 : 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#ECECEB] select-none pointer-events-auto"
    >
      <div className="relative flex items-center justify-center w-44 h-44">
        {/* Soft outer pillow shadow around the glass tile (frames 2-5) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.55 }}
          animate={{
            opacity: [0, 0.5, 0.75, 0.6, 0.35, 0, 0],
            scale: [0.55, 0.88, 1.06, 1.06, 1.06, 1.08, 1.08],
          }}
          transition={{ duration, times, ease: 'easeInOut' }}
          className="absolute w-28 h-28 rounded-[28px] bg-white/75 shadow-[0_14px_38px_rgba(0,0,0,0.08)] pointer-events-none"
        />

        {/* Glass Lens Container (round droplet -> squircle -> clear glass tile) */}
        <motion.div
          initial={{ scale: 0.52, borderRadius: '52px' }}
          animate={{
            scale: [0.52, 0.78, 0.96, 1, 1, 1, 1],
            borderRadius: [
              '52px',
              '28px',
              '25px',
              '22px',
              '22px',
              '22px',
              '22px',
            ],
          }}
          transition={{ duration, times, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[104px] h-[104px] flex items-center justify-center overflow-hidden"
        >
          {/* Glass surface & inner specular bevel (dissolves at frame 6) */}
          <motion.div
            initial={{ opacity: 0.95 }}
            animate={{
              opacity: [0.95, 1, 1, 0.95, 0.65, 0, 0],
            }}
            transition={{ duration, times, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/80 via-white/30 to-white/65 backdrop-blur-[2px] shadow-[inset_0_2px_5px_rgba(255,255,255,0.95),inset_0_-2px_6px_rgba(0,0,0,0.08),0_4px_18px_rgba(0,0,0,0.07)] border border-white/85"
          />

          {/* Cyan & Amber Chromatic Rim Dispersion (peaks in frames 2-4) */}
          <motion.div
            initial={{ opacity: 0.25 }}
            animate={{
              opacity: [0.25, 1, 1, 0.9, 0.35, 0, 0],
            }}
            transition={{ duration, times, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-[inherit] pointer-events-none z-20"
            style={{
              boxShadow:
                'inset 3px 3px 6px rgba(56, 189, 248, 0.78), inset -3px -3px 7px rgba(217, 119, 6, 0.75), inset 0 0 0 1.5px rgba(255,255,255,0.65)',
            }}
          />

          {/* Cyan Chromatic Ghost Layer (refracted monogram edge) */}
          <motion.div
            initial={{ scale: 3.1, x: -3, y: 8, opacity: 0.35 }}
            animate={{
              scale: [3.1, 2.05, 1.42, 0.72, 0.56, 0.54, 0.54],
              x: [-3, -4, -3, -1.5, -0.5, 0, 0],
              y: [8, 5, 2, -0.5, 0, 0, 0],
              opacity: [0.35, 0.65, 0.55, 0.35, 0.12, 0, 0],
            }}
            transition={{ duration, times, ease: [0.22, 1, 0.36, 1] }}
            className="absolute flex items-center justify-center pointer-events-none blur-[1.4px]"
          >
            <BrandMark className="w-16 h-16" color="#0284C7" />
          </motion.div>

          {/* Warm Amber/Gold Chromatic Ghost Layer */}
          <motion.div
            initial={{ scale: 3.15, x: 3, y: 10, opacity: 0.35 }}
            animate={{
              scale: [3.15, 2.1, 1.46, 0.72, 0.56, 0.54, 0.54],
              x: [3, 4, 3, 1.5, 0.5, 0, 0],
              y: [10, 6, 3, 0.5, 0, 0, 0],
              opacity: [0.35, 0.75, 0.7, 0.35, 0.12, 0, 0],
            }}
            transition={{ duration, times, ease: [0.22, 1, 0.36, 1] }}
            className="absolute flex items-center justify-center pointer-events-none blur-[1.6px]"
          >
            <BrandMark className="w-16 h-16" color="#D97706" />
          </motion.div>

          {/* Soft Refractive Green Magnification Halo (frames 1-3) */}
          <motion.div
            initial={{ scale: 3.05, y: 9, opacity: 0.9 }}
            animate={{
              scale: [3.05, 1.98, 1.38, 0.66, 0.55, 0.54, 0.54],
              y: [9, 5, 2, 0, 0, 0, 0],
              opacity: [0.9, 0.9, 0.75, 0.2, 0, 0, 0],
            }}
            transition={{ duration, times, ease: [0.22, 1, 0.36, 1] }}
            className="absolute flex items-center justify-center pointer-events-none blur-[1px]"
          >
            <BrandMark className="w-16 h-16" color="#0B5322" />
          </motion.div>

          {/* Crisp Core Mateus Imports Monogram */}
          <motion.div
            initial={{ scale: 2.95, y: 9, opacity: 0.95 }}
            animate={{
              scale: [2.95, 1.9, 1.32, 0.62, 0.56, 0.54, 0.54],
              y: [9, 4, 1.5, 0, 0, 0, 0],
              opacity: [0.95, 0.94, 0.97, 1, 1, 1, 1],
            }}
            transition={{ duration, times, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-center"
          >
            <BrandMark className="w-16 h-16" color="#0E4D28" />
          </motion.div>

          {/* Diagonal Specular Glass Glint */}
          <motion.div
            initial={{ opacity: 0.55, x: -28 }}
            animate={{
              opacity: [0.55, 0.75, 0.65, 0.4, 0.15, 0, 0],
              x: [-24, -10, 6, 18, 28, 36, 36],
            }}
            transition={{ duration, times, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-7 rotate-[25deg] bg-gradient-to-r from-transparent via-white/75 to-transparent pointer-events-none z-20"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
