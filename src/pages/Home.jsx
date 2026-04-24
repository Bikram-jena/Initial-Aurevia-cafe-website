import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Coffee, Quote, ShoppingBag, Star } from "lucide-react";
import Footer from "../components/Footer.jsx";
import LuxeButton from "../components/LuxeButton.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { featuredDrinks, heroStats, serviceSignals, testimonials } from "../data/siteData.js";

export default function Home() {
  return (
    <PageTransition>
      <section className="premium-shell hero-media relative min-h-[88svh] px-4 pb-12 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="noise-layer" />
        <div className="absolute inset-0 animated-grid opacity-20" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10">
            <motion.p
              className="inline-flex rounded-full border border-gold/30 bg-cream/8 px-4 py-2 font-tech text-sm font-semibold text-gold backdrop-blur-xl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              Coffee, art, technology, and luxury lifestyle
            </motion.p>
            <motion.h1
              className="mt-7 max-w-4xl font-display text-6xl font-semibold leading-[0.92] text-cream sm:text-7xl lg:text-8xl"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              Aurevia Atelier Cafe
            </motion.h1>
            <motion.p
              className="mt-6 max-w-2xl text-lg leading-8 text-champagne/78 sm:text-xl"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              A future-facing cafe salon where rare coffee, cinematic interiors, and precision service turn every visit into a collectible ritual.
            </motion.p>
            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.65 }}
            >
              <LuxeButton to="/reservations" icon={CalendarCheck}>Reserve a table</LuxeButton>
              <LuxeButton to="/order" variant="secondary" icon={ShoppingBag}>Order signature drinks</LuxeButton>
            </motion.div>
            <motion.div
              className="mt-10 grid max-w-2xl grid-cols-3 gap-3"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.78 }}
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-4">
                  <p className="font-tech text-2xl font-bold text-gold">{stat.value}</p>
                  <p className="mt-1 text-xs leading-5 text-champagne/65">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="hero-vessel relative z-10 hidden lg:block"
            initial={{ opacity: 0, scale: 0.96, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-10 clip-corner overflow-hidden border border-cream/16 bg-night/50 shadow-copper backdrop-blur-xl">
              <img
                className="h-full w-full object-cover image-treatment"
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1100&q=86"
                alt="Premium coffee ritual"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-14 left-0 max-w-xs rounded-3xl border border-gold/25 bg-night/78 p-5 shadow-glow backdrop-blur-xl">
              <p className="font-tech text-sm font-semibold text-gold">Tonight at 8</p>
              <p className="mt-2 font-display text-2xl font-semibold text-cream">Vinyl Espresso Session</p>
              <p className="mt-2 text-sm leading-6 text-champagne/70">Reserved lounge seating, dessert pairings, and live projection art.</p>
            </div>
            <div className="absolute right-6 top-12 rounded-full border border-teal/25 bg-teal/10 px-5 py-3 font-tech text-sm text-teal backdrop-blur-xl">
              Private salon available
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Featured collection"
            title="Signature drinks designed like limited edition objects."
            text="Every drink balances origin, texture, scent, temperature, vessel, and visual finish."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {featuredDrinks.map((drink, index) => (
              <Reveal key={drink.name} delay={index * 0.08}>
                <article className="group overflow-hidden rounded-[1.75rem] border border-cream/12 bg-cream/6 transition duration-500 hover:-translate-y-2 hover:border-gold/45 hover:bg-cream/10">
                  <div className="relative h-64 overflow-hidden">
                    <img className="h-full w-full object-cover image-treatment transition duration-700 group-hover:scale-110" src={drink.image} alt={drink.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent" />
                    <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 font-tech text-sm font-bold text-night">{drink.price}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-3xl font-semibold text-cream">{drink.name}</h3>
                    <p className="mt-3 leading-7 text-champagne/70">{drink.description}</p>
                    <div className="mt-5 inline-flex items-center gap-2 font-tech text-sm text-gold">
                      Explore ritual <ArrowRight size={16} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-cream/10 bg-carbon/70 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {serviceSignals.map(({ icon: Icon, label }, index) => (
            <Reveal key={label} delay={index * 0.05}>
              <div className="flex min-h-28 items-center gap-4 rounded-2xl border border-cream/10 bg-night/52 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold">
                  <Icon size={20} />
                </span>
                <p className="font-tech text-sm font-semibold text-champagne">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-cream/12">
              <img
                className="absolute inset-0 h-full w-full object-cover image-treatment"
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1300&q=86"
                alt="Aurevia lounge interior"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-cream/14 bg-night/72 p-6 backdrop-blur-xl">
                <p className="font-tech text-sm text-gold">Customer highlight</p>
                <p className="mt-2 font-display text-3xl font-semibold text-cream">"The room understands the camera without losing its soul."</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeader
              eyebrow="Seen and remembered"
              title="An ambience built for private moments and public envy."
              text="From the first copper reflection to the last dessert course, Aurevia is tuned for guests who expect a setting worth returning to and sharing."
            />
            <div className="mt-10 grid gap-4">
              {testimonials.map((item, index) => (
                <Reveal key={item.name} delay={index * 0.08}>
                  <motion.article
                    className="glass rounded-[1.5rem] p-6"
                    whileHover={{ x: 8 }}
                    transition={{ type: "spring", stiffness: 180, damping: 18 }}
                  >
                    <Quote className="text-gold" size={24} />
                    <p className="mt-4 text-lg leading-8 text-champagne/82">{item.quote}</p>
                    <div className="mt-5 flex items-center gap-3">
                      <div className="flex text-gold">
                        {[...Array(5)].map((_, starIndex) => <Star key={starIndex} size={15} fill="currentColor" />)}
                      </div>
                      <p className="font-tech text-sm text-champagne/65">{item.name} / {item.role}</p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-gold/20 bg-gradient-to-r from-gold/16 via-cream/8 to-teal/10 p-8 md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <p className="font-tech text-sm font-bold text-gold">Aurevia Notes</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">Private drops, event previews, and tasting invitations.</h2>
              </div>
              <form className="flex w-full flex-col gap-3 sm:min-w-[380px] sm:flex-row">
                <input
                  className="min-h-12 flex-1 rounded-full border border-cream/12 bg-night/55 px-5 text-cream outline-none transition placeholder:text-champagne/42 focus:border-gold"
                  type="email"
                  placeholder="Email address"
                />
                <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 font-tech text-sm font-bold text-night transition hover:bg-champagne" type="submit">
                  Join list <Coffee size={17} />
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </section>
      <Footer />
    </PageTransition>
  );
}
