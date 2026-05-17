import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Pizza } from 'lucide-react';
import { RESTAURANT_INFO, OPENING_HOURS, SOCIAL_LINKS } from '../../utils/constants';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Pizza className="w-10 h-10 text-orange-500" />
              <span className="text-3xl font-black">
                <span className="text-orange-500">Pizza</span>
                <span className="text-white">King</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Serving delicious pizzas, burgers, and more since 2010. 
              Quality food, fast delivery, happy customers!
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: SOCIAL_LINKS.facebook, color: 'hover:bg-blue-600' },
                { icon: Instagram, href: SOCIAL_LINKS.instagram, color: 'hover:bg-pink-600' },
                { icon: Twitter, href: SOCIAL_LINKS.twitter, color: 'hover:bg-blue-400' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 bg-gray-800 rounded-full hover:bg-orange-500 transition-all duration-300 ${social.color}`}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-6 text-orange-500">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { path: '/', label: 'Home' },
                { path: '/menu', label: 'Our Menu' },
                { path: '/about', label: 'About Us' },
                { path: '/reservations', label: 'Order Online' },
                { path: '/contact', label: 'Contact' }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-orange-500 transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-orange-500 rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-6 text-orange-500">Opening Hours</h4>
            <ul className="space-y-3">
              {Object.entries(OPENING_HOURS).map(([day, hours]) => (
                <li key={day} className="flex justify-between text-gray-400">
                  <span className="capitalize font-medium">{day}</span>
                  <span className="text-white">{hours.open} - {hours.close}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-xl font-bold mb-6 text-orange-500">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <span className="text-gray-400">{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-gray-400">{RESTAURANT_INFO.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-gray-400">{RESTAURANT_INFO.email}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <span className="text-gray-400">Delivery in 30 mins!</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 mt-12 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500">
              &copy; {new Date().getFullYear()} Pizza King. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <Link to="#" className="hover:text-orange-500 transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-orange-500 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;