"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { profile } from "@/content/profile";

const industryPanels = [
  {
    label: "Healthcare",
    caption: "HIPAA-ready clinical platforms",
    image: "/hero/hero-healthcare.jpg",
    skills: ["Next.js", "React", "AWS", "HIPAA"],
    className: "md:-rotate-2 md:translate-x-2",
  },
  {
    label: "Financial Services",
    caption: "Private equity analytics & reporting",
    image: "/hero/hero-finance.jpg",
    skills: ["React", "TypeScript", "Kafka", "RBAC"],
    className: "md:rotate-2 md:-translate-x-2 md:mt-[-2.5rem]",
  },
] as const;

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden atmosphere noise">
      <div className="section-pad container-wide relative z-10 grid min-h-[100svh] items-end gap-12 pb-16 pt-28 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:gap-10 md:pb-24 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
            Healthcare · Financial Services · SaaS
          </p>
          <h1 className="mt-3 text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground">
            {profile.name}
          </h1>
          <p className="mt-4 text-[clamp(1.125rem,2.4vw,1.5rem)] font-medium tracking-tight text-foreground/90">
            {profile.role}
            <span className="text-subtle"> · </span>
            {profile.tagline}
          </p>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted md:text-lg">
            {profile.headline}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "C# / .NET",
              "AWS",
              "Terraform",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-border bg-white/70 px-3 py-1.5 text-[12px] font-medium text-foreground/80 backdrop-blur-sm"
              >
                {skill}
              </span>
            ))}
          </div>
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

        <div className="relative mx-auto w-full max-w-xl md:max-w-none md:justify-self-end">
          <div className="grid gap-5 md:gap-6">
            {industryPanels.map((panel, index) => (
              <motion.figure
                key={panel.label}
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.12 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group ${panel.className}`}
              >
                <div className="overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/55 shadow-[0_24px_60px_-32px_rgba(29,29,31,0.45)] backdrop-blur-md md:rounded-[2rem]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={panel.image}
                      alt={`${panel.label} platform preview`}
                      fill
                      sizes="(max-width: 768px) 90vw, 34rem"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                      <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-white/85">
                        {panel.label}
                      </p>
                      <p className="mt-1 text-[15px] font-semibold tracking-tight text-white md:text-[16px]">
                        {panel.caption}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {panel.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-white/18 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </figcaption>
                  </div>
                </div>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
