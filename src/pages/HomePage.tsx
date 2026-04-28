import Hero from '../components/layout/Hero';
import CategoryGrid from '../components/layout/CategoryGrid';
import { motion } from 'motion/react';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <CategoryGrid />
    </motion.div>
  );
}
