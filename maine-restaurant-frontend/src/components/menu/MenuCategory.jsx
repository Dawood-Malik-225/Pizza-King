import { motion } from 'framer-motion';
import { Pizza, Coffee, Cookie, Wine, IceCream, Coffee as ColdCoffee } from 'lucide-react';
import { MENU_CATEGORIES } from '../../utils/constants';

const MenuCategory = ({ activeCategory, setActiveCategory }) => {
  const categoryIcons = {
    'All': Wine,
    'Pizza': Pizza,
    'Burgers': Coffee,
    'Fries & Sides': Cookie,
    'Cold Drinks': ColdCoffee,
    'Desserts': IceCream
  };

  return (
    <div className="mb-12 overflow-x-auto pb-4">
      <div className="flex justify-start gap-3 px-2 min-w-max">
        {MENU_CATEGORIES.map((category, index) => {
          const Icon = categoryIcons[category] || Coffee;
          const isActive = activeCategory === category;
          
          return (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-white text-gray-700 hover:bg-orange-50 shadow'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={isActive ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 0.5, type: 'spring' }}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-orange-500'}`} />
              </motion.div>
              <span>{category}</span>
              
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-red-500 -z-10"
                  layoutId="activeCategory"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default MenuCategory;