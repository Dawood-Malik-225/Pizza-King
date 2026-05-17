import { motion } from 'framer-motion';

const ChefSection = ({ chefs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {chefs.map((chef, index) => (
        <motion.div
          key={chef.id}
          className="relative group overflow-hidden rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -5 }}
        >
          <div className="relative h-80 overflow-hidden">
            <motion.img
              src={chef.image}
              alt={chef.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-bold mb-1">{chef.name}</h3>
              <p className="text-orange-400 font-semibold">{chef.role}</p>
              <p className="text-gray-300 text-sm mt-2">{chef.bio}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ChefSection;