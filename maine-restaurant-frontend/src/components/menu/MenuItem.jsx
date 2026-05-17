import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatDate';

const categoryFallbacks = {
  'Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80',
  'Burgers': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
  'Fries & Sides': 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&q=80',
  'Cold Drinks': 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500&q=80',
  'Desserts': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80'
};

const MenuItem = ({ item, index = 0 }) => {
  const { addItem, items } = useCart();
  const cartItem = items.find(i => i.id === item.id);
  const isInCart = !!cartItem;
  const fallbackImg = categoryFallbacks[item.category] || categoryFallbacks['Pizza'];

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addItem(item);
  };

  return (
    <motion.div
      className="group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -8, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
    >
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover"
          onError={(e) => { e.target.src = fallbackImg; e.target.className = 'w-full h-48 object-cover'; }}
        />
      </div>

      <motion.div className="p-5" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
            {item.name}
          </h3>
        </div>
        
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{item.description}</p>
        
        <div className="flex justify-between items-center">
          <motion.span
            className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent"
            whileHover={{ scale: 1.1 }}
          >
            {formatCurrency(item.price)}
          </motion.span>
          
          <motion.button
            onClick={handleAddToCart}
            className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
              isInCart
                ? 'bg-green-500 text-white'
                : 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4" />
                {cartItem.quantity}
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default MenuItem;