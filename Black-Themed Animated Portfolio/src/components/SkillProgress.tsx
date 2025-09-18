import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

interface SkillProgressProps {
  skill: string;
  percentage: number;
  color: string;
  index: number;
}

export function SkillProgress({ skill, percentage, color, index }: SkillProgressProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [currentPercentage, setCurrentPercentage] = useState(0);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setCurrentPercentage(percentage);
      }, index * 200);
      return () => clearTimeout(timer);
    }
  }, [isInView, percentage, index]);

  const circumference = 2 * Math.PI * 45; // radius = 45
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (currentPercentage / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex flex-col items-center space-y-4"
    >
      <div className="relative w-32 h-32">
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 100 100"
        >
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
          />
          
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: index * 0.2 }}
            style={{
              filter: `drop-shadow(0 0 10px ${color})`,
            }}
          />
        </svg>
        
        {/* Percentage text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
            className="text-2xl"
            style={{
              color: color,
              textShadow: `0 0 10px ${color}`,
              fontFamily: 'monospace',
            }}
          >
            {Math.round(currentPercentage)}%
          </motion.span>
        </div>

        {/* Glowing center dot */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 20px ${color}`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
        className="text-lg text-center"
        style={{
          color: color,
          textShadow: `0 0 10px ${color}`,
          fontFamily: 'monospace',
        }}
      >
        {skill}
      </motion.h3>
    </motion.div>
  );
}