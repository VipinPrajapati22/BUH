import LogoMarquee from "@/components/LogoMarquee";
import Reveal from "@/components/Reveal";
import { getClientLogos } from "@/lib/client-logos";

const testimonials = [
  {
    quote: "Bhagwati Uniform House understands institutional orders with rare patience, consistency, and care.",
    name: "School Procurement Team",
    role: "Annual uniform supply"
  },
  {
    quote: "The finishing, sizing consistency, and delivery discipline made repeat ordering simple for our staff uniforms.",
    name: "Operations Manager",
    role: "Corporate workwear"
  },
  {
    quote: "Their team is responsive, practical, and committed to quality even when quantities and timelines are demanding.",
    name: "Facility Administrator",
    role: "Healthcare uniforms"
  }
];

export default async function Testimonials() {
  const logos = await getClientLogos();

  return (
    <section className="bg-[radial-gradient(circle_at_50%_0%,rgba(212,162,76,.16),transparent_30rem),#071120] py-24">
      <div className="section-shell">
        <Reveal>
          <p className="text-xs font-black uppercase tracking-[0.32em] text-gold">Trusted By Teams</p>
          <h2 className="mt-4 font-display text-5xl font-black uppercase leading-none sm:text-7xl">
            Long-term relationships, built uniform by uniform.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06}>
              <article className="glass h-full rounded p-7">
                <p className="font-editorial text-3xl leading-9 text-white">“{testimonial.quote}”</p>
                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">{testimonial.name}</p>
                  <p className="mt-2 text-sm text-white/52">{testimonial.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <LogoMarquee logos={logos} />
      </div>
    </section>
  );
}
