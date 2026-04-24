import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function LuxeButton({ to, children, variant = "primary", icon: Icon = ArrowRight, className = "" }) {
  const classes =
    variant === "primary"
      ? "bg-gold text-night shadow-glow hover:bg-champagne"
      : "border border-cream/20 bg-cream/8 text-cream hover:border-gold/70 hover:bg-gold/10";

  const content = (
    <>
      <span>{children}</span>
      <Icon size={18} strokeWidth={1.8} />
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-tech text-sm font-bold transition duration-300 ${classes} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-tech text-sm font-bold transition duration-300 ${classes} ${className}`}
      type="submit"
    >
      {content}
    </button>
  );
}
