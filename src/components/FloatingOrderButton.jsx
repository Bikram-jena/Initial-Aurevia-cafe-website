import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function FloatingOrderButton() {
  const location = useLocation();

  if (location.pathname === "/order") return null;

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-40"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.6 }}
    >
      <Link
        to="/order"
        className="group flex h-14 items-center gap-3 rounded-full border border-gold/40 bg-night/72 px-5 font-tech text-sm font-bold text-cream shadow-glow backdrop-blur-xl transition hover:bg-gold hover:text-night"
      >
        <ShoppingBag size={19} />
        <span className="hidden sm:inline">Order Online</span>
      </Link>
    </motion.div>
  );
}
