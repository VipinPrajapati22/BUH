export type IndustryCategory = "Schools" | "Corporate" | "Hospitals" | "Hospitality" | "Industrial" | "Security";

export type Industry = {
  title: string;
  category: IndustryCategory;
  image: string;
  description: string;
};

export type GalleryItem = {
  title: string;
  category: IndustryCategory;
  image: string;
  description: string;
};

export type ProcessStep = {
  title: string;
  copy: string;
};
