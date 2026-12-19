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
          initial={{ opacity: 0, scale: 0.75, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Back to top"
          style={{
            borderColor: 'var(--galaxy-border-accent)',
            boxShadow: '0 0 25px -4px var(--galaxy-glow)',
          }}
          className="fixed right-4 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl border bg-[#060918]/90 text-white backdrop-blur-xl sm:right-5 sm:bottom-6"
        >
          <ArrowUp className="h-5 w-5 text-cyan-300" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
