import React, { useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import Birthday from './pages/Birthday';
import MusicBox from './pages/MusicBox';
import Memories from './pages/Memories';
import Letter from './pages/Letter';
import Coupon from './pages/Coupon';
import bgm from './assets/bgm.mp3';

const transitions = {
  1: "cinematicFade",
  2: "mysticReveal",
  3: "slowDrift",
  4: "cinematicFade",
  5: "mysticReveal",
  6: "slowDrift"
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const audioRef = useRef(new Audio(bgm));
  const [isPlaying, setIsPlaying] = useState(false);

  const startMusic = () => {
    if (!isPlaying) {
      audioRef.current.loop = true;
      audioRef.current.play().catch(e => console.error("Autoplay blocked", e));
      setIsPlaying(true);
    }
  };

  const handleNextPage = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(prev => Math.min(prev + 1, 6));
  };

  const currentAnimation = transitions[currentPage] || "cinematicFade";

  return (
    <div className="w-full min-h-[100svh] font-sans bg-[#050505] p-3 md:p-6 lg:p-10 flex items-center justify-center">
      <AnimatePresence mode="wait">
        {currentPage === 1 && <Home key="home" onNext={handleNextPage} animationType={currentAnimation} />}
        {currentPage === 2 && <Birthday key="birthday" onNext={handleNextPage} startMusic={startMusic} animationType={currentAnimation} />}
        {currentPage === 3 && <MusicBox key="music" onNext={handleNextPage} animationType={currentAnimation} />}
        {currentPage === 4 && <Memories key="memories" onNext={handleNextPage} animationType={currentAnimation} />}
        {currentPage === 5 && <Letter key="letter" onNext={handleNextPage} animationType={currentAnimation} />}
        {currentPage === 6 && <Coupon key="coupon" animationType={currentAnimation} />}
      </AnimatePresence>
    </div>
  );
}
