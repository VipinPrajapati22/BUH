# Bhagwati Uniform House

Premium full-stack website for Bhagwati Uniform House, built with Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, Lenis, GSAP ScrollTrigger, Prisma, PostgreSQL, Server Actions, and Next Metadata API.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and set:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/bhagwati_uniform_house?schema=public"
AUTH_SECRET="a-long-random-secret"
NEXT_PUBLIC_SITE_URL="https://your-domain.com"
```

3. Run Prisma:

```bash
npm run prisma:generate
npm run prisma:migrate
```

4. Create the first admin in Prisma Studio or your database:

```bash
npm run prisma:studio
```

Use `bcryptjs` to create a password hash before inserting an admin row.

5. Start development:

```bash
npm run dev
```

## Email Notifications

Set these variables to enable contact-form email alerts:

```bash
SMTP_HOST=""
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER=""
SMTP_PASSWORD=""
SMTP_FROM_EMAIL=""
INQUIRY_TO_EMAIL=""
```

The contact form always validates and stores inquiries in PostgreSQL. Email is sent only when SMTP settings are present.

## Vercel + PostgreSQL Deployment

1. Create a Vercel project and connect this repository.
2. Add a PostgreSQL database, such as Vercel Postgres, Neon, Supabase, or Railway.
3. Add all `.env.example` variables to Vercel Environment Variables.
4. Run migrations from a trusted local machine or CI:

```bash
npm run prisma:migrate
```

5. Deploy with:

```bash
npm run build
```

## Important Production Notes

- The brand video is stored at `public/videos/bhagwati-manufacturing.mp4` and used as the hero background, factory showcase, and modal story.
- Folder-driven gallery images are read from:

```txt
public/gallery/schools
public/gallery/corporate
public/gallery/hospitals
public/gallery/hospitality
public/gallery/industrial
public/gallery/security
```

Add `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`, or `.svg` files to these folders. They will appear in the Gallery and the Section 02 industry slideshows after refresh.
- Add company or corporation logos to `public/logos/clients`. They will appear in the trusted-by logo slideshow above the inquiry form.
- Admin gallery uploads write to the matching `public/gallery/<category>` folder locally, so they also appear in the public Gallery and Section 02 slideshow. For production on Vercel, use persistent object storage such as Vercel Blob, S3, or Cloudinary and store the resulting URL in `gallery_images`.
- Replace placeholder category artwork in `public/images` with final campaign photography when available.
- Update phone, email, address, social links, and domain before launch.
"# BUH" 
