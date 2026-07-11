"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { CSSProperties, useEffect, useRef, useState } from "react";
import Image from "next/image";

type CinematicVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  overlay?: string;
  parallax?: boolean;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
};

export default function CinematicVideo({
  src,
  poster,
  className,
  overlay = "linear-gradient(rgba(7,17,32,0.65), rgba(11,11,11,0.75))",
  parallax = false,
  autoplay = true,
  loop = true,
  muted = true
}: CinematicVideoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const isInView = useInView(ref, { once: false, margin: "200px" });

  const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!isInView || shouldLoad) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const handle = idle(() => setShouldLoad(true));
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle as number);
      else clearTimeout(handle as number);
    };
  }, [isInView, shouldLoad]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["0%", "12%"] : ["0%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 1], parallax ? [1.05, 0.98] : [1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.82], parallax ? [1, 0.5] : [1, 1]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? "relative"}`}>
      {poster ? (
        <Image src={poster} alt="" fill className="absolute inset-0 z-0 object-cover" aria-hidden="true" unoptimized priority={false} />
      ) : null}
      {!loaded ? <div className="absolute inset-0 z-[1] animate-pulse bg-gradient-to-br from-navy via-black to-[#271805] opacity-55" /> : null}
      {shouldLoad && isInView && !prefersReduced && (
        <motion.video
          style={{ y, scale, opacity }}
          className="absolute inset-0 z-[2] h-full w-full object-cover"
          autoPlay={autoplay}
          loop={loop}
          muted={muted}
          playsInline
          preload="none"
          poster={poster}
          src={src}
          onLoadedData={() => setLoaded(true)}
          onCanPlay={() => setLoaded(true)}
        >
          <source src={src} type="video/mp4" />
        </motion.video>
      )}
      <div className="absolute inset-0 z-[3]" style={{ background: overlay } as CSSProperties} />
      <div className="absolute inset-0 z-[4] bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.58)_100%)]" />
      <div className="absolute inset-0 z-[5] opacity-[0.12] mix-blend-overlay [background-image:linear-gradient(90deg,rgba(255,255,255,.09)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.09)_1px,transparent_1px)] [background-size:4px_4px]" />
    </div>
  );
}
