import { Menu, ShoppingBag, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navItems } from "../data/siteData.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition duration-300 ${
        scrolled ? "bg-night/78 shadow-[0_8px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-cream/8 text-gold shadow-glow">
            <Sparkles size={19} />
          </span>
          <span className="leading-none">
            <span className="block font-display text-2xl font-semibold text-cream">Aurevia</span>
            <span className="block font-tech text-xs text-champagne/58">Atelier Cafe</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-cream/10 bg-cream/6 p-1 backdrop-blur-xl lg:flex">
          {navItems.slice(0, 7).map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 font-tech text-sm transition ${
                  isActive ? "bg-gold text-night" : "text-champagne/72 hover:bg-cream/10 hover:text-cream"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/order"
            className={({ isActive }) =>
              `inline-flex h-11 items-center gap-2 rounded-full px-4 font-tech text-sm transition ${
                isActive ? "bg-cream text-night" : "border border-gold/30 bg-gold/12 text-cream hover:bg-gold hover:text-night"
              }`
            }
          >
            <ShoppingBag size={17} />
            Order
          </NavLink>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/18 bg-cream/8 text-cream lg:hidden"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {open && (
        <div className="fixed inset-x-3 top-24 z-50 rounded-[2rem] border border-cream/12 bg-night/96 p-4 shadow-copper backdrop-blur-2xl lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 font-tech text-base transition ${
                    isActive ? "bg-gold text-night" : "bg-cream/6 text-champagne hover:bg-cream/10"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
