import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Footer from "../components/Footer.jsx";
import LuxeButton from "../components/LuxeButton.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

export default function Contact() {
  return (
    <PageTransition className="page-pad premium-shell">
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Contact"
            title="Find the room beneath the copper light."
            text="Visit the Arts District address, speak with the concierge, or send a note for private bookings and brand collaborations."
          />
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal>
            <div className="relative min-h-[580px] overflow-hidden rounded-[2rem] border border-cream/12 bg-carbon">
              <div className="absolute inset-0 animated-grid opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-teal/10" />
              <div className="absolute left-[18%] top-[24%] h-4 w-4 rounded-full bg-teal shadow-[0_0_40px_rgba(104,213,200,0.7)]" />
              <div className="absolute right-[22%] top-[42%] h-3 w-3 rounded-full bg-copper shadow-[0_0_34px_rgba(184,111,63,0.7)]" />
              <div className="absolute bottom-[23%] left-[45%] h-5 w-5 rounded-full bg-gold shadow-glow" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-gold/25 bg-night/76 p-6 backdrop-blur-xl">
                <p className="font-tech text-sm text-gold">Aurevia Atelier Cafe</p>
                <h2 className="mt-2 font-display text-4xl font-semibold text-cream">88 Meridian House, Arts District</h2>
                <p className="mt-3 leading-7 text-champagne/70">Valet arrival on Copper Lane. Private salon entrance by reservation.</p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal>
              <div className="glass rounded-[2rem] p-7">
                <h2 className="font-display text-4xl font-semibold text-cream">Concierge</h2>
                <div className="mt-6 space-y-4 text-champagne/72">
                  <p className="flex gap-3"><MapPin size={19} className="mt-0.5 text-gold" /> 88 Meridian House, Arts District</p>
                  <p className="flex gap-3"><Phone size={19} className="mt-0.5 text-gold" /> +1 212 555 0188</p>
                  <p className="flex gap-3"><Mail size={19} className="mt-0.5 text-gold" /> reservations@aurevia.cafe</p>
                  <p className="flex gap-3"><MessageCircle size={19} className="mt-0.5 text-gold" /> Private event desk available daily</p>
                  <a href="https://www.instagram.com/" className="flex gap-3 hover:text-gold"><Instagram size={19} className="mt-0.5 text-gold" /> @aureviaatelier</a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[2rem] border border-cream/12 bg-cream/6 p-7">
                <h2 className="flex items-center gap-3 font-display text-4xl font-semibold text-cream"><Clock className="text-gold" /> Hours</h2>
                <div className="mt-6 grid gap-3 text-sm text-champagne/72">
                  {[
                    ["Monday to Thursday", "8:00 AM - 11:00 PM"],
                    ["Friday", "8:00 AM - 1:00 AM"],
                    ["Saturday", "9:00 AM - 1:00 AM"],
                    ["Sunday", "9:00 AM - 10:00 PM"],
                  ].map(([day, time]) => (
                    <div key={day} className="flex items-center justify-between gap-4 border-b border-cream/10 pb-3">
                      <span>{day}</span>
                      <span className="font-tech text-gold">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <form className="rounded-[2rem] border border-cream/12 bg-night/64 p-7">
                <h2 className="font-display text-4xl font-semibold text-cream">Send a note</h2>
                <div className="mt-6 grid gap-4">
                  <input className="min-h-12 rounded-2xl border border-cream/12 bg-cream/6 px-4 text-cream outline-none focus:border-gold" placeholder="Name" />
                  <input className="min-h-12 rounded-2xl border border-cream/12 bg-cream/6 px-4 text-cream outline-none focus:border-gold" placeholder="Email" type="email" />
                  <textarea className="min-h-28 rounded-2xl border border-cream/12 bg-cream/6 px-4 py-3 text-cream outline-none focus:border-gold" placeholder="Message" />
                  <LuxeButton>Contact concierge</LuxeButton>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
      <Footer />
    </PageTransition>
  );
}
