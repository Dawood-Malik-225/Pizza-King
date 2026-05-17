import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Clock, Pizza, Beef, Wine, IceCream, Phone, MapPin, ArrowRight, ShoppingBag, Truck, Award, Heart } from 'lucide-react';
import Hero from '../components/layout/Hero';
import MenuItem from '../components/menu/MenuItem';
import Button from '../components/common/Button';
import { FEATURED_MENU_ITEMS, TESTIMONIALS, OPENING_HOURS, DEALS } from '../utils/constants';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatDate';

const Home = () => {
  const { addItem } = useCart();

  const categories = [
    { icon: Pizza, label: 'Pizza', color: 'from-red-500 to-orange-500', count: '10+' },
    { icon: Beef, label: 'Burgers', color: 'from-yellow-500 to-orange-500', count: '10+' },
    { icon: Wine, label: 'Drinks', color: 'from-blue-500 to-cyan-500', count: '10+' },
    { icon: IceCream, label: 'Desserts', color: 'from-pink-500 to-rose-500', count: '10+' }
  ];

  const whyChooseUs = [
    { icon: Truck, title: 'Fast Delivery', desc: '30 minutes or less' },
    { icon: Award, title: 'Best Quality', desc: 'Fresh ingredients daily' },
    { icon: Heart, title: 'Made with Love', desc: 'Every order crafted with care' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 via-white to-red-50">
      <Hero />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why <span className="text-orange-600">Pizza King</span>?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">We're not just another fast food joint. We're serving happiness, one slice at a time!</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {categories.map((cat, index) => (
              <motion.div key={cat.label} className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl" variants={itemVariants} whileHover={{ y: -5 }}>
                <motion.div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center`} whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                  <cat.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{cat.label}</h3>
                <p className="text-3xl font-bold text-orange-600">{cat.count}</p>
                <p className="text-gray-500 text-sm">Items</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div key={item.title} className="flex items-start gap-4 p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl" variants={itemVariants} whileHover={{ x: 10 }}>
                <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-orange-200 font-bold uppercase tracking-widest text-sm mb-4 block">Hot Deals</span>
              <h2 className="text-4xl md:text-5xl font-black mb-6">Get 20% Off Your First Order!</h2>
              <p className="text-lg text-orange-100 mb-8">Use code <span className="font-bold text-white">PIZZA20</span> at checkout. Valid for online orders only.</p>
              <Link to="/menu">
                <motion.button className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  Order Now <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-4" initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              {DEALS.map((deal) => (
                <div key={deal.id} className="bg-white rounded-xl overflow-hidden">
                  <img src={deal.image} alt={deal.title} className="w-full h-32 object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80'; }} />
                  <div className="p-3">
                    <p className="font-bold text-gray-900 text-sm">{deal.title}</p>
                    <p className="text-orange-600 font-black">{formatCurrency(deal.dealPrice)}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4 block">Bestsellers</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Popular <span className="text-orange-600">Choices</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our most loved dishes that keep customers coming back for more!</p>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {FEATURED_MENU_ITEMS.map((item, index) => (
              <motion.div key={item.id} variants={itemVariants}>
                <MenuItem item={item} index={index} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center mt-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <Link to="/menu">
              <Button variant="primary" size="lg" icon={ShoppingBag}>View Full Menu</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Our <span className="text-orange-600">Customers</span> Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div key={testimonial.id} className="bg-white rounded-2xl shadow-lg p-8 relative" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} whileHover={{ y: -5 }}>
                <motion.div className="absolute -top-4 left-8 text-8xl text-orange-100" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}>"</motion.div>
                <div className="flex mb-4 relative z-10">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 relative z-10 italic">"{testimonial.text}"</p>
                <p className="font-bold text-gray-800">- {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block">Opening Hours</span>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Come Visit Us!</h2>
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8">
                {Object.entries(OPENING_HOURS).map(([day, hours], index) => (
                  <motion.div key={day} className="flex justify-between py-3 border-b border-orange-100 last:border-b-0" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                    <span className="font-semibold text-gray-800 capitalize flex items-center gap-2"><Clock className="w-4 h-4 text-orange-500" />{day}</span>
                    <span className="text-gray-600">{hours.open} - {hours.close}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block">Contact Us</span>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Get In Touch!</h2>
              <div className="space-y-6">
                <motion.div className="flex items-start gap-4 p-4 bg-orange-50 rounded-xl" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} whileHover={{ x: 10 }}>
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0"><MapPin className="w-6 h-6 text-white" /></div>
                  <div><h4 className="font-bold text-gray-800 mb-1">Location</h4><p className="text-gray-600">123 Food Street, Fast Food City, FC 12345</p></div>
                </motion.div>
                <motion.div className="flex items-start gap-4 p-4 bg-red-50 rounded-xl" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} whileHover={{ x: 10 }}>
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0"><Phone className="w-6 h-6 text-white" /></div>
                  <div><h4 className="font-bold text-gray-800 mb-1">Phone</h4><p className="text-gray-600">+1 (555) 123-4567</p></div>
                </motion.div>
                <motion.div className="flex items-start gap-4 p-4 bg-yellow-50 rounded-xl" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} whileHover={{ x: 10 }}>
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0"><Clock className="w-6 h-6 text-white" /></div>
                  <div><h4 className="font-bold text-gray-800 mb-1">Delivery</h4><p className="text-gray-600">We deliver in 30 minutes or less!</p></div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;