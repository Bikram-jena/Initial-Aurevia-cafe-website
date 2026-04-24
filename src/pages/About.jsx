import { motion } from "framer-motion";
import { ArrowRight, Eye, HandHeart, Sparkles } from "lucide-react";
import Footer from "../components/Footer.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { principles, timeline } from "../data/siteData.js";

export default function About() {
  return (
    <PageTransition className="page-pad premium-shell">
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="font-tech text-sm font-bold uppercase text-gold">Brand story</p>
            <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.94] text-cream sm:text-7xl">
              Built for the new ritual of luxury coffee.
            </h1>
            <p className="mt-6 text-lg leading-8 text-champagne/76">
              Aurevia began as a question: what would a cafe feel like if coffee was treated with the discipline of a fashion house, the curiosity of a gallery, and the precision of a private club?
            </p>
          </div>
          <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-cream/12">
            <img
              className="absolute inset-0 h-full w-full object-cover image-treatment"
              src="https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?auto=format&fit=crop&w=1400&q=86"
              alt="Coffee craftsmanship"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
            <motion.div
              className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-gold/25 bg-night/76 p-6 backdrop-blur-xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              <p className="font-tech text-sm text-gold">Founder vision</p>
              <p className="mt-2 font-display text-3xl font-semibold text-cream">
                "The future of hospitality is not faster service. It is deeper presence."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-cream/10 bg-carbon/72 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Philosophy"
            title="Luxury is measured in attention."
            text="The cafe is organized around sensory calm, intelligent service, rare ingredients, and visual restraint. Every touchpoint has a reason."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="glass h-full rounded-[1.5rem] p-6 transition duration-300 hover:-translate-y-2 hover:border-gold/40">
                  <Icon className="text-gold" size={28} />
                  <h3 className="mt-6 font-display text-3xl font-semibold text-cream">{title}</h3>
                  <p className="mt-4 leading-7 text-champagne/68">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeader
              eyebrow="Journey timeline"
              title="A visit composed like a private screening."
              text="Guests are guided through a sequence of atmosphere, selection, craft, and residency."
            />
          </div>
          <div className="relative">
            <div className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-gold via-copper to-transparent" />
            <div className="space-y-7">
              {timeline.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08}>
                  <article className="relative ml-14 rounded-[1.5rem] border border-cream/12 bg-cream/6 p-6">
                    <span className="absolute -left-[4.35rem] top-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-night font-tech text-sm font-bold text-gold">
                      {item.year}
                    </span>
                    <h3 className="font-display text-3xl font-semibold text-cream">{item.title}</h3>
                    <p className="mt-3 leading-7 text-champagne/70">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            { icon: Eye, title: "Visual Direction", text: "Copper, black glass, cream stone, and controlled light form a visual language that feels cinematic without shouting." },
            { icon: HandHeart, title: "Craftsmanship", text: "Our bar is designed as an atelier, where each drink is weighed, profiled, finished, and served with exact timing." },
            { icon: Sparkles, title: "Memorability", text: "Guests leave with a clear story: the drink, the room, the sound, the service, and the image they want to share." },
          ].map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="rounded-[1.5rem] border border-cream/12 bg-gradient-to-br from-cream/9 to-cream/4 p-7">
                <Icon className="text-gold" size={27} />
                <h3 className="mt-6 font-display text-3xl font-semibold text-cream">{title}</h3>
                <p className="mt-4 leading-7 text-champagne/70">{text}</p>
                <div className="mt-6 inline-flex items-center gap-2 font-tech text-sm text-gold">
                  Aurevia standard <ArrowRight size={16} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </PageTransition>
  );
}
