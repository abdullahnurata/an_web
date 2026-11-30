import Image from "next/image";
import Link from "next/link";
import Rich from "./Rich";
import Highlight from "./Highlight";
import { ABOUT, LINKS, MEDIA } from "@/data/content";

/**
 * "Hakkımda" block: section title, photo on the left, biography on the right.
 * `portrait` = black-and-white photo (home), `circle` = the original round stage photo (Hakkımda).
 */
export default function AboutBlock({
  heading,
  headingId,
  as: H = "h2",
  photo,
  partners,
}: {
  heading: string;
  headingId: string;
  as?: "h1" | "h2";
  photo: "portrait" | "circle";
  partners?: boolean;
}) {
  return (
    <>
      <div className="section-head">
        <H id={headingId} className="section-title">
          <Highlight text={heading} />
        </H>
      </div>
      <div className="about-grid">
        {photo === "portrait" ? (
          <figure className="about-photo reveal">
            <Image
              src={MEDIA.heroServices.src}
              alt="Abdullah Nurata"
              fill
              sizes="(max-width: 860px) 90vw, 400px"
              style={{ objectPosition: "79% 40%" }}
            />
          </figure>
        ) : (
          <figure className="about-photo about-photo--circle reveal">
            <Image src={MEDIA.portraitStage.src} alt="Abdullah Nurata" fill sizes="(max-width: 860px) 320px, 400px" />
          </figure>
        )}
        <div className="about-text prose">
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i}>
              <Rich segs={p} />
            </p>
          ))}
          <p className="about-linkedin">
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              {ABOUT.linkedin.before}
              <span>{ABOUT.linkedin.link}</span>
              {ABOUT.linkedin.after}
            </a>
          </p>
          {partners && (
            <div className="about-partners partner-logos">
              <a href={LINKS.brandlab} target="_blank" rel="noopener noreferrer" className="pl-brandlab" aria-label="Brandlab">
                <Image src={MEDIA.brandlabDark.src} alt="brandlab" width={MEDIA.brandlabDark.w} height={MEDIA.brandlabDark.h} sizes="118px" />
              </a>
              <a href={LINKS.argus} target="_blank" rel="noopener noreferrer" className="pl-argus" aria-label="Argus Growth Agency">
                <Image src={MEDIA.argusDark.src} alt="Argus Growth Agency" width={MEDIA.argusDark.w} height={MEDIA.argusDark.h} sizes="104px" />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="pl-mark" aria-label="LinkedIn">
                <Image src={MEDIA.markDark.src} alt="" width={MEDIA.markDark.w} height={MEDIA.markDark.h} sizes="44px" />
              </a>
            </div>
          )}
          {!partners && (
            <div className="about-actions">
              <Link href="/contact" className="btn btn--dark">
                İletişim
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
