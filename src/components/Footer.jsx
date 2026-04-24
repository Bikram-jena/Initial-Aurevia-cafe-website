import { Instagram, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative border-t border-cream/10 bg-carbon/85 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-cream/8 text-gold">
              <Sparkles size={19} />
            </span>
            <span>
              <span className="block font-display text-2xl font-semibold text-cream">Aurevia</span>
              <span className="block font-tech text-sm text-champagne/58">Atelier Cafe</span>
            </span>
          </div>
          <p className="mt-5 max-w-md leading-7 text-champagne/66">
            A luxury cafe destination for coffee rituals, modern art, private gatherings, and late evening conversations.
          </p>
        </div>
        <div>
          <h3 className="font-tech text-sm font-bold text-gold">Visit</h3>
          <div className="mt-4 space-y-3 text-sm text-champagne/72">
            <p className="flex gap-3"><MapPin size={17} className="mt-0.5 text-gold" /> 88 Meridian House, Arts District</p>
            <p className="flex gap-3"><Phone size={17} className="mt-0.5 text-gold" /> +1 212 555 0188</p>
            <p className="flex gap-3"><Mail size={17} className="mt-0.5 text-gold" /> reservations@aurevia.cafe</p>
          </div>
        </div>
        <div>
          <h3 className="font-tech text-sm font-bold text-gold">Move Through</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-champagne/72">
            {["Menu", "Experience", "Gallery", "Reservations"].map((label) => (
              <Link key={label} to={`/${label === "Reservations" ? "reservations" : label.toLowerCase()}`} className="hover:text-gold">
                {label}
              </Link>
            ))}
          </div>
          <a href="https://www.instagram.com/" className="mt-5 inline-flex items-center gap-2 text-sm text-champagne/72 hover:text-gold">
            <Instagram size={17} /> Social atelier
          </a>
        </div>
      </div>
    </footer>
  );
}
