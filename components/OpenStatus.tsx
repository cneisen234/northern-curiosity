"use client";

import { useSyncExternalStore } from "react";
import Glass from "@/components/Glass";
import { shops, type Shop } from "@/lib/northern-curiosity";
import { DAY_SHORT, WEEK_ORDER, clock, michiganNow, shopStatus } from "@/lib/time";

// Pages are prerendered, so the clock is only read in the browser. The server
// snapshot is null: the prerendered HTML shows plain labels, then the live
// status (on Michigan time) fills in after hydration and re-checks every minute.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}
const currentMinute = () => Math.floor(Date.now() / 60_000);
const noClockOnServer = () => null;

function useNow(): Date | null {
  const minute = useSyncExternalStore(subscribe, currentMinute, noClockOnServer);
  return minute === null ? null : new Date(minute * 60_000);
}

/** The open sign: the cover's plank, hung on two chains, one row per shop. */
export function OpenSign({ className = "" }: { className?: string }) {
  const now = useNow();
  return (
    <div className={`sign ${className}`}>
      <div className="chains" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="board plank" aria-live="polite">
        {shops.map((s) => {
          const status = now ? shopStatus(s.hours, now) : null;
          return (
            <div key={s.key} className={`row ${status && !status.open ? "closed" : ""}`}>
              <span className="town">{s.town}</span>
              <span className="state">
                {status ? <i className="dot" aria-hidden="true" /> : null}
                {/* the dot says open/closed to the eye; this says it to a screen reader */}
                {status ? <span className="sr-only">{status.open ? "Open, " : "Closed, "}</span> : null}
                {status ? status.sign : "Hours"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** A single line for one shop: the open dot and "Open till 5pm" / "Opens Thu 11am". */
export function OpenLine({ shop }: { shop: Shop }) {
  const now = useNow();
  const status = now ? shopStatus(shop.hours, now) : null;
  if (!status) return <p className="text-muted">Open hours</p>;
  return (
    <p className={`flex items-center gap-2 font-bold ${status.open ? "" : "closed"}`}>
      <i className="dot dot-on-light" aria-hidden="true" />
      {status.text}
    </p>
  );
}

/** One shop's week, Wednesday first, with today found by the glass. */
export function HoursList({ shop, light = false }: { shop: Shop; light?: boolean }) {
  const now = useNow();
  const today = now ? michiganNow(now).day : -1;
  return (
    <div className={`hours ${light ? "hours-light" : ""}`}>
      {WEEK_ORDER.map((d) => {
        const h = shop.hours[d];
        const cls = `${h ? "" : "off"} ${d === today ? "today" : ""}`;
        return [
          <div key={`${d}-day`} className={cls}>
            {d === today ? <Glass /> : null}
            {DAY_SHORT[d]}
            {d === today ? <span className="sr-only"> (today)</span> : null}
          </div>,
          <div key={`${d}-time`} className={cls}>
            {h ? `${clock(h[0])} – ${clock(h[1])}` : "Closed"}
          </div>,
        ];
      })}
    </div>
  );
}
