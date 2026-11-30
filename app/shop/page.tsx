import type { Metadata } from "next";
import Link from "next/link";
import ShopViews from "@/components/ShopViews";
import { finds } from "@/lib/finds";
import { mainAction, nc } from "@/lib/northern-curiosity";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "A look at what's in the shop at Northern Curiosity: antlers, decoys, old signs, enamelware, dishes, jewelry, clothing and more. New stock every day in Lewiston and Fairview, Michigan.",
};

// What's in the shop right now: no online checkout (Chris, 2026-11-29). Their
// photos as a gallery (the default) or all at once, full size on tap, and the
// way to the shops.
export default function Shop() {
  return (
    <>
      <section className="wrap pb-10 pt-12 md:pb-14 md:pt-16">
        <ShopViews
          finds={finds}
          intro={
            <>
              <span className="hand inline-block -rotate-2">{nc.newStock}</span>
              <h1 className="display mt-3 text-[clamp(3rem,7vw,5.4rem)]">In the shop</h1>
            </>
          }
        />
      </section>

      <section className="wrap pb-20 pt-10 text-center md:pb-24">
        <div className="antler-rule mx-auto max-w-[24rem]" aria-hidden="true">
          <i />
        </div>
        {/* [reel] "Come for a visit!" */}
        <h2 className="heading mt-5 text-[clamp(2.2rem,4.4vw,3.2rem)]">Come for a visit!</h2>
        <Link href={mainAction.href} className="btn label mt-7">
          {mainAction.label}
        </Link>
      </section>
    </>
  );
}
