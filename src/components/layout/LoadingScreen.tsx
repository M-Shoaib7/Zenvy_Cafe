'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] bg-[#0D0604] flex flex-col items-center justify-center"
        >
          {/* Logo mark */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#A88830] flex items-center justify-center shadow-[0_0_40px_rgba(201,168,76,0.5)]">
              <span className="font-['Playfair_Display'] font-black text-[#0D0604] text-4xl leading-none">Z</span>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-center"
            >
              <p className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-3xl tracking-wide">Zenvy Cafe</p>
              <p className="font-['Cormorant_Garamond'] italic text-[#C9A84C] text-base mt-1">Where Every Sip Tells a Story</p>
            </motion.div>
          </motion.div>

          {/* Loading bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="absolute bottom-16 w-48"
          >
            <div className="h-px w-full bg-[#C9A84C]/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, delay: 0.7, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-[#A88830] to-[#E8C96A] rounded-full"
              />
            </div>
            <p className="text-center text-[#9E8A72] text-xs mt-3 tracking-widest uppercase">Loading</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
