import Reveal from "@/components/Reveal";
import { provideCards } from "@/lib/site-data";

export default function WhatWeProvide() {
  return (
    <section className="bg-[linear-gradient(180deg,#050505,#071120)] py-24">
      <div className="section-shell">
        <Reveal>
          <h2 className="font-display text-6xl font-black uppercase sm:text-7xl">What We Provide</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {provideCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.05}>
              <article className="glass min-h-64 rounded p-6 transition duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/45 text-sm font-black text-gold">{card.icon}</span>
                <h3 className="mt-8 font-editorial text-3xl font-bold">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/62">{card.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
