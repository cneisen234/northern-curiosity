import Link from "next/link";
import { SundownEdge } from "@/components/Sundown";
import Wordmark from "@/components/Wordmark";
import { nc, navLinks, shops } from "@/lib/northern-curiosity";

// Footer: the sundown edge, then dusk. Their wordmark, the same links as the
// header (one "Explore" column, since there are fewer than six), and both shops.
export default function Footer() {
  return (
    <footer className="mt-auto">
      <SundownEdge id="footer-sundown" seed={29} />
      <div className="relative bg-dusk text-dusk-cream">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={`${nc.shortName}, home`} className="inline-block text-[22px] text-dusk-cream">
              <Wordmark align="left" className="text-dusk-cream" />
            </Link>
            <p className="label mt-4 text-plank-cream">{nc.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <p className="label text-dusk-cream/70">Explore</p>
            <ul className="mt-3 space-y-1.5">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {shops.map((s) => (
            <div key={s.key}>
              <p className="label text-dusk-cream/70">{s.town}</p>
              <address className="mt-3 not-italic leading-relaxed">
                {s.street}
                <br />
                {s.cityStateZip}
              </address>
              <a href={s.mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold underline-offset-4 hover:underline">
                Directions
              </a>
            </div>
          ))}
        </div>
        <div className="border-t border-dusk-cream/15">
          <div className="wrap flex flex-wrap justify-between gap-3 py-5 text-[13px] text-dusk-cream/75">
            <p>© {nc.name}</p>
            <a href={nc.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
