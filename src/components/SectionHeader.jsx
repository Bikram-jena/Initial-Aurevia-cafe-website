import Reveal from "./Reveal.jsx";

export default function SectionHeader({ eyebrow, title, text, align = "left" }) {
  const centered = align === "center";

  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="font-tech text-sm font-semibold uppercase text-gold">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] text-cream sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-base leading-8 text-champagne/72 sm:text-lg">{text}</p>}
    </Reveal>
  );
}
