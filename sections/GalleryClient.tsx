"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import CategorySlideshow from "@/components/CategorySlideshow";
import { industries } from "@/lib/site-data";
import type { GalleryItem, IndustryCategory } from "@/types/site";

const categorySlugs: Record<IndustryCategory, string> = {
  Schools: "schools",
  Corporate: "corporate",
  Hospitals: "hospitals",
  Hospitality: "hospitality",
  Industrial: "industrial",
  Security: "security"
};

const slugToCategory = Object.fromEntries(
  Object.entries(categorySlugs).map(([category, slug]) => [slug, category])
) as Record<string, IndustryCategory>;

export default function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [activeCategory, setActiveCategory] = useState<IndustryCategory | null>(null);
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const grouped = useMemo(() => {
    return industries.reduce(
      (acc, industry) => {
        const categoryItems = items.filter((item) => item.category === industry.category);
        acc[industry.category] =
          categoryItems.length > 0
            ? categoryItems
            : [
                {
                  title: industry.title,
                  category: industry.category,
                  image: industry.image,
                  description: industry.description
                }
              ];
        return acc;
      },
      {} as Record<IndustryCategory, GalleryItem[]>
    );
  }, [items]);

  useEffect(() => {
    const applyHash = () => {
      const slug = window.location.hash.replace("#gallery-", "");
      if (slug && slugToCategory[slug]) {
        setActiveCategory(slugToCategory[slug]);
        window.requestAnimationFrame(() => {
          document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    };

    applyHash();

    const applyCategoryEvent = (event: Event) => {
      const category = (event as CustomEvent<IndustryCategory>).detail;
      if (category) {
        setActiveCategory(category);
        window.requestAnimationFrame(() => {
          document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    };

    window.addEventListener("hashchange", applyHash);
    window.addEventListener("open-gallery-category", applyCategoryEvent);
    return () => {
      window.removeEventListener("hashchange", applyHash);
      window.removeEventListener("open-gallery-category", applyCategoryEvent);
    };
  }, []);

  const openCategory = (category: IndustryCategory) => {
    setActiveCategory(category);
    window.history.replaceState(null, "", `#gallery-${categorySlugs[category]}`);
    window.requestAnimationFrame(() => {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const closeCategory = () => {
    setActiveCategory(null);
    window.history.replaceState(null, "", "#gallery");
  };

  const activeItems = activeCategory ? grouped[activeCategory] : [];

  return (
    <section id="gallery" className="bg-cream py-24 text-industrial">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-6xl font-black uppercase sm:text-7xl">
              {activeCategory ? `${activeCategory} Gallery` : "Gallery"}
            </h2>
          </div>

          {activeCategory ? (
            <button className="luxury-button outline text-black" onClick={closeCategory}>
              All Categories
            </button>
          ) : null}
        </div>

        {!activeCategory ? (
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {industries.map((industry, index) => (
              <motion.button
                id={`gallery-${categorySlugs[industry.category]}`}
                key={industry.category}
                className={`glass group relative h-[360px] overflow-hidden rounded text-left text-white ${index === 0 || index === 5 ? "md:col-span-2" : ""}`}
                onClick={() => openCategory(industry.category)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <CategorySlideshow images={grouped[industry.category].map((item) => item.image)} alt={industry.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <p className="font-editorial text-4xl font-bold">{industry.title}</p>
                  <p className="mt-3 text-sm leading-6 text-white/68">{grouped[industry.category].length} images in this category</p>
                  <span className="mt-5 inline-flex rounded-full border border-gold/55 bg-black/30 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-gold">
                    Open Gallery
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <>
            <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
              {industries.map((industry) => (
                <button
                  key={industry.category}
                  className={`rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${
                    activeCategory === industry.category ? "border-gold bg-gold text-black" : "border-black/15 bg-white/45 text-black/62"
                  }`}
                  onClick={() => openCategory(industry.category)}
                >
                  {industry.category}
                </button>
              ))}
            </div>

            <div className="masonry mt-10">
              {activeItems.map((item, index) => (
                <motion.button
                  key={`${item.category}-${item.image}`}
                  className="group relative block w-full overflow-hidden rounded border border-gold/25 bg-white text-left shadow-sm"
                  onClick={() => setLightbox(item)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className={`relative flex items-center justify-center bg-[#f4eadc] ${index % 2 === 0 ? "h-96" : "h-72"}`}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain transition duration-700"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-editorial text-2xl font-bold">{item.title}</p>
                    <p className="mt-2 text-sm text-black/58">{item.description}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button className="absolute right-5 top-5 luxury-button outline z-10" onClick={() => setLightbox(null)}>
              Close
            </button>
            <motion.div
              className="flex max-h-[88vh] max-w-[92vw] items-center justify-center overflow-hidden rounded border border-gold/35 bg-black cursor-default"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={lightbox.image} alt={lightbox.title} width={1200} height={900} className="max-h-[88vh] max-w-[92vw] object-contain" unoptimized />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
