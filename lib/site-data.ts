import type { Industry, ProcessStep } from "@/types/site";

export const industries: Industry[] = [
  {
    title: "School Uniforms",
    category: "Schools",
    image: "/images/school-uniforms.svg",
    description: "Smart, comfortable, durable identity systems for schools."
  },
  {
    title: "Corporate Uniforms",
    category: "Corporate",
    image: "/images/corporate-uniforms.svg",
    description: "Professional branded uniforms for daily front-line confidence."
  },
  {
    title: "Hospital Uniforms",
    category: "Hospitals",
    image: "/images/hospital-uniforms.svg",
    description: "Hygienic, breathable apparel for care teams and medical staff."
  },
  {
    title: "Industrial Uniforms",
    category: "Industrial",
    image: "/images/industrial-uniforms.svg",
    description: "Strong workwear for factories, plants, workshops, and field teams."
  },
  {
    title: "Hospitality Uniforms",
    category: "Hospitality",
    image: "/images/hospitality-uniforms.svg",
    description: "Polished uniforms for hotels, restaurants, and service teams."
  },
  {
    title: "Security Uniforms",
    category: "Security",
    image: "/images/security-uniforms.svg",
    description: "Sharp, dependable security apparel built for authority and comfort."
  }
];

export const processSteps: ProcessStep[] = [
  { title: "Consultation & Requirement", copy: "We understand team size, use case, brand identity, climate, budgets, and delivery windows." },
  { title: "Design & Sampling", copy: "Patterns, colors, trims, embroidery, and samples are refined before bulk production begins." },
  { title: "Fabric Selection", copy: "Each fabric is chosen for comfort, durability, washing performance, and purpose." },
  { title: "Manufacturing", copy: "Cutting, stitching, finishing, and batching are handled with disciplined production control." },
  { title: "Quality Inspection", copy: "Sizing, seams, branding, finishing, and packing quality are checked before dispatch." },
  { title: "Packaging & Delivery", copy: "Orders are packed cleanly, labeled clearly, and delivered with committed timelines." }
];

export const valueCards = ["Experience", "Trust & Integrity", "Quality First", "Customer Focus", "Continuous Growth"];

export const provideCards = [
  { title: "Custom Design", copy: "Tailored concepts that reflect your institution, brand, and daily working needs.", icon: "CD" },
  { title: "Premium Fabrics", copy: "Comfort-first fabric choices designed for Indian weather and repeated washing.", icon: "PF" },
  { title: "Bulk Manufacturing", copy: "Reliable production capacity for schools, corporates, hospitals, and industrial teams.", icon: "BM" },
  { title: "Timely Delivery", copy: "Committed order planning, clean packaging, and dependable dispatch coordination.", icon: "TD" }
];
