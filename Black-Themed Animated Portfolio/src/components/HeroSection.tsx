import { motion } from 'motion/react';
import { TypewriterText } from './TypewriterText';
import { ParticleBackground } from './ParticleBackground';
import { FloatingObject } from './FloatingObject';

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <FloatingObject />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-9xl mb-6 futuristic-heading"
          style={{
            background: 'linear-gradient(45deg, #00F5FF, #9D00FF, #FFFFFF)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 30px #00F5FF)',
          }}
        >
          <TypewriterText 
            text="ALEX CHEN" 
            delay={1000}
            speed={150}
          />
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="text-xl md:text-3xl lg:text-4xl mb-12 futuristic-subheading neon-blue"
        >
          <TypewriterText 
            text="FULL-STACK DEVELOPER & UI/UX DESIGNER" 
            delay={3000}
            speed={80}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 5 }}
          className="flex justify-center space-x-6"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 40px #00F5FF, 0 0 80px #00F5FF',
              y: -2,
            }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 border-2 border-[#00F5FF] text-[#00F5FF] glass-blue hover:bg-[#00F5FF]/20 transition-all duration-500 rounded-lg futuristic-mono relative overflow-hidden group"
            style={{
              boxShadow: '0 0 20px #00F5FF',
            }}
          >
            <span className="relative z-10">VIEW PORTFOLIO</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00F5FF]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </motion.button>
          
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 40px #9D00FF, 0 0 80px #9D00FF',
              y: -2,
            }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 border-2 border-[#9D00FF] text-[#9D00FF] glass-purple hover:bg-[#9D00FF]/20 transition-all duration-500 rounded-lg futuristic-mono relative overflow-hidden group"
            style={{
              boxShadow: '0 0 20px #9D00FF',
            }}
          >
            <span className="relative z-10">CONTACT ME</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#9D00FF]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#00F5FF] rounded-full flex justify-center"
          style={{ boxShadow: '0 0 20px #00F5FF' }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-[#00F5FF] rounded-full mt-2"
            style={{ boxShadow: '0 0 10px #00F5FF' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}