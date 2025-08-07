import React from 'react';
import { motion } from 'framer-motion';
import { menuItems } from '../data/coffeeData';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.footer 
      className="bg-amber-900 text-amber-100 pt-16 pb-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & Description */}
          <motion.div variants={itemVariants}>
            <div className="text-white font-bold text-2xl tracking-tight mb-4">
              <span className="text-amber-300">Café</span>
              <span className="text-white">Délice</span>
            </div>
            <p className="text-amber-200 mb-6 text-sm leading-relaxed">
              Un lieu où la passion du café rencontre l'art de la pâtisserie. Nous vous offrons une expérience gustative unique dans un cadre chaleureux et convivial.
            </p>
            <div className="flex space-x-3">
              <motion.a 
                href="#" 
                className="bg-amber-800 hover:bg-amber-700 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-amber-800 hover:bg-amber-700 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300"
                whileHover={{ scale: 1.2, rotate: -10 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-amber-800 hover:bg-amber-700 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.138 10.138 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </motion.a>
            </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white text-lg font-semibold mb-6">Liens Rapides</h3>
            <ul className="space-y-3">
              {menuItems.map(item => (
                <motion.li key={item.id} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400 }}>
                  <a href={item.href} className="text-amber-200 hover:text-white transition-colors duration-300 text-sm flex items-center">
                    <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    {item.title}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Hours */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white text-lg font-semibold mb-6">Heures d'ouverture</h3>
            <ul className="space-y-3 text-sm">
              <li className="text-amber-200">
                <span className="font-medium">Lundi - Vendredi</span>
                <span className="block mt-1">7h30 - 19h00</span>
              </li>
              <li className="text-amber-200">
                <span className="font-medium">Samedi</span>
                <span className="block mt-1">9h00 - 20h00</span>
              </li>
              <li className="text-amber-200">
                <span className="font-medium">Dimanche</span>
                <span className="block mt-1">9h00 - 20h00</span>
              </li>
            </ul>
            <motion.div 
              className="mt-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white p-3 rounded-lg text-sm"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <span className="font-medium">Service de commande</span>
              <p className="mt-1">Commandez en ligne disponible pendant nos heures d'ouverture</p>
            </motion.div>
          </motion.div>
          
          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white text-lg font-semibold mb-6">Newsletter</h3>
            <p className="text-amber-200 text-sm mb-4">
              Inscrivez-vous pour recevoir nos offres exclusives et nos dernières actualités.
            </p>
            <form className="space-y-3">
              <div>
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="w-full px-4 py-2 bg-amber-800 text-white placeholder-amber-400 rounded-lg border border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300"
                />
              </div>
              <motion.button 
                type="submit" 
                className="w-full bg-amber-500 hover:bg-amber-400 text-amber-900 font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                S'abonner
              </motion.button>
            </form>
          </motion.div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-amber-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p variants={itemVariants} className="text-amber-300 text-sm mb-4 md:mb-0">
              © {currentYear} CaféDélice. Tous droits réservés.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-amber-300">
              <a href="#" className="hover:text-white transition-colors duration-300">Mentions Légales</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Politique de Confidentialité</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Conditions d'Utilisation</a>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
