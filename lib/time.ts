// Open/closed and hours, always on Michigan time (America/Detroit), never the
// visitor's. Pure functions: the clock is passed in, so pages can prerender
// and the browser fills in the live status.

import type { WeekHours } from "@/lib/northern-curiosity";

export const TIME_ZONE = "America/Detroit";

export const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const DAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

/** Day of week (0 = Sunday) and decimal hour in Michigan. */
export function michiganNow(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: DAY_INDEX[get("weekday")], hour: (Number(get("hour")) % 24) + Number(get("minute")) / 60 };
}

/** 10 → "10am", 17 → "5pm", 12 → "12pm". */
export function clock(h: number) {
  const whole = Math.floor(h);
  const mins = Math.round((h - whole) * 60);
  const hour12 = whole % 12 || 12;
  return `${hour12}${mins ? `:${String(mins).padStart(2, "0")}` : ""}${whole % 24 >= 12 ? "pm" : "am"}`;
}

/** text: "Open till 5pm" / "Opens Thu 11am". sign: the same without "Open/Opens",
 *  for the open sign, where the dot already says open (glow) or closed (ring). */
export type ShopStatus = { open: boolean; text: string; sign: string };

export function shopStatus(hours: WeekHours, date: Date): ShopStatus {
  const { day, hour } = michiganNow(date);
  const today = hours[day];
  if (today && hour >= today[0] && hour < today[1]) return { open: true, text: `Open till ${clock(today[1])}`, sign: `Till ${clock(today[1])}` };
  if (today && hour < today[0]) return { open: false, text: `Opens ${clock(today[0])}`, sign: `Today ${clock(today[0])}` };
  for (let offset = 1; offset <= 7; offset++) {
    const d = (day + offset) % 7;
    const h = hours[d];
    if (h) {
      const when = `${offset === 1 ? "tomorrow" : DAY_SHORT[d]} ${clock(h[0])}`;
      return { open: false, text: `Opens ${when}`, sign: when.charAt(0).toUpperCase() + when.slice(1) };
    }
  }
  return { open: false, text: "Closed", sign: "Closed" };
}

/** Hours listed Wednesday first, the way the week runs for these shops. */
export const WEEK_ORDER = [3, 4, 5, 6, 0, 1, 2] as const;
