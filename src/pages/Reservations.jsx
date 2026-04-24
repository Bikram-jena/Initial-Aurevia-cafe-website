import { CheckCircle2, Clock, MessageSquareText, Users } from "lucide-react";
import { useState } from "react";
import Footer from "../components/Footer.jsx";
import LuxeButton from "../components/LuxeButton.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <PageTransition className="page-pad premium-shell">
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader
              eyebrow="Reservations"
              title="Reserve the table that changes the evening."
              text="Choose a lounge, atelier table, workspace zone, or private salon request. Concierge confirmation follows with seating notes."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Users, label: "1 to 12 guests" },
                { icon: Clock, label: "All day service" },
                { icon: MessageSquareText, label: "Custom requests" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-2xl border border-cream/12 bg-cream/6 p-5">
                  <Icon className="text-gold" size={23} />
                  <p className="mt-4 font-tech text-sm font-bold text-champagne">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <Reveal>
            <form onSubmit={handleSubmit} className="glass rounded-[2rem] p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm text-champagne/72">
                  Full name
                  <input required className="min-h-12 rounded-2xl border border-cream/12 bg-night/60 px-4 text-cream outline-none focus:border-gold" placeholder="Your name" />
                </label>
                <label className="grid gap-2 text-sm text-champagne/72">
                  Email
                  <input required type="email" className="min-h-12 rounded-2xl border border-cream/12 bg-night/60 px-4 text-cream outline-none focus:border-gold" placeholder="you@example.com" />
                </label>
                <label className="grid gap-2 text-sm text-champagne/72">
                  Date
                  <input required type="date" className="min-h-12 rounded-2xl border border-cream/12 bg-night/60 px-4 text-cream outline-none focus:border-gold" />
                </label>
                <label className="grid gap-2 text-sm text-champagne/72">
                  Time
                  <input required type="time" className="min-h-12 rounded-2xl border border-cream/12 bg-night/60 px-4 text-cream outline-none focus:border-gold" />
                </label>
                <label className="grid gap-2 text-sm text-champagne/72">
                  Guests
                  <select className="min-h-12 rounded-2xl border border-cream/12 bg-night/60 px-4 text-cream outline-none focus:border-gold">
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
                      <option key={count}>{count} guest{count > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2 text-sm text-champagne/72">
                  Occasion
                  <select className="min-h-12 rounded-2xl border border-cream/12 bg-night/60 px-4 text-cream outline-none focus:border-gold">
                    {["Lounge visit", "Workspace", "Date night", "Private salon", "Brand event"].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2 text-sm text-champagne/72 sm:col-span-2">
                  Special requests
                  <textarea className="min-h-32 rounded-2xl border border-cream/12 bg-night/60 px-4 py-3 text-cream outline-none focus:border-gold" placeholder="Seating preference, allergies, tasting notes, celebration details" />
                </label>
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <LuxeButton>Request reservation</LuxeButton>
                {submitted && (
                  <p className="flex items-center gap-2 font-tech text-sm text-teal">
                    <CheckCircle2 size={18} /> Request captured
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Atelier Bar", "Front-row seats for coffee craft, tasting flights, and fast signature service."],
            ["Velvet Lounge", "Low seating, soft acoustics, and table service for long-form conversation."],
            ["Private Salon", "A secluded room for launches, celebrations, and custom menu experiences."],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="rounded-[1.5rem] border border-cream/12 bg-cream/6 p-7">
                <p className="font-tech text-sm text-gold">Seat 0{index + 1}</p>
                <h2 className="mt-5 font-display text-4xl font-semibold text-cream">{title}</h2>
                <p className="mt-4 leading-7 text-champagne/70">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </PageTransition>
  );
}
