import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectMedia } from "@/components/ProjectMedia";
import {
  getAllProjectSlugs,
  getProject,
  projects,
} from "@/content/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: project.title,
      description: project.subtitle,
      images: [project.heroImage],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-32">
      <div className="section-pad container-wide">
        <Link
          href="/#work"
          className="text-[13px] font-medium text-muted transition-colors hover:text-foreground"
        >
          ← Selected work
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="text-[13px] text-subtle">
            {project.sector}
            <span className="mx-2">·</span>
            {project.year}
          </p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground">
            {project.title}
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-muted md:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-4 text-[15px] font-medium text-accent">
            {project.outcome}
          </p>
        </header>

        <div className="mt-12">
          <ProjectMedia
            src={project.heroImage}
            alt={`${project.title} product preview`}
            priority
          />
        </div>

        <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-16">
          <aside>
            <h2 className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
              Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2 md:flex-col md:gap-2.5">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-[13px] text-muted md:w-fit"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          <div className="max-w-2xl space-y-12">
            <section>
              <h2 className="text-[1.25rem] font-semibold tracking-tight text-foreground">
                Overview
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="text-[1.25rem] font-semibold tracking-tight text-foreground">
                Challenges
              </h2>
              <ul className="mt-4 space-y-3">
                {project.challenges.map((item) => (
                  <li
                    key={item}
                    className="relative pl-4 text-[16px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-subtle"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[1.25rem] font-semibold tracking-tight text-foreground">
                Contributions
              </h2>
              <ul className="mt-4 space-y-3">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="relative pl-4 text-[16px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-subtle"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[1.25rem] font-semibold tracking-tight text-foreground">
                Results
              </h2>
              <ul className="mt-4 space-y-3">
                {project.results.map((item) => (
                  <li
                    key={item}
                    className="relative pl-4 text-[16px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-24 border-t border-border pt-16">
            <h2 className="text-[1.25rem] font-semibold tracking-tight text-foreground">
              More work
            </h2>
            <ul className="mt-8 grid gap-10 md:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${item.slug}`} className="group block">
                    <ProjectMedia
                      src={item.image}
                      alt={`${item.title} preview`}
                      className="transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                    <h3 className="mt-5 text-[1.15rem] font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14px] text-muted">{item.outcome}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
