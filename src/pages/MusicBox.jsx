import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageContainer from '../components/PageContainer';
import GoldenKey from '../components/GoldenKey';
import EasterEgg from '../components/EasterEgg';
import playlistCover from '../assets/playlistcover.jpeg';

export default function MusicBox({ onNext, animationType }) {
  const [hasVisited, setHasVisited] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const playlistUrl = "https://open.spotify.com/playlist/6sRgGMLMgYNMBaLbEevWwP?si=d8e99081dd574e44";

  const handleOpen = () => {
    window.open(playlistUrl, '_blank');
    setHasVisited(true);
  };

  useEffect(() => {
    const onFocus = () => { if (hasVisited) setTimeout(() => setShowKey(true), 800); };
    window.addEventListener('focus', onFocus);
    if (hasVisited) { const t = setTimeout(() => setShowKey(true), 3500); return () => { window.removeEventListener('focus', onFocus); clearTimeout(t); }; }
    return () => window.removeEventListener('focus', onFocus);
  }, [hasVisited]);

  return (
    <PageContainer theme="music" animationType={animationType} className="text-center py-8">
      <div className="flex-grow flex flex-col justify-center items-center w-full max-w-sm mx-auto perspective-1000">

        <h2 className="font-heading text-2xl md:text-3xl text-amber-500 font-bold tracking-widest uppercase mb-1 drop-shadow-md">
          The Soundtrack
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="font-script text-lg text-amber-200/80 italic leading-snug mb-8 max-w-xs"
        >
          "Every song carries a piece of our story. Let the music speak what <EasterEgg message="Some things are just felt 💗">words</EasterEgg> cannot."
        </motion.p>

        {/* Vintage Turntable Graphic */}
        <motion.div
           whileHover={{ scale: 1.02 }}
           whileTap={{ scale: 0.98 }}
           onClick={handleOpen}
           className="relative w-72 h-72 rounded-2xl bg-gradient-to-br from-[#1b1512] via-[#2F1D15] to-[#120b08] p-[3px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9)] cursor-pointer group mb-8"
        >
           <div className="w-full h-full rounded-xl bg-[#0f0a07] border sm:border-2 border-amber-905/60 flex items-center justify-center relative overflow-hidden shadow-inner">
              <div className="absolute top-4 right-4 w-12 h-32 opacity-80 z-20 pointer-events-none">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-900 border border-amber-400/30 shadow-lg relative ml-auto">
                    <motion.div animate={hasVisited ? { rotate: 25 } : { rotate: 0 }} className="w-2 h-24 bg-gradient-to-b from-gray-300 to-gray-600 rounded-full absolute top-4 right-3 origin-top" style={{ transformOrigin: 'top center' }}>
                       <div className="w-3 h-5 bg-gradient-to-b from-gray-800 to-black rounded absolute -bottom-1 -left-0.5 border border-gray-500/50"></div>
                    </motion.div>
                 </div>
              </div>

              {/* Spinning Vinyl Record */}
              <motion.div
                 animate={hasVisited ? { rotate: 360 } : {}}
                 transition={hasVisited ? { repeat: Infinity, duration: 3, ease: "linear" } : {}}
                 className="relative w-[85%] h-[85%] rounded-full bg-[#050505] shadow-[0_5px_15px_rgba(0,0,0,1)] border border-gray-850/80 flex items-center justify-center z-10"
              >
                  <div className="absolute inset-1 rounded-full border border-white/5 pointer-events-none"></div>
                  <div className="absolute inset-4 rounded-full border border-white/5 pointer-events-none"></div>
                  <div className="absolute inset-7 rounded-full border border-white/10 pointer-events-none"></div>
                  <div className="absolute inset-12 rounded-full border border-white/5 pointer-events-none"></div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none blend-overlay"></div>

                  {/* Inner Record Label = Custom Playlist Cover */}
                  <div className="relative w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-amber-800 to-amber-500 flex items-center justify-center p-[2px] shadow-lg border-2 border-[#110e0c] overflow-hidden">
                      <div className="w-full h-full rounded-full overflow-hidden relative">
                         <img
                          src={playlistCover}
                          alt="Cover"
                          className="w-full h-full object-cover"
                          style={{ transformOrigin: 'center center' }}
                         />
                         <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-[#0f0a07] border border-black shadow-inner"></div>
                         </div>
                      </div>
                  </div>
              </motion.div>
           </div>
        </motion.div>

        <p className="text-amber-500/60 text-[10px] mt-6 mb-8 tracking-[0.3em] uppercase select-none">
          Click the player to listen
        </p>

        <motion.button onClick={handleOpen} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative px-8 py-3.5 rounded-full bg-gradient-to-r from-[#179c46] to-[#128a3c] text-white font-bold text-xs uppercase tracking-widest shadow-[0_5px_20px_rgba(29,185,84,0.4)] border border-[#1ed760]/50 hover:shadow-[0_5px_25px_rgba(29,185,84,0.6)] flex items-center gap-3 overflow-hidden group">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.2-1.26 11.28-1.02 15.72 1.62.539.3.719 1.02.419 1.56-.239.54-.959.72-1.559.3z" /></svg>
          Open in Spotify
        </motion.button>
      </div>

      <div className="w-full flex justify-center mt-6 min-h-[140px]">
        <AnimatePresence>
          {showKey && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center w-full">
              <GoldenKey onClick={onNext} label="Unlock Chapter Three" autoScroll={false} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageContainer>
  );
}
