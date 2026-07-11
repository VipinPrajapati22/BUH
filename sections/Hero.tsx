import HeroClient from "@/sections/HeroClient";
import { getGalleryImagesByCategory } from "@/lib/gallery-media";
import type { GalleryItem, IndustryCategory } from "@/types/site";

export default async function Hero({ galleryByCategory }: { galleryByCategory?: Record<IndustryCategory, GalleryItem[]> }) {
  const resolvedGalleryByCategory = galleryByCategory ?? (await getGalleryImagesByCategory());

  return <HeroClient galleryByCategory={resolvedGalleryByCategory} />;
}
