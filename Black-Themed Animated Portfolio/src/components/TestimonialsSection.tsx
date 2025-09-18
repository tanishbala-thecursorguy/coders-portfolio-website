import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    position: 'CTO, TechCorp',
    content: 'Alex delivered an exceptional web application that exceeded our expectations. The attention to detail and modern design approach was outstanding.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b830?w=150&h=150&fit=crop&crop=face',
  },
  {
    name: 'Michael Chen',
    position: 'Design Director, Creative Studio',
    content: 'Working with Alex was a fantastic experience. The UI/UX design was innovative and the development quality was top-notch.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  },
  {
    name: 'Emily Rodriguez',
    position: 'Product Manager, StartupXYZ',
    content: 'Alex transformed our vision into a beautiful, functional application. The animations and user interactions are simply amazing.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  },
  {
    name: 'David Park',
    position: 'Founder, InnovateNow',
    content: 'The level of professionalism and technical expertise Alex brings is unmatched. Our project was delivered on time and beyond expectations.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} className="min-h-screen bg-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-5xl md:text-6xl mb-6"
            style={{
              background: 'linear-gradient(45deg, #00F5FF, #9D00FF)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 30px #00F5FF',
              fontFamily: 'monospace',
            }}
          >
            CLIENT TESTIMONIALS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00F5FF] to-[#9D00FF] mx-auto"
               style={{ boxShadow: '0 0 20px #00F5FF' }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative overflow-hidden"
        >
          <div className="flex transition-transform duration-1000 ease-in-out"
               style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="w-full flex-shrink-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="max-w-4xl mx-auto"
                >
                  <div className="relative p-8 md:p-12 bg-black/50 border border-[#00F5FF]/30 backdrop-blur-sm rounded-lg"
                       style={{ boxShadow: '0 0 30px rgba(0, 245, 255, 0.1)' }}>
                    
                    {/* Quote Icon */}
                    <div className="absolute top-6 left-6 text-6xl text-[#00F5FF]/20"
                         style={{ fontFamily: 'serif' }}>
                      "
                    </div>

                    <div className="text-center">
                      {/* Avatar */}
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[#00F5FF]"
                        style={{ boxShadow: '0 0 20px #00F5FF' }}
                      >
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Content */}
                      <blockquote className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed italic">
                        {testimonial.content}
                      </blockquote>

                      {/* Name and Position */}
                      <div>
                        <h4 
                          className="text-xl mb-2"
                          style={{
                            color: '#00F5FF',
                            textShadow: '0 0 10px #00F5FF',
                            fontFamily: 'monospace',
                          }}
                        >
                          {testimonial.name}
                        </h4>
                        <p 
                          className="text-[#9D00FF]"
                          style={{
                            textShadow: '0 0 10px #9D00FF',
                            fontFamily: 'monospace',
                          }}
                        >
                          {testimonial.position}
                        </p>
                      </div>
                    </div>

                    {/* Decorative corners */}
                    <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#9D00FF]" />
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#9D00FF]" />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-[#00F5FF] shadow-[0_0_20px_#00F5FF]' 
                    : 'bg-gray-600 hover:bg-[#9D00FF]'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </motion.div>

        {/* Client logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <h3 
            className="text-2xl text-center mb-8"
            style={{
              color: '#9D00FF',
              textShadow: '0 0 20px #9D00FF',
              fontFamily: 'monospace',
            }}
          >
            TRUSTED BY LEADING COMPANIES
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            {['TECHCORP', 'STARTUPXYZ', 'INNOVATE', 'CREATIVE'].map((company, index) => (
              <motion.div
                key={company}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: '0 0 20px #00F5FF',
                }}
                className="p-6 border border-[#00F5FF]/20 bg-black/30 backdrop-blur-sm rounded-lg text-center"
              >
                <span 
                  className="text-lg"
                  style={{
                    color: '#00F5FF',
                    fontFamily: 'monospace',
                  }}
                >
                  {company}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}