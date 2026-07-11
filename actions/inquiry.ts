"use server";

import nodemailer from "nodemailer";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z.string().trim().min(8, "Please enter a valid phone number."),
  company: z.string().trim().optional(),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().min(10, "Please share a few details about your requirement."),
  website: z.string().max(0, "Spam protection failed.").optional()
});

export type InquiryState = {
  ok: boolean;
  message: string;
};

const defaultInquiryEmail = "bhagwatiuniformhouse@gmail.com";

export async function submitInquiry(_: InquiryState, formData: FormData): Promise<InquiryState> {
  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    company: formData.get("company"),
    email: formData.get("email"),
    message: formData.get("message"),
    website: formData.get("website")
  });

  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }

  const inquiry = await prisma.inquiry.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      company: parsed.data.company,
      email: parsed.data.email,
      message: parsed.data.message
    }
  });

  const inquiryToEmail = process.env.INQUIRY_TO_EMAIL ?? defaultInquiryEmail;

  if (process.env.SMTP_HOST) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASSWORD
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
          : undefined
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM_EMAIL ?? process.env.SMTP_USER,
      to: inquiryToEmail,
      replyTo: inquiry.email,
      subject: `New Bhagwati Uniform House inquiry from ${inquiry.name}`,
      text: [
        `Name: ${inquiry.name}`,
        `Phone: ${inquiry.phone}`,
        `Company: ${inquiry.company ?? "-"}`,
        `Email: ${inquiry.email}`,
        "",
        inquiry.message
      ].join("\n")
    });
  }

  return { ok: true, message: "Thank you. Your inquiry has been received and our team will contact you shortly." };
}
