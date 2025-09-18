import { motion, useScroll } from 'motion/react';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00F5FF] via-[#9D00FF] to-[#00F5FF] z-50 origin-left"
      style={{ 
        scaleX: scrollYProgress,
        boxShadow: '0 0 20px #00F5FF, 0 0 40px #9D00FF',
      }}
    />
  );
}