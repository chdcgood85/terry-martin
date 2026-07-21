import { profile } from "@/content/profile";

export function About() {
  return (
    <section
      id="about"
      className="section-pad scroll-mt-20 border-t border-border py-24 md:py-32"
    >
      <div className="container-wide grid gap-12 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-20">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
            About
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold tracking-[-0.03em] text-foreground">
            Built for remote product teams.
          </h2>
        </div>
        <div className="max-w-2xl space-y-5">
          {profile.about.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[17px] leading-relaxed text-muted md:text-lg"
            >
              {paragraph}
            </p>
          ))}
          <p className="pt-2 text-[15px] text-foreground/80">
            <span className="font-medium text-foreground">
              {profile.education.degree}
            </span>
            <span className="text-subtle"> · </span>
            {profile.education.school}
            <span className="text-subtle"> · </span>
            {profile.education.years}
          </p>
        </div>
      </div>
    </section>
  );
}
