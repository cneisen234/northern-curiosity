import type { Metadata } from "next";
import Link from "next/link";
import Glass from "@/components/Glass";

export const metadata: Metadata = { title: "Page not found" };

// Shown for any address that doesn't exist.
export default function NotFound() {
  return (
    <section className="wrap py-20 md:py-28">
      <Glass className="h-16 w-16 text-ember-ink" />
      <p className="label mt-6 text-muted">Page not found</p>
      <h1 className="display mt-2 text-[clamp(2.6rem,7vw,4.4rem)]">
        We looked, but that page <span className="text-ember-ink">isn&apos;t here.</span>
      </h1>
      <p className="mt-4 max-w-[32rem] text-[1.15rem] text-muted">It may have moved. Try the home page, or find the shops.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn label">
          Home
        </Link>
        <Link href="/visit" className="btn btn-line label">
          Hours &amp; directions
        </Link>
      </div>
    </section>
  );
}
