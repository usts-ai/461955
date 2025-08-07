import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/coffeeData';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('tous');
  
  const categories = [
    { id: 'tous', name: 'Tous' },
    { id: 'café', name: 'Cafés' },
    { id: 'pâtisserie', name: 'Pâtisseries' },
    { id: 'boisson', name: 'Boissons' },
  ];
  
  const filteredProducts = activeCategory === 'tous' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 100,
        damping: 15 
      }
    }
  };

  return (
    <section id="menu" className="py-20 bg-amber-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">Notre Menu</h2>
          <p className="text-lg text-amber-800/80 max-w-2xl mx-auto">
            Découvrez nos produits artisanaux, préparés chaque jour avec passion et les meilleurs ingrédients.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {categories.map(category => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id 
                  ? 'bg-amber-700 text-white' 
                  : 'bg-white text-amber-900 hover:bg-amber-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredProducts.map(product => (
            <motion.div 
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="bg-white rounded-xl overflow-hidden shadow-lg group"
            >
              <div className="h-56 overflow-hidden">
                <motion.img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-bold text-amber-900">{product.name}</h3>
                  <span className="text-amber-700 font-bold">{product.price}</span>
                </div>
                <p className="text-amber-800/70 text-sm">{product.description}</p>
                <motion.button 
                  className="mt-4 w-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium py-2 rounded-lg transition duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Ajouter au panier
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a 
            href="#contact" 
            className="inline-block bg-amber-700 text-white font-medium py-3 px-8 rounded-full hover:bg-amber-600 transition duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir Menu Complet
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
