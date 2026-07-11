import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import { flattenGalleryImages, getGalleryImagesByCategory } from "@/lib/gallery-media";

const DynamicAboutOwner = dynamic(() => import("@/sections/AboutOwner"), { ssr: true });
const DynamicProcess = dynamic(() => import("@/sections/Process"), { ssr: true });
const DynamicWhatWeProvide = dynamic(() => import("@/sections/WhatWeProvide"), { ssr: true });
const DynamicGallery = dynamic(() => import("@/sections/Gallery"), { ssr: true });
const DynamicTestimonials = dynamic(() => import("@/sections/Testimonials"), { ssr: true });
const DynamicContact = dynamic(() => import("@/sections/Contact"), { ssr: true });

export const revalidate = 300;

export default async function HomePage() {
  const galleryByCategory = await getGalleryImagesByCategory();
  const galleryItems = flattenGalleryImages(galleryByCategory);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Bhagwati Uniform House",
    description: "Premium uniform manufacturer in India for schools, corporates, hospitals, industry, hospitality, and security services.",
    image: "/images/hero-reference.png",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bhagwatiuniformhouse.com",
    telephone: "+91 9210930049",
    areaServed: "India",
    makesOffer: [
      "School Uniform Supplier",
      "Corporate Uniform Manufacturer",
      "Hospital Uniform Manufacturer",
      "Industrial Uniform Supplier"
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero galleryByCategory={galleryByCategory} />
        <DynamicAboutOwner />
        <DynamicProcess />
        <DynamicWhatWeProvide />
        <DynamicGallery items={galleryItems} />
        <DynamicTestimonials />
        <DynamicContact />
      </main>
      <Footer />
    </>
  );
}
