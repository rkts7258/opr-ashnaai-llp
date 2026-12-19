import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        That page is not in the research archive.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
        The link may be outdated. The research desk and the contact form are both one click away.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white glow-accent"
        >
          Back to home
        </Link>
        <Link
          href="/research"
          className="rounded-full border border-line px-6 py-3 text-sm text-paper hover:border-accent"
        >
          Read the research
        </Link>
      </div>
    </section>
  );
}
