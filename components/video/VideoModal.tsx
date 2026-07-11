"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function VideoModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="luxury-button outline" onClick={() => setOpen(true)}>
        Watch Our Manufacturing Story
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-black/92 p-4 backdrop-blur-xl cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <button className="absolute right-5 top-5 luxury-button outline z-10" onClick={() => setOpen(false)}>
              Close
            </button>
            <motion.div
              className="aspect-video w-full max-w-6xl overflow-hidden rounded border border-gold/35 shadow-glow cursor-default"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.55 }}
              onClick={(e) => e.stopPropagation()}
            >
              <video className="h-full w-full object-cover" src="/videos/bhagwati-manufacturing.mp4" controls autoPlay playsInline />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
