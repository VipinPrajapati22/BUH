import Image from "next/image";
import { redirect } from "next/navigation";
import { addGalleryImage, deleteGalleryImage, logoutAdmin, updateHomepageContent } from "@/actions/admin";
import { getSessionAdminId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const categories = ["Schools", "Corporate", "Hospitals", "Hospitality", "Industrial", "Security"];
const sections = ["Hero", "Owner Section", "Gallery", "Process", "Contact"];

export default async function AdminPage() {
  const adminId = await getSessionAdminId();
  if (!adminId) redirect("/admin/login");

  const [inquiries, galleryImages, homepageContent] = await Promise.all([
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.galleryImage.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.homepageContent.findMany({ orderBy: { section: "asc" } })
  ]);

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col justify-between gap-5 border-b border-gold/20 pb-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <span className="relative h-14 w-14 overflow-hidden rounded-full border border-gold/40">
              <Image src="/logos/buh-logo.png" alt="" fill sizes="56px" className="object-contain p-2" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Admin Dashboard</p>
              <h1 className="font-editorial text-4xl font-bold">Bhagwati Uniform House</h1>
            </div>
          </div>
          <form action={logoutAdmin}>
            <button className="luxury-button outline">Logout</button>
          </form>
        </header>

        <section className="mt-8 grid gap-5 md:grid-cols-3">
          <Stat label="Inquiries" value={inquiries.length} />
          <Stat label="Gallery Images" value={galleryImages.length} />
          <Stat label="Editable Sections" value={sections.length} />
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase">Manage Inquiries</h2>
          <div className="mt-5 overflow-x-auto rounded border border-white/10">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-[0.16em] text-gold">
                <tr>
                  {["Name", "Phone", "Company", "Email", "Message", "Created"].map((heading) => (
                    <th key={heading} className="p-4">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="border-t border-white/10 text-white/70">
                    <td className="p-4 text-white">{inquiry.name}</td>
                    <td className="p-4">{inquiry.phone}</td>
                    <td className="p-4">{inquiry.company ?? "-"}</td>
                    <td className="p-4">{inquiry.email}</td>
                    <td className="max-w-xs p-4">{inquiry.message}</td>
                    <td className="p-4">{inquiry.createdAt.toLocaleDateString("en-IN")}</td>
                  </tr>
                ))}
                {!inquiries.length ? (
                  <tr><td className="p-6 text-white/50" colSpan={6}>No inquiries yet.</td></tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-4xl uppercase">Manage Gallery</h2>
            <form action={addGalleryImage} className="glass mt-5 rounded p-6">
              <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/52">
                Upload Image
                <input className="rounded border border-white/15 bg-white/5 p-3 text-sm" name="imageFile" type="file" accept="image/*" />
              </label>
              <label className="mt-5 grid gap-2 text-xs uppercase tracking-[0.16em] text-white/52">
                Or Image URL
                <input className="border-b border-white/25 bg-transparent py-3 text-base text-white outline-none focus:border-gold" name="imageUrl" />
              </label>
              <label className="mt-5 grid gap-2 text-xs uppercase tracking-[0.16em] text-white/52">
                Category
                <select className="rounded border border-white/15 bg-black p-3 text-white" name="category">
                  {categories.map((category) => <option key={category}>{category}</option>)}
                </select>
              </label>
              <button className="luxury-button mt-6 w-full">Add Image</button>
            </form>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {galleryImages.map((image) => (
              <article key={image.id} className="overflow-hidden rounded border border-white/10 bg-white/5">
                <div className="relative h-48">
                  <Image src={image.imageUrl} alt={image.category} fill sizes="320px" className="object-cover" />
                </div>
                <div className="flex items-center justify-between gap-4 p-4">
                  <span className="text-sm uppercase tracking-[0.16em] text-gold">{image.category}</span>
                  <form action={deleteGalleryImage}>
                    <input type="hidden" name="id" value={image.id} />
                    <button className="rounded-full border border-red-400/40 px-4 py-2 text-xs uppercase text-red-200">Delete</button>
                  </form>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 pb-10">
          <h2 className="font-display text-4xl uppercase">Manage Homepage Content</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {sections.map((section) => {
              const existing = homepageContent.find((item) => item.section === section);
              return (
                <form key={section} action={updateHomepageContent} className="glass rounded p-5">
                  <input type="hidden" name="section" value={section} />
                  <p className="font-editorial text-2xl font-bold">{section}</p>
                  <textarea
                    className="mt-4 min-h-40 w-full rounded border border-white/15 bg-black/45 p-4 font-mono text-sm text-white outline-none focus:border-gold"
                    name="content"
                    defaultValue={JSON.stringify(existing?.content ?? { title: section, copy: "" }, null, 2)}
                  />
                  <button className="luxury-button mt-4">Save Content</button>
                </form>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass rounded p-6">
      <p className="text-xs uppercase tracking-[0.18em] text-gold">{label}</p>
      <p className="mt-3 font-display text-5xl font-black">{value}</p>
    </div>
  );
}
