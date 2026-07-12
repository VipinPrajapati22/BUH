import { unstable_cache } from "next/cache";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { industries } from "@/lib/site-data";
import { prisma } from "@/lib/prisma";
import type { GalleryItem, IndustryCategory } from "@/types/site";
import galleryData from "@/data/gallery-data.json";

const isProductionBuild = process.env.NEXT_PHASE === "phase-production-build";
const shouldFetchDatabaseGallery = process.env.GALLERY_DB_LOOKUP === "true" && !isProductionBuild;

const typedGalleryData = galleryData as Record<IndustryCategory, GalleryItem[]>;

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]);

const categoryFolderMap: Record<IndustryCategory, string> = {
  Schools: "schools",
  Corporate: "corporate",
  Hospitals: "hospitals",
  Hospitality: "hospitality",
  Industrial: "industrial",
  Security: "security"
};

function titleFromFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

async function scanGalleryFolder(category: IndustryCategory): Promise<GalleryItem[]> {
  const folderName = categoryFolderMap[category];
  const folderPath = path.join(process.cwd(), "public", "gallery", folderName);
  try {
    const entries = await readdir(folderPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
      .map((entry) => ({
        title: titleFromFilename(entry.name),
        category,
        image: `/gallery/${encodeURIComponent(folderName)}/${encodeURIComponent(entry.name)}`,
        description: `${category} uniform work by Bhagwati Uniform House.`
      }));
  } catch {
    return [];
  }
}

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
          const title = titleFromFilename(filename);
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
      const fsImages = await scanGalleryFolder(industry.category);
      grouped[industry.category] = fsImages.length > 0 ? fsImages : (typedGalleryData[industry.category] ?? []);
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
