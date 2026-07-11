"use server";

import bcrypt from "bcryptjs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, getSessionAdminId } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const categoryFolderMap: Record<string, string> = {
  Schools: "schools",
  Corporate: "corporate",
  Hospitals: "hospitals",
  Hospitality: "hospitality",
  Industrial: "industrial",
  Security: "security"
};

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]);
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export async function loginAdmin(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (!parsed.success) redirect("/admin/login?error=invalid");

  const admin = await prisma.admin.findUnique({ where: { email: parsed.data.email } });
  if (!admin) redirect("/admin/login?error=invalid");

  const valid = await bcrypt.compare(parsed.data.password, admin.passwordHash);
  if (!valid) redirect("/admin/login?error=invalid");

  await createSession(admin.id);
  redirect("/admin");
}

export async function logoutAdmin() {
  await destroySession();
  redirect("/admin/login");
}

export async function deleteGalleryImage(formData: FormData) {
  const adminId = await getSessionAdminId();
  if (!adminId) redirect("/admin/login");

  const id = String(formData.get("id") ?? "");
  if (id) {
    await prisma.galleryImage.delete({ where: { id } });
    revalidateTag("gallery-images");
    revalidatePath("/admin");
    revalidatePath("/");
  }
}

export async function addGalleryImage(formData: FormData) {
  const adminId = await getSessionAdminId();
  if (!adminId) redirect("/admin/login");

  let imageUrl = String(formData.get("imageUrl") ?? "");
  const category = String(formData.get("category") ?? "Schools");
  const file = formData.get("imageFile");

  if (file instanceof File && file.size > 0) {
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return;
    }
    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
    const safeName = `${Date.now()}.${ext}`;
    const categoryFolder = categoryFolderMap[category] ?? "schools";
    const uploadDir = path.join(process.cwd(), "public", "gallery", categoryFolder);
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, safeName), bytes);
    imageUrl = `/gallery/${categoryFolder}/${safeName}`;
  }

  if (imageUrl) {
    await prisma.galleryImage.create({ data: { imageUrl, category } });
    revalidateTag("gallery-images");
    revalidatePath("/admin");
    revalidatePath("/");
  }
}

export async function updateHomepageContent(formData: FormData) {
  const adminId = await getSessionAdminId();
  if (!adminId) redirect("/admin/login");

  const section = String(formData.get("section") ?? "");
  const content = String(formData.get("content") ?? "{}");

  if (!section) return;

  let parsedContent: Prisma.InputJsonValue;
  try {
    parsedContent = JSON.parse(content) as Prisma.InputJsonValue;
  } catch {
    return;
  }

  await prisma.homepageContent.upsert({
    where: { section },
    update: { content: parsedContent },
    create: { section, content: parsedContent }
  });
  revalidateTag("gallery-images");
  revalidatePath("/admin");
  revalidatePath("/");
}
