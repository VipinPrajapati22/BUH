"use client";

import Image from "next/image";
import type { ClientLogo } from "@/types/brand";

export default function LogoMarquee({ logos }: { logos: ClientLogo[] }) {
  const marqueeLogos = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden border-y border-gold/20 bg-black/30 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#071120] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#071120] to-transparent" />
      <div className="logo-marquee-track flex w-max items-center gap-4">
        {marqueeLogos.map((logo, index) => (
          <div key={`${logo.name}-${index}`} className="flex h-20 min-w-44 items-center justify-center rounded border border-white/10 bg-white/[0.06] px-6">
            {logo.image ? (
              <Image src={logo.image} alt={logo.name} width={144} height={48} className="max-h-12 max-w-36 object-contain" loading="lazy" />
            ) : (
              <span className="text-center text-xs font-black uppercase tracking-[0.18em] text-white/72">{logo.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
