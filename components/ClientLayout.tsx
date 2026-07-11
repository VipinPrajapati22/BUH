"use client";

import dynamic from "next/dynamic";

const SmoothScrollProvider = dynamic(() => import("@/components/SmoothScrollProvider"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const WhatsAppCTA = dynamic(() => import("@/components/WhatsAppCTA"), { ssr: false });

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      {children}
      <WhatsAppCTA />
    </SmoothScrollProvider>
  );
}
