import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Leaf, Beef } from 'lucide-react';

const MenuFilter = ({ isVegetarian, setIsVegetarian, sortBy, setSortBy }) => {
  return (
    <motion.div
      className="flex flex-wrap justify-between items-center gap-4 mb-8 p-4 bg-white rounded-xl shadow"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-wrap items-center gap-4">
        <span className="font-medium text-gray-700">Filter:</span>
        <motion.button
          onClick={() => setIsVegetarian(null)}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
            isVegetarian === null ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          whileTap={{ scale: 0.95 }}
        >
          All
        </motion.button>
        <motion.button
          onClick={() => setIsVegetarian(true)}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
            isVegetarian === true ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          whileTap={{ scale: 0.95 }}
        >
          <Leaf className="w-4 h-4" />
          Vegetarian
        </motion.button>
        <motion.button
          onClick={() => setIsVegetarian(false)}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
            isVegetarian === false ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          whileTap={{ scale: 0.95 }}
        >
          <Beef className="w-4 h-4" />
          Non-Vegetarian
        </motion.button>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-medium text-gray-700">Sort:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-500"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A-Z</option>
        </select>
      </div>
    </motion.div>
  );
};

export default MenuFilter;