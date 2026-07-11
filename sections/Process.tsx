import Reveal from "@/components/Reveal";
import { processSteps } from "@/lib/site-data";

export default function Process() {
  return (
    <section id="process" className="bg-black py-24">
      <div className="section-shell grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <Reveal>
          <h2 className="font-display text-6xl font-black uppercase sm:text-7xl">Our Process</h2>
          <p className="mt-8 text-lg leading-9 text-white/66">
            Bulk manufacturing works only when consultation, sampling, fabric selection, production, inspection, and delivery are treated as one continuous promise.
            Bhagwati Uniform House keeps that promise visible at every step.
          </p>
        </Reveal>
        <div className="relative">
          <div className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-gold via-gold/45 to-transparent" />
          <div className="grid gap-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="glass relative ml-12 rounded p-6">
                  <span className="absolute -left-[3.25rem] top-7 grid h-10 w-10 place-items-center rounded-full border border-gold bg-black text-sm font-bold text-gold">
                    {index + 1}
                  </span>
                  <p className="font-editorial text-3xl font-semibold">{step.title}</p>
                  <p className="mt-3 text-sm leading-6 text-white/62">{step.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
