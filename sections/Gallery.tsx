import GalleryClient from "@/sections/GalleryClient";
import { getGalleryImages } from "@/lib/gallery-media";
import type { GalleryItem } from "@/types/site";

export default async function Gallery({ items }: { items?: GalleryItem[] }) {
  const resolvedItems = items ?? (await getGalleryImages());

  return <GalleryClient items={resolvedItems} />;
}
