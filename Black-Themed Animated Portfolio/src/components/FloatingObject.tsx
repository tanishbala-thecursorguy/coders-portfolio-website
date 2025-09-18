import { useRef } from 'react';
import { motion } from 'motion/react';

export function FloatingObject() {
  return (
    <div className="relative w-32 h-32 mx-auto">
      <motion.div
        className="absolute inset-0"
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Cube faces */}
        <div className="absolute w-full h-full border border-[#00F5FF] bg-black/20 backdrop-blur-sm"
             style={{
               transform: "rotateY(0deg) translateZ(64px)",
               boxShadow: "0 0 20px #00F5FF",
             }} />
        <div className="absolute w-full h-full border border-[#9D00FF] bg-black/20 backdrop-blur-sm"
             style={{
               transform: "rotateY(90deg) translateZ(64px)",
               boxShadow: "0 0 20px #9D00FF",
             }} />
        <div className="absolute w-full h-full border border-[#00F5FF] bg-black/20 backdrop-blur-sm"
             style={{
               transform: "rotateY(180deg) translateZ(64px)",
               boxShadow: "0 0 20px #00F5FF",
             }} />
        <div className="absolute w-full h-full border border-[#9D00FF] bg-black/20 backdrop-blur-sm"
             style={{
               transform: "rotateY(-90deg) translateZ(64px)",
               boxShadow: "0 0 20px #9D00FF",
             }} />
        <div className="absolute w-full h-full border border-white bg-black/20 backdrop-blur-sm"
             style={{
               transform: "rotateX(90deg) translateZ(64px)",
               boxShadow: "0 0 20px white",
             }} />
        <div className="absolute w-full h-full border border-white bg-black/20 backdrop-blur-sm"
             style={{
               transform: "rotateX(-90deg) translateZ(64px)",
               boxShadow: "0 0 20px white",
             }} />
      </motion.div>
      
      {/* Floating animation */}
      <motion.div
        className="absolute inset-0"
        animate={{
          y: [-10, 10, -10],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}