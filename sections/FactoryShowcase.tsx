import dynamic from "next/dynamic";
import Reveal from "@/components/Reveal";

const CinematicVideo = dynamic(() => import("@/components/video/CinematicVideo"));
const VideoModal = dynamic(() => import("@/components/video/VideoModal"));

export default function FactoryShowcase() {
  return (
    <section className="relative min-h-[82vh] overflow-hidden">
      <CinematicVideo src="/videos/bhagwati-manufacturing.mp4" poster="/images/video-poster.svg" className="absolute inset-0 h-full w-full" parallax />
      <div className="section-shell relative z-10 flex min-h-[82vh] items-end pb-20">
        <Reveal>
          <h2 className="max-w-4xl font-display text-7xl font-black uppercase leading-[0.9] sm:text-8xl">
            Crafted With Precision
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Every stitch, every fabric, every uniform is crafted with uncompromising attention to quality and detail.
          </p>
          <div className="mt-8">
            <VideoModal />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
