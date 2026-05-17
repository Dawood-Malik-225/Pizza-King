import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Pizza, Coffee, Wine, IceCream } from 'lucide-react';
import Button from '../common/Button';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=85',
    title: 'Fresh Pizza',
    subtitle: 'Hot & Delicious'
  },
  {
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=85',
    title: 'Juicy Burgers',
    subtitle: 'Made to Order'
  },
  {
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=1920&q=85',
    title: 'Crispy Fries',
    subtitle: 'Golden & Fresh'
  },
  {
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=1920&q=85',
    title: 'Cold Drinks',
    subtitle: 'Ice Cold Refreshment'
  },
  {
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=1920&q=85',
    title: 'Sweet Desserts',
    subtitle: 'End Your Meal Right'
  }
];

const SLIDE_INTERVAL = 4000;

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <motion.div className="inline-flex items-center gap-2 bg-orange-500/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6 border border-orange-500/30" initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
              <Pizza className="w-5 h-5 text-orange-400" />
              <span className="text-orange-400 font-bold uppercase tracking-wider text-sm">Fresh & Hot</span>
            </motion.div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.h1 key={currentSlide} className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.5 }}>
              <span className="text-white">{heroSlides[currentSlide].title}</span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
                {heroSlides[currentSlide].subtitle}
              </span>
            </motion.h1>
          </AnimatePresence>

          <motion.p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
            Fresh pizzas, juicy burgers, crispy fries & more! <span className="text-orange-400 font-bold">Delivered in 30 mins!</span>
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}>
            <Link to="/menu">
              <motion.button className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-bold text-lg overflow-hidden" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <span className="relative z-10 flex items-center gap-2">
                  Order Now <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 0.5 }}><ArrowRight className="w-5 h-5" /></motion.span>
                </span>
                <motion.div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500" initial={{ x: '-100%' }} whileHover={{ x: 0 }} transition={{ duration: 0.3 }} />
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button className="group px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-bold text-lg border-2 border-white/30 hover:bg-white/20 transition-colors flex items-center gap-2" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Phone className="w-5 h-5" /> Contact Us
              </motion.button>
            </Link>
          </motion.div>

          <motion.div className="mt-12 flex flex-wrap justify-center gap-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            {[
              { value: '50+', label: 'Menu Items' },
              { value: '30min', label: 'Fast Delivery' },
              { value: '4.9', label: 'Rating' }
            ].map((stat, index) => (
              <motion.div key={stat.label} className="text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + index * 0.2 }}>
                <p className="text-3xl md:text-4xl font-black text-white">{stat.value}</p>
                <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 flex justify-center gap-3">
            {heroSlides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} className={`w-3 h-3 rounded-full transition-all ${currentSlide === i ? 'bg-orange-500 w-8' : 'bg-white/50'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;