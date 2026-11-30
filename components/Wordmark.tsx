import Glass from "@/components/Glass";
import { nc } from "@/lib/northern-curiosity";

// Their wordmark, rebuilt from the cover: NORTHERN / CURIOSITY in the matched
// face (Montserrat), their own antlers (traced from the cover) for the first O,
// and their magnifying glass for the second. Size it with font-size.
export default function Wordmark({ className = "", align = "center" }: { className?: string; align?: "center" | "left" }) {
  return (
    <span className={`wordmark ${align === "left" ? "wordmark-left" : ""} ${className}`} role="img" aria-label={nc.shortName}>
      <span className="line" aria-hidden="true">
        N<i className="antlers" />
        RTHERN
      </span>
      <span className="line" aria-hidden="true">
        CURI
        <Glass className="glass" />
        SITY
      </span>
    </span>
  );
}
