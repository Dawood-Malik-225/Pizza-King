export const buttonVariants = {
  initial: { scale: 1 },
  hover: { scale: 1.05 },
  tap: { scale: 0.95 }
};

export const cardVariants = {
  initial: { opacity: 0, y: 30 },
  in: { opacity: 1, y: 0 },
  hover: { scale: 1.03, boxShadow: '0 10px 25px rgba(0,0,0,0.15)' }
};

export const inputVariants = {
  initial: { scale: 1, borderColor: '#e5e7eb' },
  focus: { scale: 1.02, borderColor: '#d97706' }
};

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
};

export const fadeIn = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  transition: { duration: 0.3 }
};

export const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  in: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
};

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  in: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  in: { opacity: 1, scale: 1 },
  transition: { duration: 0.3, ease: 'easeOut' }
};