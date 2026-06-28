"use client";

import { motion } from "motion/react";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 pt-24"
    >
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p
          variants={item}
          className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-muted"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          variants={item}
          className="text-[clamp(2.75rem,9vw,7rem)] font-bold leading-[0.95] tracking-tight"
        >
          {profile.name.split(" ")[0]}
          <br />
          <span className="font-light text-muted">
            {profile.name.split(" ").slice(1).join(" ")}
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-10 max-w-xl text-lg leading-relaxed text-muted"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-12 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.15em]"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 border-b border-foreground pb-1 transition-opacity hover:opacity-60"
          >
            View work
            <span className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
          <a
            href="#contact"
            className="text-muted transition-colors hover:text-foreground"
          >
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="inline-block"
        >
          &darr;
        </motion.span>
        Scroll
      </motion.div>
    </section>
  );
}
