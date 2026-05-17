import { motion } from 'framer-motion';

const Map = ({ address, small }) => {
  const encoded = encodeURIComponent(address || '123 Main Street, New York, NY 10001, United States');
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="relative w-full" style={{ height: small ? '200px' : '400px' }}>
        <iframe
          src={`https://www.google.com/maps?q=${encoded}&output=embed`}
          width="100%"
          height={small ? "200" : "400"}
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Pizza King Location"
          className="absolute inset-0"
        />
      </div>
      {!small && <div className="p-4 bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center gap-3">
        <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
        <span className="font-medium">{address}</span>
      </div>}
    </motion.div>
  );
};

export default Map;