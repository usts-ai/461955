import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ 
            scale: 1.0,
            transition: { duration: 1.5, ease: "easeOut" }
          }}
          className="w-full h-full"
        >
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url('https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg')`,
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black opacity-50"></div>
          </div>
        </motion.div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <motion.span 
              className="block"
              animate={{ 
                color: ['#ffffff', '#ffe0b2', '#ffffff'],
                transition: { duration: 3, repeat: Infinity, repeatType: "reverse" }
              }}
            >
              CaféDélice
            </motion.span>
            <span className="block text-xl md:text-3xl mt-2 font-light text-amber-200">
              Une expérience de café artisanal unique
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-white text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            Découvrez l'art du café dans notre espace chaleureux au cœur de Paris.
            Des grains soigneusement sélectionnés, torréfiés sur place et préparés par nos baristas passionnés.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
          >
            <motion.a
              href="#menu"
              className="bg-amber-700 hover:bg-amber-600 text-white font-medium py-3 px-8 rounded-full transition duration-300 inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir Notre Menu
            </motion.a>
            <motion.a
              href="#about"
              className="bg-transparent hover:bg-white/10 text-white border border-white font-medium py-3 px-8 rounded-full transition duration-300 inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Notre Histoire
            </motion.a>
          </motion.div>
        </motion.div>
        
        {/* Scroll Down Indicator */}
        <motion.div 
          className="absolute bottom-10 left-0 right-0 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.div
            animate={{ 
              y: [0, 10, 0], 
              transition: { 
                duration: 2,
                repeat: Infinity,
                repeatType: "loop"
              }
            }}
            className="text-white flex flex-col items-center"
          >
            <span className="text-sm mb-2">Découvrir</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
