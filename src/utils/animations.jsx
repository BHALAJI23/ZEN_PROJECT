import { motion } from 'framer-motion';

export const pageVariants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { type: 'spring', damping: 25, stiffness: 200 } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.2 } }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', damping: 25, stiffness: 200 } }
};

export const HoverCard = ({ children, className = '' }) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.01 }}
    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    className={`bg-[#FFFCF9] border rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}
  >
    {children}
  </motion.div>
);
