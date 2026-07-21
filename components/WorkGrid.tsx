"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/content/projects";

export function WorkGrid() {
  return (
    <section id="work" className="section-pad scroll-mt-20 py-24 md:py-32">
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
            Selected work
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-[-0.03em] text-foreground">
            Platforms built for clarity, compliance, and speed.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            Anonymized case studies from healthcare, private equity, and SaaS —
            focused on outcomes and architecture, not employer branding.
          </p>
        </div>

        <ul className="mt-14 flex flex-col gap-16 md:gap-24">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`} className="group block">
                <motion.div
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(index * 0.05, 0.15),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="relative overflow-hidden rounded-[2rem] bg-surface-soft md:rounded-[2.5rem]">
                    <motion.div
                      whileInView={{ scale: 1 }}
                      initial={{ scale: 1.04 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                      className="relative aspect-[16/10] w-full md:aspect-[21/10]"
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} product preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 80rem"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        priority={index === 0}
                      />
                    </motion.div>
                  </div>
                  <div className="mt-6 flex flex-col gap-2 md:mt-8 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="text-[13px] text-subtle">
                        {project.sector}
                        <span className="mx-2">·</span>
                        {project.year}
                      </p>
                      <h3 className="mt-1 text-[1.5rem] font-semibold tracking-tight text-foreground md:text-[1.75rem]">
                        {project.title}
                      </h3>
                      <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-muted md:text-[16px]">
                        {project.subtitle}
                      </p>
                    </div>
                    <p className="text-[14px] font-medium text-accent md:text-right">
                      {project.outcome}
                    </p>
                  </div>
                </motion.div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
