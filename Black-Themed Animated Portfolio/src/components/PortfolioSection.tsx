import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { ProjectCard } from './ProjectCard';

const projects = [
  {
    title: 'NEON DASHBOARD',
    description: 'A futuristic analytics dashboard with real-time data visualization and interactive charts. Built with React, D3.js, and WebGL for stunning visual effects.',
    image: 'https://images.unsplash.com/photo-1725203653092-494c7eec1a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMHByb2plY3R8ZW58MXx8fHwxNzU3OTk0OTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['React', 'TypeScript', 'D3.js', 'WebGL'],
  },
  {
    title: 'CYBER COMMERCE',
    description: 'An e-commerce platform with a cyberpunk aesthetic featuring animated product showcases and seamless checkout experience.',
    image: 'https://images.unsplash.com/photo-1743862558369-5dcea79ccbff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdGVjaCUyMGNpcmN1aXQlMjBib2FyZHxlbnwxfHx8fDE3NTc5OTQ5ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Next.js', 'Stripe', 'Framer Motion', 'Tailwind'],
  },
  {
    title: 'HOLOGRAPHIC UI',
    description: 'An experimental user interface exploring holographic design principles with advanced CSS animations and 3D transformations.',
    image: 'https://images.unsplash.com/photo-1636852305462-d22956abbceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwaG9sb2dyYXBoaWMlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU3OTk0OTg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['CSS', 'Three.js', 'GSAP', 'WebXR'],
  },
  {
    title: 'AI CHAT INTERFACE',
    description: 'A sophisticated AI chat application with natural language processing and dynamic conversation flows with glowing message bubbles.',
    image: 'https://images.unsplash.com/photo-1725203653092-494c7eec1a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMHByb2plY3R8ZW58MXx8fHwxNzU3OTk0OTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Python', 'FastAPI', 'OpenAI', 'Socket.io'],
  },
  {
    title: 'CRYPTO TRACKER',
    description: 'Real-time cryptocurrency tracking app with animated price charts and portfolio management features with neon accents.',
    image: 'https://images.unsplash.com/photo-1743862558369-5dcea79ccbff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdGVjaCUyMGNpcmN1aXQlMjBib2FyZHxlbnwxfHx8fDE3NTc5OTQ5ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['React Native', 'Redux', 'Chart.js', 'REST API'],
  },
  {
    title: 'GAMING PORTAL',
    description: 'A gaming community platform with user profiles, tournaments, and real-time multiplayer features with cyberpunk styling.',
    image: 'https://images.unsplash.com/photo-1636852305462-d22956abbceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwaG9sb2dyYXBoaWMlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU3OTk0OTg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tags: ['Vue.js', 'Node.js', 'MongoDB', 'WebRTC'],
  },
];

export function PortfolioSection() {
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
            className="text-5xl md:text-6xl lg:text-7xl mb-8 futuristic-heading"
            style={{
              background: 'linear-gradient(45deg, #00F5FF, #9D00FF)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 30px #00F5FF)',
            }}
          >
            FEATURED PROJECTS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00F5FF] to-[#9D00FF] mx-auto"
               style={{ boxShadow: '0 0 20px #00F5FF' }} />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-200 mt-8 max-w-3xl mx-auto text-lg futuristic-body"
          >
            Showcasing cutting-edge web applications that push the boundaries of modern technology
            and design. Each project represents innovation and attention to detail.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
              index={index}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 40px #9D00FF',
            }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border-2 border-[#9D00FF] text-[#9D00FF] bg-black/50 backdrop-blur-sm hover:bg-[#9D00FF]/10 transition-all duration-300 rounded"
            style={{
              boxShadow: '0 0 20px #9D00FF',
              fontFamily: 'monospace',
            }}
          >
            VIEW ALL PROJECTS
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}