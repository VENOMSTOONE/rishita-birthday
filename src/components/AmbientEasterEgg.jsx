import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AmbientEasterEgg({ children, message, className = "" }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`relative inline-block ${className}`} onClick={() => setVisible(!visible)}>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute -top-10 left-0 w-24 p-2 bg-amber-900/90 text-amber-100 text-[9px] text-center rounded shadow-lg z-50 pointer-events-none border border-amber-700 font-sans"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
