import type { ClientLogo } from "@/types/brand";
import clientLogosData from "@/data/client-logos-data.json";

const typedLogosData = clientLogosData as ClientLogo[];

const fallbackLogos: ClientLogo[] = [
  { name: "Schools" },
  { name: "Hospitals" },
  { name: "Corporate Teams" },
  { name: "Industrial Units" },
  { name: "Hospitality Brands" },
  { name: "Security Services" }
];

export async function getClientLogos(): Promise<ClientLogo[]> {
  return typedLogosData.length > 0 ? typedLogosData : fallbackLogos;
}
