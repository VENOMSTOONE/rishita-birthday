import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Sparkle = ({ delay, x, y }) => (
  <motion.div
    initial={{ scale: 0, opacity: 0 }}
    animate={{
      scale: [0, 1.2, 0],
      opacity: [0, 1, 0],
      x: [0, x],
      y: [0, y]
    }}
    transition={{
      duration: 1.5,
      repeat: Infinity,
      delay: delay,
      ease: "easeOut"
    }}
    className="absolute w-2 h-2 rounded-full bg-amber-300 pointer-events-none"
    style={{ left: '50%', top: '50%' }}
  />
);

export default function GoldenKey({ onClick, label = "Click to proceed", autoScroll = true }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!autoScroll) return;
    const timer = setTimeout(() => {
      if (containerRef.current) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [autoScroll]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center my-8 select-none z-50 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <motion.div
        initial={{ rotate: -45, scale: 0.8, opacity: 0 }}
        animate={{ rotate: -45, scale: [1, 1.05, 1], opacity: 1 }}
        transition={{
          rotate: { duration: 0 },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.5 }
        }}
        className="relative"
        whileHover={{ scale: 1.15, rotate: -35 }} // Hover keeps it diagonal
        whileTap={{ scale: 0.95, rotate: -50 }}
      >
        <div className="absolute inset-0 bg-yellow-300 rounded-full blur-xl opacity-35 animate-pulse"></div>

        <Sparkle delay={0} x={45} y={-45} />
        <Sparkle delay={0.3} x={-50} y={-40} />
        <Sparkle delay={0.6} x={55} y={35} />
        <Sparkle delay={0.9} x={-45} y={50} />
        <Sparkle delay={1.2} x={0} y={-60} />
        <Sparkle delay={1.5} x={0} y={65} />

        <svg
          width="85"
          height="85"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="filter drop-shadow-[0_6px_12px_rgba(217,119,6,0.6)]"
        >
          <circle cx="50" cy="30" r="18" stroke="url(#goldGradient)" strokeWidth="6" />
          <circle cx="50" cy="30" r="10" stroke="url(#goldGradient)" strokeWidth="3" opacity="0.7" />
          <path d="M50 35 C48 31 44 31 44 34 C44 38 50 41 50 41 C50 41 56 38 56 34 C56 31 52 31 50 35 Z" fill="url(#goldGradient)" opacity="0.85" />
          <path d="M50 48 V85" stroke="url(#goldGradient)" strokeWidth="7" strokeLinecap="round" />
          <path d="M50 70 H65 V76 H50" stroke="url(#goldGradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 78 H60 V84 H50" stroke="url(#goldGradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="55" r="2.5" fill="#FFFFFF" />
          <circle cx="50" cy="30" r="2" fill="#FFFFFF" />
          <defs>
            <linearGradient id="goldGradient" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="30%" stopColor="#F5B041" />
              <stop offset="70%" stopColor="#D4AC0D" />
              <stop offset="100%" stopColor="#7E5109" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        className="mt-4 text-amber-600 font-medium tracking-widest text-xs uppercase animate-pulse text-center select-none"
      >
        {label}
      </motion.p>
    </div>
  );
}
