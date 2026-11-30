import type { Metadata } from "next";
import VisitShops from "@/components/VisitShops";
import { nc } from "@/lib/northern-curiosity";

export const metadata: Metadata = {
  title: "Hours & directions",
  description:
    "Hours and directions for Northern Curiosity's two shops: 5145 County Road 612 in Lewiston and 2041 E Miller Rd in Fairview, Michigan.",
};

// Hours and directions, one shop at a time (components/VisitShops.tsx).
export default function Visit() {
  return (
    <section className="wrap pb-20 pt-12 md:pb-24 md:pt-16">
      {/* [reel] "Come for a visit!" */}
      <span className="hand inline-block -rotate-2">Come for a visit!</span>
      <h1 className="display mb-8 mt-3 text-[clamp(2.8rem,6.6vw,5rem)]">Hours &amp; directions</h1>

      <VisitShops />

      <p className="mt-16 text-muted">
        Questions? Call{" "}
        <a href={nc.phoneHref} className="font-bold text-lettering underline-offset-4 hover:underline">
          {nc.phone}
        </a>
        .
      </p>
    </section>
  );
}
