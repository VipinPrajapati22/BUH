"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import CategorySlideshow from "@/components/CategorySlideshow";
import { industries } from "@/lib/site-data";
import type { GalleryItem, IndustryCategory } from "@/types/site";

const CinematicVideo = dynamic(() => import("@/components/video/CinematicVideo"), { ssr: false });
const VideoModal = dynamic(() => import("@/components/video/VideoModal"), { ssr: false });

const categorySlugs: Record<IndustryCategory, string> = {
  Schools: "schools",
  Corporate: "corporate",
  Hospitals: "hospitals",
  Hospitality: "hospitality",
  Industrial: "industrial",
  Security: "security"
};

export default function HeroClient({ galleryByCategory }: { galleryByCategory: Record<IndustryCategory, GalleryItem[]> }) {
  const heroRef = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    async function initGsap() {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.to(typeRef.current, {
          yPercent: 22,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.to(cardRef.current, {
          x: -72,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }, heroRef);
    }

    initGsap();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const openGalleryCategory = (category: IndustryCategory) => {
    window.dispatchEvent(new CustomEvent("open-gallery-category", { detail: category }));
  };

  return (
    <section ref={heroRef} className="relative min-h-screen overflow-hidden pb-12 pt-28">
      <CinematicVideo
        src="/videos/bhagwati-manufacturing.mp4"
        poster="/images/video-poster.svg"
        parallax
        className="hero-video-layer absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(7,17,32,.9)_0%,rgba(7,17,32,.48)_42%,rgba(11,11,11,.72)_100%)]" />

      <div ref={typeRef} className="pointer-events-none absolute inset-x-0 top-[19vh] z-[3] leading-[0.82]">
        <p className="outline-title select-none text-center font-display text-[18vw] font-black uppercase tracking-normal opacity-90">
          Premium
        </p>
        <p className="outline-title select-none text-center font-display text-[17vw] font-black uppercase tracking-normal opacity-55">
          Uniforms
        </p>
      </div>

      <div className="section-shell relative z-10 grid min-h-[calc(100vh-7rem)] items-center gap-10 lg:grid-cols-[1.04fr_.96fr]">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10"
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.34em] text-gold">Indian Manufacturing Excellence</p>
          <h1 className="font-editorial text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
            Premium uniforms,
            <span className="block text-gold">made for India.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/74">
            Customised, professional, and delivered at scale for institutions that want every uniform to carry trust, comfort, and discipline.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="#contact" className="luxury-button">
              Get a Quote
            </Link>
            <Link href="#gallery" className="luxury-button outline">
              Explore More
            </Link>
            <VideoModal />
          </div>
        </motion.div>

        <div className="relative hidden min-h-[520px] lg:block">
          <div className="absolute bottom-0 right-0 h-[620px] w-[390px] rounded-t-full border border-gold/30 bg-gradient-to-b from-gold/28 via-navy/40 to-black shadow-glow" />
          <div className="absolute bottom-10 right-6 flex h-[500px] w-[310px] items-center justify-center overflow-hidden rounded-t-full border border-white/15 bg-black/30 shadow-glass">
            <Image
              src="/images/hero-reference.png"
              alt="Premium Indian uniform campaign visual"
              fill
              sizes="310px"
              className="object-contain"
            />
          </div>
          <div className="absolute bottom-28 right-72 max-w-[250px] rounded border border-gold/35 bg-black/40 p-5 backdrop-blur-xl">
            <p className="font-editorial text-2xl text-white">Reliability is tailored into every batch.</p>
          </div>
        </div>
      </div>

      <div ref={cardRef} className="section-shell relative z-20 -mt-8 flex snap-x gap-4 overflow-x-auto pb-3 [scrollbar-width:none]">
        {industries.map((industry, index) => (
          <motion.a
            key={industry.title}
            href={`#gallery-${categorySlugs[industry.category]}`}
            onClick={() => openGalleryCategory(industry.category)}
            className="glass group min-w-[230px] snap-center overflow-hidden rounded"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 + index * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative h-36 overflow-hidden">
              <CategorySlideshow images={galleryByCategory[industry.category].map((item) => item.image)} alt={industry.title} />
            </div>
            <div className="p-4">
              <p className="font-bold text-white">{industry.title}</p>
              <p className="mt-2 text-xs leading-5 text-white/62">{industry.description}</p>
              <span className="mt-4 inline-flex text-[0.65rem] font-black uppercase tracking-[0.16em] text-gold">Open Gallery</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
