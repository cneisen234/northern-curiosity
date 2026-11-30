"use client";

// One shop at a time, picked with a Lewiston / Fairview toggle (Chris,
// 2026-11-29: the two side by side looked off). Each shows whether it's open
// now, the address with directions, the week's hours and a map whose pin shows
// their name. The choice follows the address bar (#lewiston / #fairview), so a
// link can open straight to either shop.

import { useSyncExternalStore } from "react";
import { HoursList, OpenLine } from "@/components/OpenStatus";
import { nc, shops, type Shop } from "@/lib/northern-curiosity";

// The address bar's #lewiston / #fairview is the source of truth.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
const hashNow = () => window.location.hash.replace("#", "");
const noHashOnServer = () => "";

export default function VisitShops() {
  const hash = useSyncExternalStore(subscribe, hashNow, noHashOnServer);
  const key: Shop["key"] = shops.some((x) => x.key === hash) ? (hash as Shop["key"]) : shops[0].key;

  const pick = (k: Shop["key"]) => {
    window.history.replaceState(null, "", `#${k}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  const s = shops.find((x) => x.key === key) ?? shops[0];

  return (
    <>
      <div className="view-toggle" role="group" aria-label="Pick a shop">
        {shops.map((x) => (
          <button key={x.key} type="button" aria-pressed={x.key === key} onClick={() => pick(x.key)} className="label">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
              <circle cx="12" cy="10" r="2.4" />
            </svg>
            {x.town}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-start lg:gap-16">
        <div aria-live="polite">
          <h2 className="display text-[clamp(2.4rem,4.4vw,3.2rem)] leading-none">{s.town}</h2>
          <address className="mt-3 not-italic text-[1.15rem] leading-relaxed">
            {s.street}
            <br />
            {s.cityStateZip}
          </address>
          <div className="mt-3 text-[1.05rem]">
            <OpenLine shop={s} />
          </div>
          <a href={s.mapsHref} target="_blank" rel="noopener noreferrer" className="btn label mt-5">
            Directions
          </a>
          <div className="mt-9">
            <HoursList shop={s} light />
          </div>
        </div>

        <div className="gallery-mat">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-page lg:aspect-[5/4]">
            <iframe
              key={s.key}
              src={s.mapsEmbed}
              title={`Map: ${nc.name}, ${s.street}, ${s.cityStateZip}`}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </>
  );
}
