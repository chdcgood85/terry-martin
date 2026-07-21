import { experience } from "@/content/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-pad scroll-mt-20 border-t border-border py-24 md:py-32"
    >
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
            Experience
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-[-0.03em] text-foreground">
            Senior delivery across healthcare, PE, and SaaS.
          </h2>
        </div>

        <ol className="mt-14 divide-y divide-border border-y border-border">
          {experience.map((job) => (
            <li
              key={job.company}
              className="grid gap-6 py-10 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-12 md:py-12"
            >
              <div>
                <p className="text-[13px] text-subtle">{job.period}</p>
                <p className="mt-2 text-[15px] text-muted">{job.location}</p>
              </div>
              <div>
                <h3 className="text-[1.25rem] font-semibold tracking-tight text-foreground md:text-[1.35rem]">
                  {job.role}
                </h3>
                <p className="mt-1 text-[15px] font-medium text-muted">
                  {job.company}
                </p>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
                  {job.summary}
                </p>
                <ul className="mt-5 max-w-3xl space-y-2.5">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 text-[15px] leading-relaxed text-foreground/85 before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-subtle"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
