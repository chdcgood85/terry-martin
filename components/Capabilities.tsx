import { capabilityGroups } from "@/content/profile";

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="section-pad scroll-mt-20 border-t border-border bg-surface py-24 md:py-32"
    >
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
            Capabilities
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-[-0.03em] text-foreground">
            The craft behind the product.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            Curated strengths for remote senior roles — not an exhaustive keyword
            dump.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {capabilityGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-[14px] leading-relaxed text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
