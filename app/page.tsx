import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Glass from "@/components/Glass";
import { HoursList, OpenSign } from "@/components/OpenStatus";
import { Horizon } from "@/components/Sundown";
import Wordmark from "@/components/Wordmark";
import { homeFinds } from "@/lib/finds";
import { mainAction, nc, shops } from "@/lib/northern-curiosity";

export const metadata: Metadata = {
  title: { absolute: `${nc.shortName} | Thrift Store & More in Lewiston and Fairview, Michigan` },
  description:
    "Northern Curiosity Thrift Store and More: a thrift shop and estate sale service with shops in Lewiston and Fairview, Michigan. New stock every day.",
};

// A few finds from the shelves (data/finds.json), each seen through their magnifying glass.
const finds = homeFinds;

const whatWeDo = [
  { href: "/shop", title: "Thrift shop", text: "New stock every day.", cta: "See the shop" },
  // [fb] intro, the estate sale half of it
  { href: "/estate-sales", title: "Estate sales", text: "Estate sale service in Beautiful Northern Michigan.", cta: "Estate sales" },
  { href: "/donations", title: "Donations", text: nc.donations, cta: "Donations" },
];

const TILTS = [-2, 1.5, -1, 2];

export default function Home() {
  // Their line, with "found!" set separately so the glass can be its "o".
  const lead = nc.headline.replace(/ found!$/, "");

  return (
    <>
      {/* ---- Hero: their words, and their mark with the open sign hung from it ---- */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="hand">{nc.newStock}</span>
            <h1 className="display">
              {lead}{" "}
              <em className="found" aria-label="found!">
                <span aria-hidden="true">
                  f<Glass weight="heavy" />
                  und!
                </span>
              </em>
            </h1>
            <p className="lede">{nc.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={mainAction.href} className="btn label">
                {mainAction.label}
              </Link>
              <Link href="/estate-sales" className="btn btn-line label">
                Estate sales
              </Link>
            </div>
          </div>

          <div className="lockup">
            <Wordmark />
            <span className="plank plank-tag">{nc.tagline}</span>
            <OpenSign />
          </div>
        </div>
      </section>

      <Horizon />

      {/* ---- The two shops ---- */}
      <section className="shops bg-dusk text-dusk-cream">
        <div className="wrap">
          <div className="antler-rule max-w-[22rem] text-glow" aria-hidden="true">
            <i />
          </div>
          <h2 className="heading mt-5 text-[clamp(2.2rem,4.6vw,3.4rem)]">Lewiston &amp; Fairview</h2>
          <p className="mt-3 max-w-[32rem] text-[1.1rem] text-dusk-cream/85">{nc.communities}</p>

          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            {shops.map((s) => (
              <div key={s.key}>
                <h3 className="display text-[1.9rem] leading-none">{s.town}</h3>
                <p className="mt-2 text-dusk-cream/80">
                  {s.street}, {s.cityStateZip}
                </p>
                <a href={s.mapsHref} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-bold underline underline-offset-4 hover:text-glow">
                  Directions
                </a>
                <div className="mt-5">
                  <HoursList shop={s} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Thrift shop & more: finds through the glass, then what they do ---- */}
      <section className="py-20 md:py-24">
        <div className="wrap">
          <div className="mx-auto max-w-[38rem] text-center">
            <div className="antler-rule" aria-hidden="true">
              <i />
            </div>
            <h2 className="heading mt-5 text-[clamp(2.2rem,4.4vw,3.2rem)]">{nc.tagline}</h2>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
            {finds.map((f, i) => (
              <li key={f.src} className="flex flex-col items-center">
                <Link href="/shop" className="lens" style={{ rotate: `${TILTS[i]}deg` }} aria-label={`${f.caption}: see the shop`}>
                  <span className="lens-photo">
                    <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1024px) 200px, 40vw" className="object-cover" />
                  </span>
                  <Glass weight="lens" />
                </Link>
                <p className="mt-4 text-center font-bold">{f.caption}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid border-t border-line md:grid-cols-3 md:border-t-0">
            {whatWeDo.map((w, i) => (
              <div
                key={w.href}
                className={`border-b border-line py-7 md:border-b-0 md:py-0 ${i > 0 ? "md:border-l md:pl-9" : ""} ${i < 2 ? "md:pr-9" : ""}`}
              >
                <h3 className="display text-[1.45rem] tracking-[-0.015em]">{w.title}</h3>
                <p className="mt-2 text-muted">{w.text}</p>
                <Link href={w.href} className="mt-3 inline-block font-bold text-ember-ink underline-offset-4 hover:underline">
                  {w.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
