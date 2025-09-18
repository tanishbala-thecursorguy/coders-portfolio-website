import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

const experiences = [
  {
    year: '2024',
    title: 'Senior Full-Stack Developer',
    company: 'TechCorp Industries',
    description: 'Led development of cutting-edge web applications using React, Node.js, and cloud technologies.',
  },
  {
    year: '2022',
    title: 'UI/UX Designer & Developer',
    company: 'Design Studio Pro',
    description: 'Created stunning user interfaces and seamless user experiences for various client projects.',
  },
  {
    year: '2020',
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    description: 'Built responsive web applications and contributed to the company\'s rapid growth phase.',
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
            className="text-5xl md:text-6xl lg:text-7xl mb-8 futuristic-heading"
            style={{
              background: 'linear-gradient(45deg, #00F5FF, #9D00FF)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 30px #00F5FF)',
            }}
          >
            ABOUT ME
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00F5FF] to-[#9D00FF] mx-auto"
               style={{ boxShadow: '0 0 20px #00F5FF' }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.div
              whileHover={{ 
                scale: 1.02, 
                boxShadow: '0 0 40px #00F5FF, 0 0 80px rgba(0, 245, 255, 0.3)',
                y: -5,
              }}
              className="p-8 glass-blue rounded-xl border-2 border-[#00F5FF]/40 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-2xl lg:text-3xl neon-blue mb-6 futuristic-subheading relative z-10">
                CREATIVE DEVELOPER
              </h3>
              <p className="text-gray-200 leading-relaxed text-lg futuristic-body relative z-10">
                I'm a passionate full-stack developer with 5+ years of experience crafting 
                digital experiences that blend cutting-edge technology with intuitive design. 
                My expertise spans across modern web technologies and user-centered design principles.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ 
                scale: 1.02, 
                boxShadow: '0 0 40px #9D00FF, 0 0 80px rgba(157, 0, 255, 0.3)',
                y: -5,
              }}
              className="p-8 glass-purple rounded-xl border-2 border-[#9D00FF]/40 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#9D00FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-2xl lg:text-3xl neon-purple mb-6 futuristic-subheading relative z-10">
                TECHNICAL EXPERTISE
              </h3>
              <p className="text-gray-200 leading-relaxed text-lg futuristic-body relative z-10">
                Specializing in React, TypeScript, Node.js, and modern web frameworks. 
                I love creating performant applications with beautiful animations and 
                seamless user interactions that push the boundaries of web development.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden border-2 border-[#00F5FF]"
                 style={{ boxShadow: '0 0 30px #00F5FF' }}>
              <img 
                src="https://images.unsplash.com/photo-1725203653092-494c7eec1a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMHByb2plY3R8ZW58MXx8fHwxNzU3OTk0OTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Futuristic tech"
                className="w-full h-full object-cover filter brightness-75 contrast-125"
              />
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative"
        >
          <h3 
            className="text-3xl md:text-4xl text-center mb-12"
            style={{
              color: '#00F5FF',
              textShadow: '0 0 20px #00F5FF',
              fontFamily: 'monospace',
            }}
          >
            EXPERIENCE TIMELINE
          </h3>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-[#00F5FF] to-[#9D00FF]"
                 style={{ boxShadow: '0 0 10px #00F5FF' }} />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#00F5FF] rounded-full border-4 border-black"
                       style={{ boxShadow: '0 0 20px #00F5FF' }} />

                  {/* Content card */}
                  <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, boxShadow: '0 0 30px #9D00FF' }}
                      className="p-6 bg-black/50 border border-[#9D00FF]/30 backdrop-blur-sm rounded-lg"
                      style={{ boxShadow: '0 0 20px rgba(157, 0, 255, 0.1)' }}
                    >
                      <div className="text-[#00F5FF] mb-2" style={{ fontFamily: 'monospace' }}>
                        {exp.year}
                      </div>
                      <h4 className="text-xl text-white mb-1" style={{ fontFamily: 'monospace' }}>
                        {exp.title}
                      </h4>
                      <div className="text-[#9D00FF] mb-3" style={{ fontFamily: 'monospace' }}>
                        {exp.company}
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}