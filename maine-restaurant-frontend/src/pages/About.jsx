import { motion } from 'framer-motion';
import { Award, Clock, Users, Heart, Pizza, Coffee, Star } from 'lucide-react';
import AboutCard from '../components/about/AboutCard';
import ChefSection from '../components/about/ChefSection';

const About = () => {
  const features = [
    {
      icon: Pizza,
      title: 'Fresh Ingredients',
      description: 'We source the freshest ingredients daily to ensure quality in every bite.'
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Hot food delivered to your door in 30 minutes or less, guaranteed!'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Voted #1 Pizza in the city for 5 consecutive years by our loyal customers.'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every pizza is crafted with passion and care by our expert chefs.'
    }
  ];

  const chefs = [
    {
      id: 1,
      name: 'Chef Marco',
      role: 'Pizza Specialist',
      bio: '20 years of pizza making experience, trained in Naples, Italy.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80'
    },
    {
      id: 2,
      name: 'Chef Sarah',
      role: 'Dessert Chef',
      bio: 'Award-winning pastry chef known for her amazing desserts.',
      image: 'https://images.unsplash.com/photo-1583394293214-28ez1c13c24b?w=400&q=80'
    },
    {
      id: 3,
      name: 'Chef Mike',
      role: 'Burger Master',
      bio: 'Grill expert creating the juiciest burgers in town.',
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 pt-24">
      <section className="py-20 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-orange-200 font-bold uppercase tracking-widest text-sm mb-4 block">
              About Us
            </span>
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Our <span className="text-yellow-300">Story</span>
            </h1>
            <p className="text-xl text-orange-100">
              From a small kitchen to your favorite pizza place - our journey of passion and flavor!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">
                Our Beginning
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Started in 2010 with a <span className="text-orange-600">Dream</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Pizza King was born from a simple dream - to create the most delicious pizza in town. 
                What started as a small family kitchen has grown into the most loved fast food destination in the city!
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our secret? We never compromised on quality. Every ingredient is hand-selected, every recipe 
                perfected over years of experimentation, and every pizza made with love.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we serve over 500 customers daily, but our mission remains the same - 
                bring joy through food, one slice at a time!
              </p>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a6fc?w=600&q=80"
                alt="Our Kitchen"
                className="rounded-2xl shadow-2xl"
              />
              <motion.div
                className="absolute -bottom-6 -left-6 bg-gradient-to-br from-orange-500 to-red-500 text-white p-6 rounded-xl shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: 'spring' }}
              >
                <p className="text-4xl font-black">14+</p>
                <p className="text-sm">Years of Excellence</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">
              What We Offer
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-orange-600">Pizza King</span>?
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div key={feature.title} variants={itemVariants}>
                <AboutCard icon={feature.icon} title={feature.title} description={feature.description} index={index} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-orange-600 font-bold uppercase tracking-widest text-sm mb-4">
              Our Team
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="text-orange-600">Chefs</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The talented people behind our amazing food
            </p>
          </motion.div>

          <ChefSection chefs={chefs} />
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Star className="w-16 h-16 mx-auto mb-6 text-yellow-200" />
            <h2 className="text-4xl font-black mb-6">Our Mission</h2>
            <p className="text-xl text-orange-100 italic">
              "To serve happiness through delicious, fresh, and affordable food that brings 
              people together and creates lasting memories."
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500K+', label: 'Happy Customers' },
              { value: '50+', label: 'Menu Items' },
              { value: '14+', label: 'Years Experience' },
              { value: '4.9', label: 'Average Rating' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-4xl md:text-5xl font-black text-orange-500">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;