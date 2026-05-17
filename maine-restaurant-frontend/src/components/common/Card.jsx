import { motion } from 'framer-motion';
import { cardVariants } from '../../animations/componentVariants';

const Card = ({
  children,
  className = '',
  onClick,
  hoverable = false
}) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${hoverable ? 'cursor-pointer' : ''} ${className}`}
      variants={cardVariants}
      initial="initial"
      whileHover={hoverable ? 'hover' : undefined}
      whileInView="in"
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

export default Card;