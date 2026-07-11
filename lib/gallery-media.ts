import { unstable_cache } from "next/cache";
import { industries } from "@/lib/site-data";
import { prisma } from "@/lib/prisma";
import type { GalleryItem, IndustryCategory } from "@/types/site";
import galleryData from "@/data/gallery-data.json";

const isProductionBuild = process.env.NEXT_PHASE === "phase-production-build";
const shouldFetchDatabaseGallery = process.env.GALLERY_DB_LOOKUP === "true" && !isProductionBuild;

const typedGalleryData = galleryData as Record<IndustryCategory, GalleryItem[]>;

async function loadGalleryImagesByCategory() {
  const grouped = {} as Record<IndustryCategory, GalleryItem[]>;
  for (const industry of industries) {
    grouped[industry.category] = [];
  }

  if (shouldFetchDatabaseGallery) {
    try {
      const dbImages = await prisma.galleryImage.findMany({
        orderBy: { createdAt: "desc" }
      });
      for (const img of dbImages) {
        const cat = img.category as IndustryCategory;
        if (grouped[cat]) {
          const filename = img.imageUrl.split("/").pop() ?? "";
          const title = filename
            .replace(/\.[^.]+$/, "")
            .replace(/[-_]+/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
          grouped[cat].push({
            title,
            category: cat,
            image: img.imageUrl,
            description: `${cat} uniform work by Bhagwati Uniform House.`
          });
        }
      }
    } catch (error) {
      console.error("Failed to fetch gallery images from database:", error);
    }
  }

  for (const industry of industries) {
    if (grouped[industry.category].length === 0) {
      grouped[industry.category] = typedGalleryData[industry.category] ?? [];
    }
  }

  return grouped;
}

export const getGalleryImagesByCategory = unstable_cache(loadGalleryImagesByCategory, ["gallery-images-by-category"], {
  revalidate: 300,
  tags: ["gallery-images"]
});

export function flattenGalleryImages(grouped: Record<IndustryCategory, GalleryItem[]>) {
  return industries.flatMap((industry) => grouped[industry.category]);
}

export async function getGalleryImages() {
  return flattenGalleryImages(await getGalleryImagesByCategory());
}
