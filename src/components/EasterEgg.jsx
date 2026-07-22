import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EasterEgg({ children, message }) {
  const [show, setShow] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    if (show) return;
    setShow(true);
    // Hide the easter egg after 3.5 seconds
    setTimeout(() => {
      setShow(false);
    }, 3500);
  };

  return (
    <span className="relative inline-block cursor-pointer" onClick={handleClick}>
      <span className="hover:text-amber-300 transition-colors duration-300">{children}</span>

      <AnimatePresence>
        {show && (
          <motion.span
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -30, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 whitespace-nowrap text-[10px] md:text-xs font-sans font-bold tracking-widest text-[#151025] bg-amber-300 px-3 py-1.5 rounded-full shadow-[0_5px_15px_rgba(245,158,11,0.5)] z-50 pointer-events-none"
          >
            {message}
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-amber-300 rotate-45"></span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
