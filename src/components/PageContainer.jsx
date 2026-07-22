import React from 'react';
import { motion } from 'framer-motion';
import AmbientEasterEgg from './AmbientEasterEgg';

// Subtle glowing orbs for dark ambient vibes
const AmbientLightOrbs = ({ count = 3 }) => {
  const orbs = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 200 + 150,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 20,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.15 + 0.05
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 mix-blend-screen">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-[80px]"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            opacity: orb.opacity,
            background: `radial-gradient(circle, rgba(234,179,8,1) 0%, rgba(139,92,246,0) 70%)`
          }}
          animate={{
            x: [`${Math.random() * 20 - 10}%`, `${Math.random() * -20 + 10}%`, `${Math.random() * 20 - 10}%`],
            y: [`${Math.random() * 20 - 10}%`, `${Math.random() * 20 - 10}%`, `${Math.random() * -20 + 10}%`],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

// Dark ambient backgrounds mapped by page types
const getBackgroundStyles = (theme) => {
  switch (theme) {
    case 'home': return { bg: "bg-gradient-to-br from-[#0B0C10] via-[#151821] to-[#0D1117]", border: "border-gray-800", starsColor: "text-amber-500/30", shadow: "shadow-black/80", orbs: 3 };
    case 'birthday': return { bg: "bg-gradient-to-tr from-[#1A0B12] via-[#10071C] to-[#0D1117]", border: "border-pink-900/40", starsColor: "text-pink-600/30", shadow: "shadow-black/80", orbs: 4 };
    case 'music': return { bg: "bg-gradient-to-b from-[#0F0C09] via-[#1A1412] to-[#0A0807]", border: "border-amber-900/30", starsColor: "text-amber-700/20", shadow: "shadow-black/90", orbs: 2 };
    case 'memories': return { bg: "bg-gradient-to-br from-[#121110] via-[#1C1816] to-[#0F0D0C]", border: "border-stone-800", starsColor: "text-stone-600/30", shadow: "shadow-black/70", orbs: 2 };
    case 'letter': return { bg: "bg-gradient-to-br from-[#0D1017] via-[#121721] to-[#080B10]", border: "border-blue-900/30", starsColor: "text-blue-500/20", shadow: "shadow-black/80", orbs: 3 };
    case 'coupon': return { bg: "bg-gradient-to-tr from-[#0F0B1E] via-[#130E26] to-[#07050F]", border: "border-purple-900/40", starsColor: "text-purple-400/20", shadow: "shadow-black/90", orbs: 3 };
    default: return { bg: "bg-gradient-to-b from-[#0B0C10] via-[#11131A] to-[#080A0E]", border: "border-gray-800", starsColor: "text-gray-600/30", shadow: "shadow-black/80", orbs: 3 };
  }
};

// Cinematic ambient transitions
const variants = {
  cinematicFade: {
    initial: { opacity: 0, scale: 0.98, filter: "blur(10px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { opacity: 0, scale: 1.02, filter: "blur(10px)" }
  },
  slowDrift: {
    initial: { y: 20, opacity: 0, filter: "blur(5px)" },
    animate: { y: 0, opacity: 1, filter: "blur(0px)" },
    exit: { y: -20, opacity: 0, filter: "blur(5px)" }
  },
  mysticReveal: {
    initial: { opacity: 0, rotateX: 10, filter: "blur(8px)" },
    animate: { opacity: 1, rotateX: 0, filter: "blur(0px)" },
    exit: { opacity: 0, rotateX: -10, filter: "blur(8px)" }
  }
};

export default function PageContainer({ children, className = "", theme = "default", animationType = "cinematicFade" }) {
  const styles = getBackgroundStyles(theme);
  const selectedVariant = variants[animationType] || variants.cinematicFade;

  // Configure subtle Easter Eggs per page theme
  const getAmbientEggParameters = () => {
    switch(theme) {
      case 'home': return { icon: '★', msg: 'Made specially for my favorite person.', pos: 'top-8 left-8 text-amber-500/30' };
      case 'birthday': return { icon: '♥', msg: 'You have no idea how much I love you!', pos: 'top-10 right-8 text-pink-700/40' };
      case 'music': return { icon: '♫', msg: 'Just for you, a melody for the soul.', pos: 'bottom-16 left-8 text-amber-600/30' };
      case 'memories': return { icon: '📎', msg: 'Holding all my favorite memories.', pos: 'top-14 right-10 text-stone-500/40' };
      case 'letter': return { icon: '·', msg: 'A little secret for you.', pos: 'bottom-12 right-12 text-blue-500/40 text-2xl' };
      case 'coupon': return { icon: '✦', msg: "You're the absolute prize!", pos: 'top-6 right-10 text-purple-400/30' };
      default: return null;
    }
  };
  const egg = getAmbientEggParameters();

  return (
    <motion.div
      variants={selectedVariant}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={`relative min-h-[92vh] flex flex-col justify-between items-center p-6 md:p-12 overflow-hidden ${styles.bg} rounded-3xl border ${styles.border} shadow-2xl ${styles.shadow} max-w-4xl w-full mx-auto self-center select-none text-gray-200 ${className}`}
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>

      {styles.orbs > 0 && <AmbientLightOrbs count={styles.orbs} />}

      {/* Scattered Ambient Icons (Interactive clicks!) */}
      {egg && (
        <AmbientEasterEgg
          message={egg.msg}
          className={`absolute cursor-pointer z-50 animate-pulse hover:text-amber-400 transition-colors ${egg.pos}`}
        >
          {egg.icon}
        </AmbientEasterEgg>
      )}

      {/* Subtle ambient stars */}
      <span className={`absolute top-10 left-10 ${styles.starsColor} animate-pulse pointer-events-none text-xs blur-[1px]`}>✦</span>
      <span className={`absolute top-20 right-14 ${styles.starsColor} animate-pulse pointer-events-none text-sm blur-[1px]`} style={{ animationDuration: '4s' }}>★</span>
      <span className={`absolute bottom-24 left-16 ${styles.starsColor} animate-pulse pointer-events-none text-[10px]`} style={{ animationDuration: '6s' }}>✦</span>
      <span className={`absolute bottom-12 right-20 ${styles.starsColor} animate-pulse pointer-events-none text-sm`} style={{ animationDuration: '5s' }}>✦</span>

      <div className="w-full flex-grow flex flex-col justify-center items-center z-10">
        {children}
      </div>
    </motion.div>
  );
}
