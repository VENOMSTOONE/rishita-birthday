import React from 'react';
import { motion } from 'framer-motion';
import PageContainer from '../components/PageContainer';
import GoldenKey from '../components/GoldenKey';
import EasterEgg from '../components/EasterEgg';

export default function Home({ onNext, animationType }) {
  return (
    <PageContainer theme="home" className="text-center py-8" animationType={animationType}>
      <div className="flex-grow flex flex-col justify-center items-center w-full max-w-sm mx-auto">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1.2, delay: 0.2 }}
           className="text-amber-400 font-script text-2xl md:text-4xl mb-4 tracking-wide"
        >
          Hey Rishita,
        </motion.div>

        {/* Responsive Heading */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="font-heading text-3xl sm:text-4xl md:text-6xl font-bold mb-6 leading-[1.1] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-400 to-amber-500"
        >
          Welcome to Your <span className="italic font-normal font-sans block mt-1">Treasure Hunt</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.5 }}
          className="space-y-4 text-gray-300 font-sans text-sm md:text-base leading-relaxed px-2"
        >
          <p className="font-semibold text-amber-300/80 italic tracking-wider">
            "A little digital box of memories, secrets, and wishes. Made to make you feel as incredibly <EasterEgg message="You really are! 💖">special</EasterEgg> as you truly are."
          </p>
          <p className="text-gray-400/90">
            For someone who brings so much light into the lives of everyone around them, here is a small journey down memory lane.
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.8 }}
          className="my-6 text-3xl filter drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]"
        >
          🎁
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="w-full flex justify-center mt-2"
      >
        <GoldenKey onClick={onNext} label="Unlock Chapter One" autoScroll={false} />
      </motion.div>
    </PageContainer>
  );
}
