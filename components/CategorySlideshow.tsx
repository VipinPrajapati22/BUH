"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type CategorySlideshowProps = {
  images: string[];
  alt: string;
};

export default function CategorySlideshow({ images, alt }: CategorySlideshowProps) {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const safeImages = images.length > 0 ? images : ["/images/video-poster.svg"];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (safeImages.length < 2 || prefersReduced) return;

    let visible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    const timer = window.setInterval(() => {
      if (!visible) return;
      setActive((current) => (current + 1) % safeImages.length);
    }, 3200);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [safeImages.length]);

  return (
    <div ref={containerRef} className="absolute inset-0 bg-black/25">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={safeImages[active]}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={safeImages[active]}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
