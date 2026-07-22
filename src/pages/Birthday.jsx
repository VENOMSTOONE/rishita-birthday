import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import PageContainer from "../components/PageContainer";
import GoldenKey from "../components/GoldenKey";
import EasterEgg from "../components/EasterEgg";

const playPopSound = () => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {}
};

const messages = [
  "To the person who can make me laugh when I don't even want to smile... 🌸",
  "To the one whose presence is like a warm, comforting cup of hot chocolate on a chilly winter evening... ☕✨",
  "You've stood by me, shared your warmth, and turned even the most ordinary moments into beautiful adventures.",
  "I am so incredibly lucky to call you my best friend. You make the world a warmer, kinder place just by being in it, Rishita. 💕",
  "May this day and the coming year bring you all the love, magic, and boundless happiness you give to everyone around you.",
];

export default function Birthday({ onNext, animationType, startMusic }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);
  const [showKey, setShowKey] = useState(false);

  const triggerParty = () => {
    playPopSound();
    const colors = ["#F9D342", "#F48B29", "#E84D8A"];
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors,
    });
  };

  useEffect(() => {
    // Initial side bursts + BGM Start
    setTimeout(triggerParty, 300);
    setTimeout(triggerParty, 900);
    setTimeout(startMusic, 1100); // Start BGM after the heavy confetti

    // Text sequence
    const sequence = () => {
      if (currentLineIndex < messages.length - 1) {
        setCurrentLineIndex((prev) => prev + 1);
      } else {
        setShowKey(true);
      }
    };
    const timer = setInterval(sequence, 2500);
    return () => clearInterval(timer);
  }, [currentLineIndex]);

  return (
    <PageContainer
      theme="birthday"
      className="text-center pt-16 pb-8"
      animationType={animationType}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="text-6xl mb-6 cursor-pointer select-none"
        onClick={triggerParty}
      >
        🎉
      </motion.div>

      <div className="w-full px-2 mb-12">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-amber-400 tracking-wide leading-tight drop-shadow-md">
          Happy Birthday,
          <br />
          Rishita!
        </h1>
      </div>

      <div className="space-y-6 min-h-[300px] flex flex-col justify-start items-center w-full px-6 mb-6">
        <AnimatePresence>
          {messages.map(
            (line, idx) =>
              idx <= currentLineIndex && (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-base sm:text-lg text-gray-200 font-medium italic max-w-sm leading-relaxed"
                >
                  {line}
                </motion.p>
              ),
          )}
        </AnimatePresence>
      </div>

      <div className="w-full flex justify-center mt-4">
        {showKey && (
          <GoldenKey
            onClick={onNext}
            label="Unlock Chapter Two"
            autoScroll={false}
          />
        )}
      </div>
    </PageContainer>
  );
}
