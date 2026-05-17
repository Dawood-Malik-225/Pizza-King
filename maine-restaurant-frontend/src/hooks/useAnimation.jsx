import { useAnimation } from 'framer-motion';

export const useAnimationControls = () => {
  const controls = useAnimation();

  const fadeInUp = async () => {
    await controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    });
  };

  const fadeOut = async () => {
    await controls.start({
      opacity: 0,
      transition: { duration: 0.3 }
    });
  };

  return { controls, fadeInUp, fadeOut };
};

export const useScrollAnimation = (threshold = 0.1) => {
  const controls = useAnimation();

  const scrollToView = async () => {
    await controls.start('visible');
  };

  return { controls, scrollToView };
};