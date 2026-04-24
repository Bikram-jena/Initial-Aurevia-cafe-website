import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import Footer from "../components/Footer.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { galleryImages } from "../data/siteData.js";

const heightBySpan = {
  short: "h-72",
  medium: "h-96",
  tall: "h-[34rem]",
};

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <PageTransition className="page-pad premium-shell">
      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Gallery"
            title="The images guests take before the first sip."
            text="A masonry view of ambience, coffee rituals, dessert theatre, private rooms, and the visual language of Aurevia."
            align="center"
          />
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="masonry">
            {galleryImages.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 0.05} className="mb-4">
                <button
                  type="button"
                  onClick={() => setActive(item)}
                  className={`group relative w-full overflow-hidden rounded-[1.5rem] border border-cream/12 bg-cream/5 text-left ${heightBySpan[item.span]}`}
                >
                  <img
                    className="h-full w-full object-cover image-treatment transition duration-700 group-hover:scale-110"
                    src={item.image}
                    alt={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/82 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                  <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-6 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-tech text-sm text-gold">Aurevia frame</p>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-cream">{item.title}</h2>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-night/88 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-gold/25 bg-carbon"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-night/72 text-cream backdrop-blur-xl"
                type="button"
                aria-label="Close preview"
                onClick={() => setActive(null)}
              >
                <X size={20} />
              </button>
              <img className="max-h-[78svh] w-full object-cover image-treatment" src={active.image} alt={active.title} />
              <div className="p-6">
                <p className="font-tech text-sm text-gold">Lightbox preview</p>
                <h2 className="mt-2 font-display text-4xl font-semibold text-cream">{active.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </PageTransition>
  );
}
