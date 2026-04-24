import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import Footer from "../components/Footer.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { menuCategories } from "../data/siteData.js";

export default function Menu() {
  const [active, setActive] = useState(menuCategories[0].name);
  const activeCategory = useMemo(() => menuCategories.find((category) => category.name === active), [active]);

  return (
    <PageTransition className="page-pad premium-shell">
      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHeader
            eyebrow="Menu collection"
            title="A menu with the posture of a luxury atelier."
            text="Browse categories shaped for morning focus, afternoon indulgence, and after dark reservations."
          />
          <Reveal>
            <div className="rounded-[2rem] border border-cream/12 bg-cream/6 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {menuCategories.map(({ name, icon: Icon }) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setActive(name)}
                    className={`flex min-h-16 items-center gap-3 rounded-2xl px-4 text-left font-tech text-sm font-bold transition ${
                      active === name ? "bg-gold text-night shadow-glow" : "bg-night/50 text-champagne hover:bg-cream/10 hover:text-cream"
                    }`}
                  >
                    <Icon size={19} />
                    {name}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            key={activeCategory.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid gap-5 md:grid-cols-2"
          >
            {activeCategory.items.map((item, index) => (
              <article
                key={item.name}
                className="group relative overflow-hidden rounded-[1.5rem] border border-cream/12 bg-gradient-to-br from-cream/9 to-cream/4 p-6 transition duration-500 hover:-translate-y-2 hover:border-gold/45"
              >
                <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-gold/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-5">
                  <div>
                    <p className="font-tech text-xs font-bold text-gold">0{index + 1} / {activeCategory.name}</p>
                    <h2 className="mt-3 font-display text-3xl font-semibold text-cream">{item.name}</h2>
                    <p className="mt-3 max-w-xl leading-7 text-champagne/70">{item.detail}</p>
                  </div>
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/12 font-tech text-lg font-bold text-gold">
                    {item.price}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-cream/12 bg-carbon/75 lg:grid-cols-[1fr_0.9fr]">
            <div className="p-8 md:p-12">
              <p className="font-tech text-sm font-bold text-gold">Premium specials</p>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-cream">Founder Flight and after dark pairings are prepared by reservation.</h2>
              <p className="mt-5 max-w-2xl leading-8 text-champagne/70">
                The highest tier of the menu changes weekly with bean availability, patisserie production, and guest occasion.
              </p>
            </div>
            <div className="relative min-h-[360px]">
              <img
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1100&q=86"
                alt="Rare coffee tasting"
                className="absolute inset-0 h-full w-full object-cover image-treatment"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-carbon via-transparent to-transparent" />
            </div>
          </div>
        </Reveal>
      </section>
      <Footer />
    </PageTransition>
  );
}
