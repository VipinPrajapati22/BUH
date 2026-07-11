import Image from "next/image";
import Link from "next/link";

const links = ["About", "Gallery", "Process", "Contact"];
const industries = ["Schools", "Corporate", "Hospitals", "Hospitality", "Industrial", "Security"];
const email = "bhagwatiuniformhouse@gmail.com";
const phone = "+91 9210930049";
const locationUrl = "https://share.google/HZJKb2EKR5gX4Rvqn";

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-black py-12">
      <div className="section-shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="relative h-16 w-16 overflow-hidden rounded-full border border-gold/40">
              <Image src="/logos/buh-logo.png" alt="Bhagwati Uniform House logo" fill sizes="64px" className="object-contain p-2" />
            </span>
            <div>
              <p className="font-editorial text-2xl font-bold uppercase">Bhagwati Uniform House</p>
              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-gold">Custom uniforms, premium quality</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/58">
            Long-term uniform manufacturing partner for institutions and teams that expect reliability, consistency, and care.
          </p>
          <div className="mt-6 grid gap-2 text-sm text-white/64">
            <a className="transition hover:text-gold" href="tel:+919210930049">{phone}</a>
            <a className="transition hover:text-gold" href={`mailto:${email}`}>{email}</a>
            <a className="transition hover:text-gold" href={locationUrl} target="_blank" rel="noreferrer">View Location</a>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Quick Links</p>
          <div className="mt-5 grid gap-3 text-sm text-white/64">
            {links.map((link) => (
              <Link key={link} href={`#${link.toLowerCase() === "about" ? "about" : link.toLowerCase()}`}>
                {link}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Categories</p>
          <div className="mt-5 grid gap-3 text-sm text-white/64">
            {industries.map((industry) => (
              <span key={industry}>{industry}</span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Follow Us</p>
          <div className="mt-5 flex gap-3">
            {["f", "ig", "in", "yt"].map((icon) => (
              <span key={icon} className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-white/5 text-xs uppercase text-gold">
                {icon}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/45">
        &copy; {new Date().getFullYear()} Bhagwati Uniform House. All rights reserved.
      </div>
    </footer>
  );
}
