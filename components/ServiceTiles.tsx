import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/data/content";

/** The four services as linked tiles (icon + label), pointing at their sections on /hizmetler. */
export default function ServiceTiles() {
  return (
    <ul className="tiles" role="list">
      {SERVICES.map((s) => (
        <li key={s.id} className="tile-li">
          <Link href={`/hizmetler#${s.id}`} className="tile">
            <span className="tile-icon">
              <Image src={s.icon.src} alt="" width={s.icon.w} height={s.icon.h} sizes="116px" />
            </span>
            {s.tile.above && <span className="tile-small">{s.tile.above}</span>}
            <span className="tile-title">
              {s.tile.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </span>
            {s.tile.below && (
              <span className="tile-small" lang="en">
                {s.tile.below}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
