"use client";

// What's in the shop, two ways, with a toggle between them:
//   Gallery (the default): the photo gallery carried over from Refind Boutique
//     (Chris, 2026-11-29), dressed in Northern Curiosity's look. A matted frame
//     crowned with their antlers, plank arrows, glow dots and a counter, swipe
//     and arrow keys, and the finds as chips to pick a photo.
//   All photos: every photo matted at its own shape, in loose columns.
// Either way a photo opens full size in one branded viewer (arrows, swipe,
// Escape; focus returns to what opened it).

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Glass from "@/components/Glass";
import type { Find } from "@/lib/finds";

function Icon({ d, size = 22 }: { d: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

type View = "gallery" | "all";

/* ---- The toggle ----------------------------------------------------------- */

function ViewToggle({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  const options: { v: View; label: string; icon: string }[] = [
    { v: "gallery", label: "Gallery", icon: "M4 5h16v14H4zM8 19v1M16 19v1" },
    { v: "all", label: "All photos", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  ];
  return (
    <div className="view-toggle" role="group" aria-label="How to show the photos">
      {options.map((o) => (
        <button key={o.v} type="button" aria-pressed={view === o.v} onClick={() => onChange(o.v)} className="label">
          <Icon d={o.icon} size={18} />
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---- Gallery (carried over from Refind, in Northern Curiosity's look) ------ */

/** A cream mat around the photo, crowned with their antlers. */
function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div className="gallery-mat">
        <div className="overflow-hidden rounded-[3px]">{children}</div>
      </div>
      <div className="gallery-crown" aria-hidden="true">
        <i />
      </div>
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir === 1 ? "Next photo" : "Previous photo"}
      onClick={onClick}
      className={`viewer-btn absolute top-1/2 z-10 -translate-y-1/2 transition-transform hover:scale-105 ${dir === 1 ? "-right-3 sm:-right-6" : "-left-3 sm:-left-6"}`}
    >
      <Icon d={dir === 1 ? "m9 5 7 7-7 7" : "M15 5 8 12l7 7"} />
    </button>
  );
}

function Gallery({ finds, onOpen, intro }: { finds: Find[]; onOpen: (i: number, from: HTMLElement) => void; intro: ReactNode }) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = finds.length;
  const go = useCallback((dir: number) => setActive((a) => (a + dir + count) % count), [count]);

  return (
    // Phones: intro, then the photo, then the chips (13 chips would push the photo
    // off the screen). Wide screens: intro and chips on the left, photo on the right.
    <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-x-16 lg:gap-y-8">
      <div className="lg:self-end">{intro}</div>

      {/* The finds: pick one to see its photo */}
      <ul className="order-3 flex flex-wrap gap-2.5 lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start">
        {finds.map((f, i) => (
          <li key={f.src}>
            <button type="button" onClick={() => setActive(i)} aria-pressed={i === active} className="chip">
              {f.caption}
            </button>
          </li>
        ))}
      </ul>

      <div
        className="relative mx-auto w-full max-w-[27rem] pt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        role="group"
        aria-roledescription="carousel"
        aria-label="Photos from the shop"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="relative">
          <Frame>
            <div
              onTouchStart={(e) => {
                touchX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
                touchX.current = null;
              }}
            >
              <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
                {finds.map((f, i) => (
                  <div key={f.src} className="min-w-full" aria-hidden={i !== active} aria-roledescription="slide" aria-label={`${i + 1} of ${count}: ${f.caption}`}>
                    <button
                      type="button"
                      tabIndex={i === active ? 0 : -1}
                      onClick={(e) => onOpen(i, e.currentTarget)}
                      aria-label={`${f.caption}: see it full size`}
                      className="shop-photo-plain relative block aspect-[4/5] w-full bg-page"
                    >
                      <Image src={f.src} alt={f.alt} fill className="object-cover" sizes="(max-width: 640px) 92vw, 430px" loading={i === 0 ? "eager" : "lazy"} />
                      <span className="shop-look" aria-hidden="true">
                        <Glass />
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Frame>
          <ArrowButton dir={-1} onClick={() => go(-1)} />
          <ArrowButton dir={1} onClick={() => go(1)} />
        </div>

        {/* Dots + counter */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-2">
            {finds.map((f, i) => (
              <button
                key={f.src}
                type="button"
                aria-label={`Show ${f.caption}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className="h-2.5 rounded-full transition-all"
                style={{ width: i === active ? 22 : 10, background: i === active ? "var(--glow)" : "var(--line)" }}
              />
            ))}
          </div>
          <p className="label text-[0.95rem] text-muted">
            {active + 1} <span className="text-ember-ink">/</span> {count}
          </p>
          <p className="font-bold">{finds[active].caption}</p>
        </div>
      </div>
    </div>
  );
}

/* ---- All photos ----------------------------------------------------------- */

function Wall({ finds, onOpen }: { finds: Find[]; onOpen: (i: number, from: HTMLElement) => void }) {
  return (
    <ul className="shop-grid">
      {finds.map((item, i) => (
        <li key={item.src} className="shop-item">
          <button type="button" className="shop-photo" onClick={(e) => onOpen(i, e.currentTarget)} aria-label={`${item.caption}: see it full size`}>
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
              loading={i < 3 ? "eager" : "lazy"}
              className="h-auto w-full"
            />
            <span className="shop-look" aria-hidden="true">
              <Glass />
            </span>
          </button>
          <p className="mt-3 font-bold">{item.caption}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---- The full-size viewer -------------------------------------------------- */

export default function ShopViews({ finds, intro }: { finds: Find[]; intro: ReactNode }) {
  const [view, setView] = useState<View>("gallery");
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);

  const openAt = useCallback((i: number, from: HTMLElement) => {
    opener.current = from;
    setOpen(i);
  }, []);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((by: number) => setOpen((i) => (i === null ? i : (i + by + finds.length) % finds.length)), [finds.length]);

  useEffect(() => {
    if (open === null) return;
    const returnTo = opener.current;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      returnTo?.focus();
    };
  }, [open, close, step]);

  const f = open === null ? null : finds[open];

  return (
    <>
      {view === "gallery" ? (
        <Gallery
          finds={finds}
          onOpen={openAt}
          intro={
            <>
              {intro}
              <div className="mt-7">
                <ViewToggle view={view} onChange={setView} />
              </div>
            </>
          }
        />
      ) : (
        <>
          {intro}
          <div className="mb-10 mt-7 md:mb-12">
            <ViewToggle view={view} onChange={setView} />
          </div>
          <Wall finds={finds} onOpen={openAt} />
        </>
      )}

      {f && open !== null ? (
        <div
          className="viewer"
          role="dialog"
          aria-modal="true"
          aria-label={f.caption}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="viewer-frame">
            <Image src={f.src} alt={f.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="viewer-bar">
            <p className="font-bold">
              {f.caption}
              <span className="ml-3 font-normal text-dusk-cream/70">
                {open + 1} / {finds.length}
              </span>
            </p>
            <div className="flex gap-2">
              <button type="button" className="viewer-btn" onClick={() => step(-1)} aria-label="Previous photo">
                <Icon d="M15 5 8 12l7 7" />
              </button>
              <button type="button" className="viewer-btn" onClick={() => step(1)} aria-label="Next photo">
                <Icon d="m9 5 7 7-7 7" />
              </button>
              <button type="button" ref={closeBtn} className="viewer-btn" onClick={close} aria-label="Close">
                <Icon d="M6 6l12 12M18 6 6 18" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
