import type { Metadata } from "next";
import data from "@/data/reviews.json";
import { shops } from "@/lib/northern-curiosity";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What customers say about Northern Curiosity Thrift Store and More in Lewiston and Fairview, Michigan.",
};

// Reviews replaced the About page (Chris, 2026-11-29). Five-star reviews only,
// word for word (data/reviews.json). The hand accent is the shop's own line,
// from its reply to a Google review: "you never know what you'll find!"

function Stars({ count }: { count: number }) {
  return (
    <span className="flex gap-1 text-glow" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
          <path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <>
      <section className="wrap pb-20 pt-12 md:pb-24 md:pt-16">
        {/* [owner reply, Google] "With our constantly changing inventory, you never know what you’ll find!" */}
        <span className="hand inline-block -rotate-2">You never know what you’ll find!</span>
        <h1 className="display mt-3 text-[clamp(3rem,7vw,5.4rem)]">Reviews</h1>

        <ul className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
          {data.reviews.map((r) => (
            <li key={r.name}>
              <figure className="gallery-mat flex h-full flex-col p-7 md:p-9">
                <Stars count={r.stars} />
                <blockquote className="heading mt-5 flex-1 text-[clamp(1.35rem,2.2vw,1.65rem)] leading-snug">“{r.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <span className="font-bold">{r.name}</span>
                  <span className="text-muted"> · {r.source}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <div className="antler-rule mx-auto max-w-[24rem]" aria-hidden="true">
            <i />
          </div>
          <h2 className="heading mt-5 text-[clamp(2rem,4vw,2.8rem)]">Leave us a review</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {shops.map((s, i) => (
              <a key={s.key} href={s.mapsHref} target="_blank" rel="noopener noreferrer" className={`btn label ${i > 0 ? "btn-line" : ""}`}>
                {s.town} on Google
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
