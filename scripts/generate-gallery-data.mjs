import { readdir, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]);

const categorySlugs = {
  Schools: "schools",
  Corporate: "corporate",
  Hospitals: "hospitals",
  Hospitality: "hospitality",
  Industrial: "industrial",
  Security: "security"
};

const fallbackImages = {
  Schools: "/images/school-uniforms.svg",
  Corporate: "/images/corporate-uniforms.svg",
  Hospitals: "/images/hospital-uniforms.svg",
  Hospitality: "/images/hospitality-uniforms.svg",
  Industrial: "/images/industrial-uniforms.svg",
  Security: "/images/security-uniforms.svg"
};

function titleFromFilename(filename) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

async function readCategoryFolder(baseFolder, folderName, category) {
  const folderPath = path.join(root, "public", baseFolder, folderName);
  try {
    const entries = await readdir(folderPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
      .map((entry) => ({
        title: titleFromFilename(entry.name),
        category,
        image: `/${baseFolder}/${encodeURIComponent(folderName)}/${encodeURIComponent(entry.name)}`,
        description: `${category} uniform work by Bhagwati Uniform House.`
      }));
  } catch {
    return [];
  }
}

async function main() {
  const output = {};

  for (const [category, slug] of Object.entries(categorySlugs)) {
    const images = [
      ...(await readCategoryFolder("gallery", slug, category)),
      ...(await readCategoryFolder("images", slug, category))
    ];

    const seen = new Set();
    const unique = images.filter((img) => {
      const key = img.image.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    output[category] =
      unique.length > 0
        ? unique
        : [
            {
              title: category,
              category,
              image: fallbackImages[category],
              description: `${category} uniform work by Bhagwati Uniform House.`
            }
          ];
  }

  const dataDir = path.join(root, "data");
  await mkdir(dataDir, { recursive: true });
  await writeFile(path.join(dataDir, "gallery-data.json"), JSON.stringify(output, null, 2));
  console.log("Gallery manifest generated at data/gallery-data.json");

  const clientLogosDir = path.join(root, "public", "logos", "clients");
  const clientLogoFiles = [];
  try {
    const entries = await readdir(clientLogosDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())) {
        clientLogoFiles.push({
          name: titleFromFilename(entry.name),
          image: `/logos/clients/${encodeURIComponent(entry.name)}`
        });
      }
    }
  } catch {}
  await writeFile(path.join(dataDir, "client-logos-data.json"), JSON.stringify(clientLogoFiles, null, 2));
  console.log("Client logos manifest generated at data/client-logos-data.json");
}

main().catch(console.error);
