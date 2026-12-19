import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 14 }}
          whileHover={{ scale: 1.07, y: -2 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Back to top"
          className="group fixed right-4 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#d6a84f]/40 bg-[#0b1f15]/82 text-[#e8cb88] shadow-[0_10px_28px_-6px_rgba(4,12,8,0.85),0_0_18px_-4px_rgba(214,168,79,0.28)] backdrop-blur-xl transition-colors hover:border-[#e8cb88]/75 hover:bg-[#176b45]/45 hover:text-[#f2efe6] sm:right-6 sm:bottom-6"
        >
          <ArrowUp
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
