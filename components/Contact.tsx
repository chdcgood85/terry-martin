import { profile } from "@/content/profile";

const links = [
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email },
  { label: "Phone", href: `tel:${profile.phone.replace(/\D/g, "")}`, value: profile.phone },
  { label: "LinkedIn", href: profile.linkedin, value: "terry-martin-25558877" },
  { label: "GitHub", href: profile.github, value: "wr0110" },
  { label: "Resume", href: profile.resumeUrl, value: "View on FlowCV" },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="section-pad scroll-mt-20 border-t border-border py-24 md:py-32"
    >
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
            Contact
          </p>
          <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-[-0.03em] text-foreground">
            Let&apos;s talk about your next product.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            {profile.openTo}. Based in {profile.location}.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="block rounded-3xl border border-border bg-surface px-6 py-5 transition-colors hover:bg-surface-soft"
              >
                <p className="text-[13px] text-subtle">{link.label}</p>
                <p className="mt-1 text-[15px] font-medium tracking-tight text-foreground">
                  {link.value}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
