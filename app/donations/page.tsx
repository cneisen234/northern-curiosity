import type { Metadata } from "next";
import Image from "next/image";
import { OpenLine } from "@/components/OpenStatus";
import { nc, shops } from "@/lib/northern-curiosity";

export const metadata: Metadata = {
  title: "Donations",
  description: "Northern Curiosity welcomes donations at its shops in Lewiston and Fairview, Michigan. Please call for details.",
};

// Donations: their own words ("We welcome donations, please call for details"),
// a call button and both shops. The photo shows the shop; it makes no claim
// about donations.
export default function Donations() {
  return (
    <section className="wrap py-14 md:py-20">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-20">
        <div>
          <h1 className="display text-[clamp(3rem,7vw,5.4rem)]">Donations</h1>
          {/* [reel] "We welcome donations, please call for details" */}
          <p className="heading mt-6 text-[clamp(1.9rem,3.6vw,2.6rem)]">We welcome donations.</p>
          <p className="mt-2 text-[1.2rem] text-muted">Please call for details.</p>
          <a href={nc.phoneHref} className="btn label mt-7">
            Call {nc.phone}
          </a>

          <div className="antler-rule mt-12 max-w-[18rem]" aria-hidden="true">
            <i />
          </div>

          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {shops.map((s) => (
              <li key={s.key}>
                <h2 className="display text-[1.6rem] leading-none">{s.town}</h2>
                <p className="mt-2 text-muted">
                  {s.street}
                  <br />
                  {s.cityStateZip}
                </p>
                <div className="mt-2">
                  <OpenLine shop={s} />
                </div>
                <a href={s.mapsHref} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-bold text-ember-ink underline-offset-4 hover:underline">
                  Directions
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="mx-auto w-full max-w-[26rem] -rotate-[1.5deg]">
          <div className="gallery-mat">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px]">
              <Image
                src="/photos/dishes-and-kitchenware.webp"
                alt="Shelves of dishes, cups, bowls and plates in the shop"
                fill
                sizes="(min-width: 1024px) 416px, 90vw"
                className="object-cover object-[35%_50%]"
                loading="eager"
              />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
