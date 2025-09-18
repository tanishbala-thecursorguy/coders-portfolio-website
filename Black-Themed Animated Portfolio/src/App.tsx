import { useEffect } from 'react';
import { motion } from 'motion/react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ScrollProgress } from './components/ScrollProgress';

export default function App() {
  useEffect(() => {
    // Add smooth scrolling CSS
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">
      {/* Animated cursor trail effect */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
        style={{
          background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), transparent 0%, transparent 100%)',
        }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed top-0 left-0 right-0 z-40 p-6"
      >
        <div className="max-w-7xl mx-auto glass rounded-xl px-8 py-4 border border-white/10">
          <div className="flex justify-between items-center">
            <motion.div
              whileHover={{ 
                scale: 1.05,
                textShadow: '0 0 30px #00F5FF',
              }}
              className="text-2xl lg:text-3xl futuristic-heading neon-blue"
            >
              ALEX.DEV
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              {['HOME', 'ABOUT', 'PORTFOLIO', 'SKILLS', 'CONTACT'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.1,
                    y: -2,
                  }}
                  className="text-sm lg:text-base futuristic-mono text-gray-300 hover:text-[#9D00FF] transition-all duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00F5FF] to-[#9D00FF] group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Sections */}
      <main>
        <section id="home">
          <HeroSection />
        </section>
        
        <section id="about">
          <AboutSection />
        </section>
        
        <section id="portfolio">
          <PortfolioSection />
        </section>
        
        <section id="skills">
          <SkillsSection />
        </section>
        
        <section id="testimonials">
          <TestimonialsSection />
        </section>
        
        <section id="contact">
          <ContactSection />
        </section>
      </main>

      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Background grid pattern */}
      <div 
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
}