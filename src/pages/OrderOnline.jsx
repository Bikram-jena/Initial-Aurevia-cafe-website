import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import Footer from "../components/Footer.jsx";
import PageTransition from "../components/PageTransition.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { orderProducts } from "../data/siteData.js";

export default function OrderOnline() {
  const [cart, setCart] = useState({});
  const items = useMemo(
    () => orderProducts.filter((product) => cart[product.id]).map((product) => ({ ...product, quantity: cart[product.id] })),
    [cart]
  );
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function add(id) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  }

  function remove(id) {
    setCart((current) => {
      const next = { ...current };
      if (!next[id] || next[id] === 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  }

  function clear(id) {
    setCart((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  return (
    <PageTransition className="page-pad premium-shell">
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr]">
          <SectionHeader
            eyebrow="Order online"
            title="Bring the atelier ritual with you."
            text="A polished ordering flow for signature drinks, breakfast pieces, desserts, and premium combos."
          />
          <Reveal>
            <div className="rounded-[2rem] border border-gold/20 bg-gradient-to-br from-gold/16 via-cream/7 to-teal/10 p-7">
              <ShoppingBag className="text-gold" size={28} />
              <h2 className="mt-5 font-display text-4xl font-semibold text-cream">Featured combo</h2>
              <p className="mt-3 leading-7 text-champagne/72">Nebula Macchiato, mirror glaze dessert, and priority pickup window.</p>
              <button
                type="button"
                onClick={() => {
                  add(1);
                  add(2);
                }}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 font-tech text-sm font-bold text-night transition hover:bg-champagne"
              >
                Add combo
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_380px]">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {orderProducts.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 0.05}>
                <article className="group overflow-hidden rounded-[1.5rem] border border-cream/12 bg-cream/6 transition duration-500 hover:-translate-y-2 hover:border-gold/40">
                  <div className="relative h-56 overflow-hidden">
                    <img className="h-full w-full object-cover image-treatment transition duration-700 group-hover:scale-110" src={product.image} alt={product.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-night/70 px-3 py-1 font-tech text-xs text-champagne backdrop-blur-xl">{product.category}</span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <h2 className="font-display text-3xl font-semibold text-cream">{product.name}</h2>
                      <p className="font-tech text-lg font-bold text-gold">${product.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => add(product.id)}
                      className="mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-gold/35 bg-gold/12 font-tech text-sm font-bold text-cream transition hover:bg-gold hover:text-night"
                    >
                      <Plus size={17} /> Add to cart
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <aside className="h-fit rounded-[2rem] border border-cream/12 bg-night/76 p-6 shadow-copper backdrop-blur-xl lg:sticky lg:top-24">
            <h2 className="font-display text-4xl font-semibold text-cream">Cart</h2>
            <div className="mt-5 space-y-4">
              {items.length === 0 && <p className="rounded-2xl bg-cream/6 p-5 text-sm leading-6 text-champagne/62">Select signature items to preview the checkout experience.</p>}
              {items.map((item) => (
                <div key={item.id} className="rounded-2xl border border-cream/10 bg-cream/6 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-tech text-sm font-bold text-cream">{item.name}</p>
                      <p className="mt-1 text-sm text-champagne/58">${item.price} each</p>
                    </div>
                    <button type="button" className="text-champagne/60 hover:text-gold" onClick={() => clear(item.id)} aria-label={`Remove ${item.name}`}>
                      <Trash2 size={17} />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full bg-night text-cream" onClick={() => remove(item.id)} aria-label={`Decrease ${item.name}`}>
                        <Minus size={15} />
                      </button>
                      <span className="w-8 text-center font-tech text-sm text-gold">{item.quantity}</span>
                      <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full bg-night text-cream" onClick={() => add(item.id)} aria-label={`Increase ${item.name}`}>
                        <Plus size={15} />
                      </button>
                    </div>
                    <p className="font-tech text-sm font-bold text-gold">${item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-cream/10 pt-5">
              <div className="flex items-center justify-between text-champagne/72">
                <span>Subtotal</span>
                <span className="font-tech text-xl font-bold text-gold">${subtotal}</span>
              </div>
              <div className="mt-5 grid gap-3">
                {["Bag review", "Guest details", "Pickup time", "Payment"].map((step, index) => (
                  <div key={step} className="flex items-center gap-3 rounded-2xl bg-cream/6 p-3">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full font-tech text-xs font-bold ${index === 0 ? "bg-gold text-night" : "bg-cream/10 text-champagne"}`}>
                      {index + 1}
                    </span>
                    <span className="font-tech text-sm text-champagne/72">{step}</span>
                  </div>
                ))}
              </div>
              <button className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-gold font-tech text-sm font-bold text-night transition hover:bg-champagne" type="button">
                Continue checkout
              </button>
            </div>
          </aside>
        </div>
      </section>
      <Footer />
    </PageTransition>
  );
}
