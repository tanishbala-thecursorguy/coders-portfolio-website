import { motion } from 'motion/react';
import { useState } from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  index: number;
}

export function ProjectCard({ title, description, image, tags, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-xl border-2 border-[#00F5FF]/40 glass-blue"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-video">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover filter brightness-75"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        
        {/* Glassmorphism overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center"
        >
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="px-8 py-4 border-2 border-[#00F5FF] text-[#00F5FF] glass-blue hover:bg-[#00F5FF]/20 transition-all duration-300 rounded-lg futuristic-mono"
            style={{
              boxShadow: '0 0 20px #00F5FF',
            }}
          >
            VIEW PROJECT
          </motion.button>
        </motion.div>
      </div>

      <div className="p-6">
        <motion.h3
          className="text-xl lg:text-2xl mb-4 neon-blue futuristic-subheading"
        >
          {title}
        </motion.h3>
        
        <p className="text-gray-200 text-sm lg:text-base mb-6 leading-relaxed futuristic-body">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, tagIndex) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 * tagIndex }}
              className="px-4 py-2 text-xs lg:text-sm border border-[#9D00FF]/50 text-[#9D00FF] glass-purple rounded-full futuristic-mono"
              style={{
                boxShadow: '0 0 10px rgba(157, 0, 255, 0.2)',
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Hover border glow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-lg"
        animate={{
          boxShadow: isHovered 
            ? '0 0 30px #00F5FF, inset 0 0 30px rgba(0, 245, 255, 0.1)' 
            : '0 0 10px rgba(0, 245, 255, 0.2)',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}