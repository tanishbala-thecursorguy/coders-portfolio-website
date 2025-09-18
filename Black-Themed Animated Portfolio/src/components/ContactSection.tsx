import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <section ref={ref} className="min-h-screen bg-black py-20 px-6 relative overflow-hidden">
      {/* Animated starry background */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
            GET IN TOUCH
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00F5FF] to-[#9D00FF] mx-auto"
               style={{ boxShadow: '0 0 20px #00F5FF' }} />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 mt-6 text-lg max-w-2xl mx-auto"
          >
            Ready to create something amazing together? Let's discuss your next project.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 
                className="text-3xl mb-8"
                style={{
                  color: '#00F5FF',
                  textShadow: '0 0 20px #00F5FF',
                  fontFamily: 'monospace',
                }}
              >
                LET'S CONNECT
              </h3>
              
              <div className="space-y-6">
                {[
                  { icon: '📧', label: 'EMAIL', value: 'alex@example.com' },
                  { icon: '📱', label: 'PHONE', value: '+1 (555) 123-4567' },
                  { icon: '📍', label: 'LOCATION', value: 'San Francisco, CA' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    whileHover={{ x: 10, boxShadow: '0 0 20px #9D00FF' }}
                    className="flex items-center space-x-4 p-4 border border-[#9D00FF]/30 bg-black/50 backdrop-blur-sm rounded-lg"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div 
                        className="text-sm"
                        style={{
                          color: '#9D00FF',
                          fontFamily: 'monospace',
                        }}
                      >
                        {item.label}
                      </div>
                      <div className="text-white">{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 
                className="text-xl"
                style={{
                  color: '#00F5FF',
                  textShadow: '0 0 10px #00F5FF',
                  fontFamily: 'monospace',
                }}
              >
                FOLLOW ME
              </h4>
              <div className="flex space-x-4">
                {['GitHub', 'LinkedIn', 'Twitter', 'Dribbble'].map((social, index) => (
                  <motion.button
                    key={social}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: '0 0 20px #00F5FF',
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 border border-[#00F5FF]/50 text-[#00F5FF] bg-black/50 backdrop-blur-sm hover:bg-[#00F5FF]/10 transition-all duration-300 rounded-lg flex items-center justify-center"
                    style={{
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    }}
                  >
                    {social.slice(0, 2)}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label 
                    className="block mb-2"
                    style={{
                      color: '#00F5FF',
                      fontFamily: 'monospace',
                    }}
                  >
                    NAME
                  </label>
                  <motion.input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    whileFocus={{ 
                      boxShadow: '0 0 20px #00F5FF',
                      borderColor: '#00F5FF',
                    }}
                    className="w-full p-4 bg-black/50 border border-[#00F5FF]/30 text-white rounded-lg focus:outline-none focus:border-[#00F5FF] transition-all duration-300 backdrop-blur-sm"
                    style={{ fontFamily: 'monospace' }}
                  />
                </div>
                <div>
                  <label 
                    className="block mb-2"
                    style={{
                      color: '#00F5FF',
                      fontFamily: 'monospace',
                    }}
                  >
                    EMAIL
                  </label>
                  <motion.input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    whileFocus={{ 
                      boxShadow: '0 0 20px #00F5FF',
                      borderColor: '#00F5FF',
                    }}
                    className="w-full p-4 bg-black/50 border border-[#00F5FF]/30 text-white rounded-lg focus:outline-none focus:border-[#00F5FF] transition-all duration-300 backdrop-blur-sm"
                    style={{ fontFamily: 'monospace' }}
                  />
                </div>
              </div>
              
              <div>
                <label 
                  className="block mb-2"
                  style={{
                    color: '#00F5FF',
                    fontFamily: 'monospace',
                  }}
                >
                  SUBJECT
                </label>
                <motion.input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  whileFocus={{ 
                    boxShadow: '0 0 20px #00F5FF',
                    borderColor: '#00F5FF',
                  }}
                  className="w-full p-4 bg-black/50 border border-[#00F5FF]/30 text-white rounded-lg focus:outline-none focus:border-[#00F5FF] transition-all duration-300 backdrop-blur-sm"
                  style={{ fontFamily: 'monospace' }}
                />
              </div>
              
              <div>
                <label 
                  className="block mb-2"
                  style={{
                    color: '#00F5FF',
                    fontFamily: 'monospace',
                  }}
                >
                  MESSAGE
                </label>
                <motion.textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  whileFocus={{ 
                    boxShadow: '0 0 20px #00F5FF',
                    borderColor: '#00F5FF',
                  }}
                  className="w-full p-4 bg-black/50 border border-[#00F5FF]/30 text-white rounded-lg focus:outline-none focus:border-[#00F5FF] transition-all duration-300 backdrop-blur-sm resize-none"
                  style={{ fontFamily: 'monospace' }}
                />
              </div>
              
              <motion.button
                type="submit"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 0 40px #9D00FF',
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 border-2 border-[#9D00FF] text-[#9D00FF] bg-black/50 backdrop-blur-sm hover:bg-[#9D00FF]/10 transition-all duration-300 rounded-lg"
                style={{
                  boxShadow: '0 0 20px #9D00FF',
                  fontFamily: 'monospace',
                }}
              >
                SEND MESSAGE
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="text-center mt-20 pt-8 border-t border-[#00F5FF]/20"
      >
        <p className="text-gray-500" style={{ fontFamily: 'monospace' }}>
          © 2024 Alex Chen. All rights reserved.
        </p>
      </motion.div>
    </section>
  );
}