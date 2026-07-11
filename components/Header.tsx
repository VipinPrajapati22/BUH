"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const navItems = [
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/25 px-4 py-3 shadow-glass backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3" aria-label="Bhagwati Uniform House home">
          <span className="relative h-12 w-12 overflow-hidden rounded-full border border-gold/45 bg-black">
            <Image src="/logos/buh-logo.png" alt="" fill sizes="48px" className="object-contain p-1.5" priority />
          </span>
          <span className="hidden leading-none sm:block">
            <span className="block font-editorial text-xl font-bold uppercase tracking-wide">Bhagwati</span>
            <span className="block text-[0.6rem] uppercase tracking-[0.23em] text-gold">Uniform House</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="#contact" className="luxury-button hidden sm:inline-flex">
            Get Quote
          </Link>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/45 bg-white/5 lg:hidden"
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
          >
            <span className="h-4 w-5 border-y border-gold" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 bg-[#050505]/95 px-6 py-6 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-editorial text-2xl font-bold uppercase">Bhagwati Uniform House</span>
              <button className="luxury-button outline px-5" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <nav className="mt-16 grid gap-6">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/10 pb-5 font-display text-5xl uppercase text-white"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
