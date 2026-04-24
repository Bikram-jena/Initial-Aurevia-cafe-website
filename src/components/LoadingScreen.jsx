import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-night"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 animated-grid opacity-25" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <motion.div
          className="h-28 w-28 rounded-full border border-gold/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
        >
          <div className="m-4 h-20 w-20 rounded-full border border-teal/20" />
        </motion.div>
        <motion.p
          className="mt-8 font-display text-4xl font-semibold text-cream sm:text-5xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Aurevia
        </motion.p>
        <motion.div
          className="mt-4 h-px w-48 origin-left bg-gradient-to-r from-gold via-copper to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        />
        <motion.p
          className="mt-4 font-tech text-sm text-champagne/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          Atelier coffee. Future ritual.
        </motion.p>
      </div>
    </motion.div>
  );
}
