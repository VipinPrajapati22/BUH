import Image from "next/image";
import Reveal from "@/components/Reveal";
import { valueCards } from "@/lib/site-data";

export default function AboutOwner() {
  return (
    <section id="about" className="relative bg-cream py-24 text-industrial">
      <div className="section-shell grid gap-14 lg:grid-cols-[1fr_.85fr]">
        <Reveal>
          <h2 className="font-display text-6xl font-black uppercase sm:text-7xl">About the Owner</h2>
          <div className="mt-8 space-y-6 text-lg leading-9 text-black/72">
            <p>
              <strong className="text-black">Mrs. Bhagwati Devi</strong> represents the quiet strength behind Bhagwati Uniform House: a customer-first mindset,
              disciplined quality, and the belief that every order deserves personal care.
            </p>
            <p>
              Her work is shaped by <span className="font-semibold text-gold">honesty</span>, <span className="font-semibold text-gold">craftsmanship</span>,
              and long-term commitment. From fabric decisions to finishing details, the company carries her insistence that uniforms should be reliable,
              respectful, and made with pride.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {valueCards.map((card) => (
              <div key={card} className="rounded border border-gold/35 bg-white/45 p-5 shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-glow">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">{card}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative min-h-[560px] overflow-hidden rounded border border-gold/35 bg-white shadow-2xl">
            <Image
              src="/images/owner-bhagwati-devi.jpg"
              alt="Mrs. Bhagwati Devi"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-top"
            />
          </div>
          <div className="glass absolute -bottom-8 left-6 right-6 rounded p-6 text-white">
            <p className="font-editorial text-2xl leading-8">
              “Our mission is simple — deliver quality uniforms with honesty, care and commitment.”
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
