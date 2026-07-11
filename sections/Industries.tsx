import Reveal from "@/components/Reveal";
import CategorySlideshow from "@/components/CategorySlideshow";
import { getGalleryImagesByCategory } from "@/lib/gallery-media";
import { industries } from "@/lib/site-data";
import type { IndustryCategory } from "@/types/site";

const categorySlugs: Record<IndustryCategory, string> = {
  Schools: "schools",
  Corporate: "corporate",
  Hospitals: "hospitals",
  Hospitality: "hospitality",
  Industrial: "industrial",
  Security: "security"
};

export default async function Industries() {
  const galleryByCategory = await getGalleryImagesByCategory();

  return (
    <section id="industries" className="relative bg-[radial-gradient(circle_at_50%_0%,rgba(212,162,76,.16),transparent_30rem),#071120] py-24">
      <div className="section-shell">
        <Reveal>
          <h2 className="font-display text-6xl font-black uppercase sm:text-7xl">Industries We Serve</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal key={industry.title} delay={index * 0.04} className={index === 0 || index === 5 ? "md:col-span-2" : ""}>
              <a href={`#gallery-${categorySlugs[industry.category]}`} className="glass group relative block h-[360px] overflow-hidden rounded">
                <CategorySlideshow images={galleryByCategory[industry.category].map((item) => item.image)} alt={industry.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <p className="font-editorial text-4xl font-bold">{industry.title}</p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/68">{industry.description}</p>
                  <span className="mt-5 inline-flex rounded-full border border-gold/55 bg-black/30 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-gold">
                    View Gallery
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
