"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden atmosphere noise">
      <div className="section-pad container-wide relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-28 md:justify-center md:pb-24 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground">
            {profile.name}
          </h1>
          <p className="mt-4 text-[clamp(1.125rem,2.4vw,1.5rem)] font-medium tracking-tight text-foreground/90">
            {profile.role}
            <span className="text-subtle"> · </span>
            {profile.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted md:text-lg">
            {profile.headline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-[15px] font-medium text-white transition-colors hover:bg-accent-hover"
            >
              View work
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-white/60 px-6 text-[15px] font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-white"
            >
              Contact
            </Link>
          </div>
          <p className="mt-8 text-[13px] tracking-wide text-subtle">
            {profile.location}
            <span className="mx-2 text-border">|</span>
            {profile.openTo}
          </p>
        </motion.div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[42%] z-0 md:left-[48%] md:top-[18%] md:right-[-8%]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full"
        >
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-white/50 via-[#c9d8ea]/35 to-[#9eb6d4]/25 blur-0 md:rounded-[4rem]" />
          <div className="absolute inset-[8%] rounded-[2.5rem] border border-white/50 bg-white/30 shadow-[0_40px_80px_-40px_rgba(29,29,31,0.35)] backdrop-blur-md md:inset-[12%] md:rounded-[3rem]">
            <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
              <div className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-[#7aa2d4]/40 blur-2xl" />
              <div className="absolute bottom-8 left-8 h-32 w-32 rounded-full bg-white/70 blur-xl" />
              <div className="absolute left-[12%] top-[22%] right-[12%] h-[58%] rounded-3xl bg-gradient-to-b from-white/80 to-white/40 shadow-inner" />
              <div className="absolute left-[18%] top-[32%] h-2 w-[28%] rounded-full bg-foreground/10" />
              <div className="absolute left-[18%] top-[40%] h-2 w-[42%] rounded-full bg-foreground/8" />
              <div className="absolute left-[18%] top-[52%] right-[18%] grid grid-cols-3 gap-3">
                <div className="h-16 rounded-2xl bg-[#dce7f4]/90" />
                <div className="h-16 rounded-2xl bg-[#c5d6ea]/90" />
                <div className="h-16 rounded-2xl bg-[#b3c9e3]/90" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
