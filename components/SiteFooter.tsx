import Image from "next/image";
import Link from "next/link";
import { LINKS, MEDIA, NAV } from "@/data/brand";
import { SocialLinks } from "./icons";

/** Footer: logo, menu, e-mail and social links, next to the Brandlab and Argus logos. */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap sf-inner">
        <div className="sf-main">
          <Link href="/" className="sf-brand" aria-label="Abdullah Nurata — Ana Sayfa">
            <Image src={MEDIA.lockup.src} alt="" width={MEDIA.lockup.w} height={MEDIA.lockup.h} sizes="140px" />
          </Link>
          <nav className="sf-nav" aria-label="Alt menü">
            <ul>
              {NAV.map((it) => (
                <li key={it.href}>
                  <Link href={it.href}>{it.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <a className="sf-mail" href={LINKS.emailHref}>
            {LINKS.email}
          </a>
          <SocialLinks className="sf-social" />
        </div>
        <div className="sf-partners">
          <a href={LINKS.brandlab} target="_blank" rel="noopener noreferrer" className="pl-brandlab" aria-label="Brandlab">
            <Image src={MEDIA.brandlabLight.src} alt="brandlab" width={MEDIA.brandlabLight.w} height={MEDIA.brandlabLight.h} sizes="150px" />
          </a>
          <a href={LINKS.argus} target="_blank" rel="noopener noreferrer" className="pl-argus" aria-label="Argus Growth Agency">
            <Image src={MEDIA.argusLight.src} alt="Argus Growth Agency" width={MEDIA.argusLight.w} height={MEDIA.argusLight.h} sizes="150px" />
          </a>
        </div>
      </div>
    </footer>
  );
}
