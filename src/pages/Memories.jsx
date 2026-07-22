import React, { useState } from "react";
import { motion } from "framer-motion";
import PageContainer from "../components/PageContainer";
import GoldenKey from "../components/GoldenKey";
import EasterEgg from "../components/EasterEgg";
import m1 from "../assets/memory1.jpeg";
import m2 from "../assets/memory2.jpeg";
import m3 from "../assets/memory3.jpeg";
import m4 from "../assets/memory4.jpeg";

const memories = [
  { id: 1, title: "Special Moment", caption: "Walking into this place made it infinitely brighter, warmer, and more beautiful.", image: m1 },
  { id: 2, title: "Our Connection", caption: "Through thick and thin, laughter and tears. You are my home base.", image: m2 },
  { id: 3, title: "Shared Silence", caption: "Just us, the lights, and all the quiet moments in between. My favorite time.", image: m3 },
  { id: 4, title: "Proud Moments", caption: "A day filled with pride, joy, and so much love. So proud of everything you do.", image: m4 }
];

export default function MemoriesPage({ onNext, animationType }) {
  const [cards, setCards] = useState(memories);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [seenIndices, setSeenIndices] = useState(new Set([0]));

  const handleDragEnd = (_, info) => {
    if (isSwiping) return;
    if (Math.abs(info.offset.x) > 80) triggerSwipe(info.offset.x > 0 ? "right" : "left");
  };

  const triggerSwipe = (direction) => {
    setIsSwiping(true);
    setTimeout(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % cards.length;
        setSeenIndices((seen) => new Set([...seen, next]));
        return next;
      });
      setIsSwiping(false);
    }, 400);
  };

  return (
    <PageContainer theme="memories" animationType={animationType} className="py-6 overflow-hidden">
      <h2 className="font-heading text-2xl text-amber-300 font-bold mb-1 tracking-widest uppercase text-center">
        <EasterEgg message="Every single one of them 📸">Treasured</EasterEgg> Moments
      </h2>
      <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center mb-8">
        Swipe to Shuffle
      </p>

      <div className="relative w-full h-[400px] flex items-center justify-center">
        {cards.map((card, index) => {
          const isTop = index === activeIndex;
          const pos = (index - activeIndex + cards.length) % cards.length;

          return (
            <motion.div
              key={card.id}
              drag={isTop && !isSwiping ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={isTop && !isSwiping ? handleDragEnd : undefined}
              className={`absolute w-[240px] bg-[#1a1714] p-3 rounded-lg shadow-[0_20px_40px_rgba(0,0,0,0.8)] flex flex-col items-center select-none border border-amber-900/40 ${isTop ? "cursor-grab" : "pointer-events-none"}`}
              animate={{
                x: pos === 0 && isSwiping ? (activeIndex % 2 === 0 ? 500 : -500) : 0,
                y: pos * 12,
                rotate: pos === 0 ? 0 : pos % 2 === 0 ? 3 : -3,
                scale: 1 - pos * 0.05,
                zIndex: cards.length - pos,
                opacity: 1,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="w-full aspect-[4/3] bg-gray-900 rounded-sm mb-3 overflow-hidden border border-amber-900/20">
                <img src={card.image} alt={card.title} className="w-full h-full object-cover opacity-90" />
              </div>
              <h3 className="font-heading text-sm font-bold text-amber-100 text-center tracking-wide">{card.title}</h3>
              <p className="font-script text-xs text-amber-200/70 text-center mt-1 leading-snug">{card.caption}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="min-h-[100px] mt-6 flex justify-center">
        {seenIndices.size >= cards.length && (
          <GoldenKey onClick={onNext} label="Unlock Chapter Four" autoScroll={false} />
        )}
      </div>
    </PageContainer>
  );
}
