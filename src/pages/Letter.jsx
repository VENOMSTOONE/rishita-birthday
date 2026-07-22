import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageContainer from "../components/PageContainer";
import GoldenKey from "../components/GoldenKey";
import EasterEgg from "../components/EasterEgg";

export default function LetterPage({ onNext, animationType }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <PageContainer
      theme="letter"
      animationType={animationType}
      className="py-10"
    >
      <h2 className="font-heading text-3xl md:text-4xl text-gray-200 font-bold mb-12 tracking-wide drop-shadow-md text-center">
        A Letter to You
      </h2>

      <div className="relative w-full flex-grow flex flex-col justify-center items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              className="cursor-pointer group flex flex-col items-center"
              onClick={() => setIsOpen(true)}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <div className="relative w-64 md:w-72 h-40 md:h-48 bg-amber-950/40 border border-amber-800/50 shadow-2xl rounded-sm group-hover:border-amber-600 transition-colors">
                <div className="absolute inset-0 bg-[#4a3328] [clip-path:polygon(0%_0%,100%_0%,50%_70%)] opacity-80 z-10 pointer-events-none"></div>
                <div className="absolute inset-0 bg-amber-950/60 [clip-path:polygon(0%_0%,50%_60%,100%_0%,100%_100%,0%_100%)] pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center pt-8">
                  <div className="w-12 h-1 bg-amber-700/50 rounded-full blur-[1px]"></div>
                </div>
              </div>
              <p className="text-amber-300 font-script text-2xl mt-8 animate-pulse italic">
                Click to Open Your Letter
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="w-full max-w-lg"
            >
              <div className="relative bg-[#fdfaf1] p-8 md:p-10 shadow-2xl shadow-black rounded-sm border-2 border-amber-900/10 min-h-[400px]">
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full border-4 border-rose-900 bg-rose-700 shadow-md flex items-center justify-center text-white/50 font-serif text-sm">
                  R
                </div>

                <div className="font-script text-xl md:text-2xl text-amber-950 italic">
                  <p className="mb-6">Dear Rishita,</p>
                  <p className="mb-6">
                    Today is a special day... the day you stepped into this
                    world and made it infinitely brighter, warmer, and more
                    beautiful. Your laughter has a way of turning the simplest
                    days into extraordinary ones, and your presence is a gift
                    beyond words.
                  </p>
                  <p className="mb-6">
                    I am endlessly grateful for our memories and the beautiful
                    <EasterEgg message=" Ready for the next one? ✨ ">
                      {"  "}
                      future{"  "}
                    </EasterEgg>
                    we continue to build.
                  </p>
                  <p>
                    With all my love,
                    <br />
                    Vaibhav .
                  </p>
                </div>
              </div>
              <div className="mt-8 flex justify-center">
                <GoldenKey
                  onClick={onNext}
                  label="The Final Chapter"
                  autoScroll={false}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageContainer>
  );
}
