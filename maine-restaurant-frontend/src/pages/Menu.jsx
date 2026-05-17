import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Tag, Flame, Pizza, Beef, Cookie, Wine, IceCream } from 'lucide-react';
import MenuItem from '../components/menu/MenuItem';
import { ALL_MENU_ITEMS, DEALS } from '../utils/constants';
import { formatCurrency } from '../utils/formatDate';
import { useCart } from '../context/CartContext';
import { menuService } from '../services';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDeals, setShowDeals] = useState(true);
  const [extraItems, setExtraItems] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    menuService.getAll().then(res => {
      if (res.data?.items?.length) {
        const staticNames = new Set(ALL_MENU_ITEMS.map(i => i.name.toLowerCase()));
        const apiItems = res.data.items.map(item => ({ ...item, id: item._id }));
        const newItems = apiItems.filter(i => !staticNames.has(i.name.toLowerCase()));
        if (newItems.length) setExtraItems(newItems);
      }
    }).catch(() => {});
  }, []);

  const allItems = useMemo(() => [...ALL_MENU_ITEMS, ...extraItems], [extraItems]);

  const filteredItems = useMemo(() => {
    let items = [...allItems];
    if (activeCategory !== 'All') {
      items = items.filter(item => item.category === activeCategory);
    }
    if (searchQuery) {
      items = items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    switch (sortBy) {
      case 'price-low': items.sort((a, b) => a.price - b.price); break;
      case 'price-high': items.sort((a, b) => b.price - a.price); break;
      case 'name': items.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }
    return items;
  }, [activeCategory, sortBy, searchQuery, allItems]);

  const categories = [
    { name: 'All', icon: null },
    { name: 'Pizza', icon: Pizza },
    { name: 'Burgers', icon: Beef },
    { name: 'Fries & Sides', icon: Cookie },
    { name: 'Cold Drinks', icon: Wine },
    { name: 'Desserts', icon: IceCream }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-8" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block mb-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
            Our Menu
          </span>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Delicious Food</span>
            <br />
            <span className="text-gray-800">Just For You</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Fresh ingredients, amazing taste. Discover our full range of pizzas, burgers, drinks & more!</p>
        </motion.div>

        <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search for delicious food..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-orange-500 focus:outline-none shadow-lg" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            )}
          </div>
        </motion.div>

        <motion.div className="mb-8 overflow-x-auto pb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="flex justify-start gap-3 px-2 min-w-max">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.name;
              return (
                <motion.button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30'
                      : 'bg-white text-gray-700 hover:bg-orange-50 shadow'
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {Icon && <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-orange-500'}`} />}
                  {cat.name}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        <motion.div className="flex flex-wrap justify-between items-center gap-4 mb-8 p-4 bg-white rounded-2xl shadow-lg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3">
            <span className="font-bold text-gray-700">{filteredItems.length} Items</span>
          </div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 font-medium">
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>
        </motion.div>

        <AnimatePresence>
          {showDeals && activeCategory === 'All' && (
            <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Flame className="w-8 h-8 text-orange-500" />
                  <h2 className="text-3xl font-black text-gray-900">Today's Deals</h2>
                </div>
                <button onClick={() => setShowDeals(false)} className="text-gray-500 hover:text-gray-700 font-medium">Hide</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {DEALS.map((deal) => (
                  <motion.div key={deal.id} className="relative bg-white rounded-2xl shadow-xl overflow-hidden" whileHover={{ y: -5 }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">{deal.badge}</div>
                    <img src={deal.image} alt={deal.title} className="w-full h-48 object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80'; }} />
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{deal.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{deal.description}</p>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl font-black text-orange-600">{formatCurrency(deal.dealPrice)}</span>
                        <span className="text-gray-400 line-through">{formatCurrency(deal.originalPrice)}</span>
                      </div>
                      <motion.button 
                        onClick={() => addItem({ id: deal.id, name: deal.title, price: deal.dealPrice, image: deal.image, category: 'Deal' })} 
                        className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-full font-bold"
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      >
                        Add to Cart
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!showDeals && activeCategory === 'All' && (
          <button onClick={() => setShowDeals(true)} className="mb-8 flex items-center gap-2 mx-auto text-orange-600 font-bold hover:underline">
            <Flame className="w-5 h-5" /> Show Today's Deals
          </button>
        )}

        {filteredItems.length === 0 ? (
          <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-8xl mb-4">🍕</div>
            <p className="text-gray-600 text-xl">No items found. Try a different search!</p>
          </motion.div>
        ) : (
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" variants={containerVariants} initial="hidden" animate="visible">
            {filteredItems.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <MenuItem item={item} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Menu;
