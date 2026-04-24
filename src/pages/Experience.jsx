import Footer from "../components/Footer.jsx";
import LuxeButton from "../components/LuxeButton.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { experiences } from "../data/siteData.js";

export default function Experience() {
  return (
    <PageTransition className="page-pad premium-shell">
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-cream/12">
            <img
              className="h-[68svh] min-h-[540px] w-full object-cover image-treatment"
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=86"
              alt="Luxury cafe ambience"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-night via-night/45 to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-3xl p-6 sm:p-10 lg:p-14">
              <p className="font-tech text-sm font-bold uppercase text-gold">Experience</p>
              <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.95] text-cream sm:text-7xl">
                The cafe as a living cultural room.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-champagne/76">
                Aurevia shifts across the day: morning workspace, afternoon salon, evening listening lounge, and private event destination.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Ambience zones"
            title="Every room has a different reason to stay."
            text="The experience is segmented for work, indulgence, performance, and private hosting."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {experiences.map(({ icon: Icon, title, text, image }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="group grid overflow-hidden rounded-[1.75rem] border border-cream/12 bg-cream/6 md:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative min-h-72 overflow-hidden">
                    <img className="absolute inset-0 h-full w-full object-cover image-treatment transition duration-700 group-hover:scale-110" src={image} alt={title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
                  </div>
                  <div className="p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/12 text-gold">
                      <Icon size={22} />
                    </span>
                    <h2 className="mt-6 font-display text-4xl font-semibold text-cream">{title}</h2>
                    <p className="mt-4 leading-8 text-champagne/70">{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {[
            ["Morning", "Quiet tables, rare pour overs, citrus breakfast plates, and soft natural light."],
            ["Afternoon", "Dessert theatre, gallery energy, meetings, and signature drinks built for social pauses."],
            ["After Dark", "Low light, listening sessions, private salons, mocktail pairings, and reserved service."],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="min-h-80 rounded-[1.5rem] border border-cream/12 bg-gradient-to-br from-gold/12 via-cream/5 to-teal/8 p-7">
                <p className="font-tech text-sm text-gold">0{index + 1}</p>
                <h3 className="mt-8 font-display text-5xl font-semibold text-cream">{title}</h3>
                <p className="mt-5 leading-8 text-champagne/72">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] border border-gold/20 bg-night/72 p-8 shadow-copper backdrop-blur-xl md:flex-row md:items-center">
            <div>
              <p className="font-tech text-sm font-bold text-gold">Private bookings</p>
              <h2 className="mt-3 font-display text-5xl font-semibold text-cream">Host the room people remember.</h2>
              <p className="mt-4 max-w-2xl leading-8 text-champagne/70">
                Book for launches, birthday salons, creative dinners, investor breakfasts, or a fully bespoke coffee tasting.
              </p>
            </div>
            <LuxeButton to="/reservations">Reserve the salon</LuxeButton>
          </div>
        </Reveal>
      </section>
      <Footer />
    </PageTransition>
  );
}
