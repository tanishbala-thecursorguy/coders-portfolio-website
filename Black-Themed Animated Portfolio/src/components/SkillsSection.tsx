import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { SkillProgress } from './SkillProgress';

const skills = [
  { skill: 'REACT', percentage: 95, color: '#00F5FF' },
  { skill: 'TYPESCRIPT', percentage: 90, color: '#9D00FF' },
  { skill: 'NODE.JS', percentage: 88, color: '#00F5FF' },
  { skill: 'UI/UX DESIGN', percentage: 85, color: '#FFFFFF' },
  { skill: 'THREE.JS', percentage: 80, color: '#9D00FF' },
  { skill: 'PYTHON', percentage: 82, color: '#00F5FF' },
];

const technologies = [
  'React & Next.js',
  'TypeScript & JavaScript',
  'Node.js & Express',
  'MongoDB & PostgreSQL',
  'AWS & Docker',
  'Three.js & WebGL',
  'Framer Motion',
  'Tailwind CSS',
  'GraphQL & REST APIs',
  'Git & CI/CD',
];

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="min-h-screen bg-black py-20 px-6">
      <div className="max-w-7xl mx-auto">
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
            SKILLS & EXPERTISE
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00F5FF] to-[#9D00FF] mx-auto"
               style={{ boxShadow: '0 0 20px #00F5FF' }} />
        </motion.div>

        {/* Skill Progress Circles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-20"
        >
          {skills.map((skill, index) => (
            <SkillProgress
              key={skill.skill}
              skill={skill.skill}
              percentage={skill.percentage}
              color={skill.color}
              index={index}
            />
          ))}
        </motion.div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <h3 
            className="text-3xl md:text-4xl text-center mb-12"
            style={{
              color: '#00F5FF',
              textShadow: '0 0 20px #00F5FF',
              fontFamily: 'monospace',
            }}
          >
            TECHNOLOGIES & TOOLS
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 30px #9D00FF',
                }}
                className="p-4 text-center border border-[#9D00FF]/30 bg-black/50 backdrop-blur-sm rounded-lg hover:bg-[#9D00FF]/10 transition-all duration-300"
                style={{ boxShadow: '0 0 10px rgba(157, 0, 255, 0.2)' }}
              >
                <span 
                  className="text-sm md:text-base"
                  style={{
                    color: '#9D00FF',
                    fontFamily: 'monospace',
                  }}
                >
                  {tech}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Floating Icons Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="relative h-40 overflow-hidden"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-6 h-6 rounded border-2 border-[#00F5FF]"
                style={{
                  boxShadow: '0 0 20px #00F5FF',
                }}
                animate={{
                  y: [-20, 20, -20],
                  x: [-10, 10, -10],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
                style={{
                  left: `${10 + i * 10}%`,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}