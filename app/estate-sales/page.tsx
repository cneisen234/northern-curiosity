import type { Metadata } from "next";
import Link from "next/link";
import EstateForm from "@/components/EstateForm";
import { nc } from "@/lib/northern-curiosity";

export const metadata: Metadata = {
  title: "Estate Sales",
  description: "Northern Curiosity is an estate sale service in Northern Michigan. Tell us about the estate, or give us a call.",
};

// Estate sales: their own line, the form, and a way to call. They've published
// nothing about how the service runs, so no process steps are shown (Chris,
// 2026-11-29: keep it to their words plus the form) and there are no photos of
// their estate sales.
export default function EstateSales() {
  return (
    <section className="wrap py-14 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-16">
        <div className="lg:pt-6">
          <h1 className="display text-[clamp(3rem,7vw,5.4rem)]">Estate sales</h1>
          {/* [fb] intro: "…Estate Sale service company in Beautiful Northern Michigan." */}
          <p className="mt-5 max-w-[26rem] text-[1.25rem] leading-snug">Estate sale service in Beautiful Northern Michigan.</p>

          <div className="antler-rule mt-10 max-w-[18rem]" aria-hidden="true">
            <i />
          </div>

          <p className="mt-8 font-bold">Rather talk it over?</p>
          <a href={nc.phoneHref} className="btn label mt-3">
            Call {nc.phone}
          </a>
          <p className="mt-6 text-muted">
            Or stop in at either shop.{" "}
            <Link href="/visit" className="font-bold text-ember-ink underline-offset-4 hover:underline">
              Hours &amp; directions
            </Link>
          </p>
        </div>

        <EstateForm />
      </div>
    </section>
  );
}
