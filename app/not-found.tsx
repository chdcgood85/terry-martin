import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-pad flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-subtle">
        404
      </p>
      <h1 className="mt-3 text-[clamp(1.75rem,4vw,2.5rem)] font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-[16px] text-muted">
        That route doesn&apos;t exist. Head back to the portfolio home.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-accent px-6 text-[15px] font-medium text-white hover:bg-accent-hover"
      >
        Back home
      </Link>
    </div>
  );
}
