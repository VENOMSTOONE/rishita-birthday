import React from 'react';
import { motion } from 'framer-motion';
import PageContainer from '../components/PageContainer';
import EasterEgg from '../components/EasterEgg';

export default function CouponPage({ animationType }) {
  const handleRelive = () => { window.location.reload(); };

  return (
    <PageContainer theme="coupon" className="text-center py-6" animationType={animationType}>
      <h2 className="font-heading text-2xl md:text-3xl text-amber-300 font-bold mb-6 tracking-widest uppercase pb-1">
        Your Birthday Surprise
      </h2>

      {/* Mobile-Optimized Ticket Container (Auto-height to prevent clipping) */}
      <div className="w-full max-w-[300px] mx-auto flex justify-center perspective-1000">
        <motion.div
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          whileHover={{ scale: 1.03, rotateZ: -1 }}
          className="relative w-full h-auto bg-gradient-to-br from-[#d4af37] via-[#f9e39d] to-[#b58b22] p-[1.5px] rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.8)] filter drop-shadow-[0_0_12px_rgba(212,175,55,0.15)]"
        >
          {/* Inner Ticket Background */}
          <div className="w-full h-full bg-[#0a0815] rounded-xl flex flex-col relative overflow-hidden">
            {/* Security Pattern Background */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-400 via-transparent to-transparent pointer-events-none"></div>

            {/* Top Ticket Header */}
            <div className="bg-[#120e24] w-full border-b border-amber-600/30 p-2.5 flex justify-between items-center relative">
               {/* Left and Right Notches for header separation */}
               <div className="absolute -left-2 -bottom-2 w-4 h-4 bg-[#07050F] rounded-full border border-amber-400/20"></div>
               <div className="absolute -right-2 -bottom-2 w-4 h-4 bg-[#07050F] rounded-full border border-amber-400/20"></div>

               <div className="flex flex-col text-left">
                  <span className="font-mono text-[8px] text-amber-500/80 tracking-widest uppercase">Special Pass</span>
                  <span className="font-heading text-[10px] text-amber-200 font-bold tracking-widest mt-0.5">VIP ACCESS</span>
               </div>
               <div className="text-right">
                  <span className="font-mono text-[7px] text-amber-600 tracking-wider">№ 0722-2026</span>
               </div>
            </div>

            {/* Main Content Area with tighter paddings */}
            <div className="flex-grow flex flex-col items-center text-center p-4 justify-center">
              <span className="text-[9px] uppercase tracking-widest text-amber-500/80 font-bold mb-1">Admit One: Rishita</span>
              <h3 className="font-heading text-2xl font-extrabold text-white leading-tight drop-shadow-md mb-2">Cooking Date</h3>
              <div className="w-10 h-[1px] bg-amber-500/50 mb-3"></div>

              <p className="font-script text-base text-amber-100/90 leading-snug italic px-1">
                A beautiful evening where I attempt to cook, and you ensure I don't burn the place down.
              </p>
            </div>

            {/* Bottom Tear-off Stub Section with Barcode */}
            <div className="border-t-[2px] border-dashed border-amber-600/30 p-3 bg-[#0e0a1c] relative flex flex-col items-center">
                <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#0e0a1c] px-2 text-[7px] font-mono text-amber-500/60 uppercase tracking-widest">Tear Here</span>

                {/* Barcode Lines */}
                <div className="flex gap-[2px] h-8 w-full justify-center opacity-70 mt-2">
                  {[1,3,2,4,4,1,2,3,4,2,1,4,3,2,1,3,4,1].map((val, idx) => (
                    <div key={idx} className={`bg-amber-300 ${val === 4 ? 'w-1' : 'w-[1px]'}`} style={{ height: `${val * 12 + 50}%`, alignSelf: 'flex-end' }}></div>
                  ))}
                </div>

                <div className="w-full flex justify-between items-center mt-2.5 px-1">
                  <span className="font-sans text-[7px] text-gray-500 tracking-wider">
                    EXP: <EasterEgg message="Seriously, valid for eternity! 🌟">NEVER</EasterEgg>
                  </span>
                  <span className="font-mono text-[8px] text-amber-400 tracking-[0.2em] font-bold">RISHITA25</span>
                </div>
            </div>

          </div>
        </motion.div>
      </div>

      <p className="mt-8 mb-2 text-amber-100/70 text-sm font-medium tracking-wide italic">
        I hope this treasure hunt made you smile.<br />Let's plan our cooking date!
      </p>

      <button
        onClick={handleRelive}
        className="mt-4 px-8 py-2.5 rounded-full border border-amber-500/40 text-amber-300 font-bold tracking-widest uppercase text-[9px] hover:bg-amber-500/10 transition-colors shadow-lg active:scale-95"
      >
        Relive this experience
      </button>
    </PageContainer>
  );
}
