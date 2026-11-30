import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import ServiceTiles from "@/components/ServiceTiles";
import Highlight from "@/components/Highlight";
import { ArrowUpIcon } from "@/components/icons";
import { MEDIA, SERVICES, SERVICES_INTRO, TRAININGS } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("hizmetler");

const pad = (n: number) => String(n).padStart(2, "0");

export default function ServicesPage() {
  return (
    <main className="site-main" id="main">
      <section className="hero hero--services" aria-labelledby="services-title">
        <div className="hero-bg">
          <Image src={MEDIA.heroServices.src} alt="" fill priority sizes="100vw" />
        </div>
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-content">
            <h1 id="services-title" className="hero-title rise">
              <Highlight text="Hizmetler" />
            </h1>
            <div className="services-intro rise" style={{ "--d": "0.15s" } as React.CSSProperties}>
              {SERVICES_INTRO.map((stanza, i) => (
                <p key={i}>
                  {stanza.map((line, j) => (
                    <span key={j}>
                      {j > 0 && <br />}
                      {j > 0 && " "}
                      {line}
                    </span>
                  ))}
                </p>
              ))}
            </div>
            <Image
              className="signature rise"
              style={{ "--d": "0.3s" } as React.CSSProperties}
              src={MEDIA.signature.src}
              alt="Abdullah Nurata"
              width={MEDIA.signature.w}
              height={MEDIA.signature.h}
              sizes="280px"
            />
          </div>
        </div>
      </section>

      <section className="section" aria-label="Hizmet başlıkları">
        <div className="wrap">
          <ServiceTiles />
        </div>
      </section>

      {SERVICES.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={"section svc" + (i % 2 === 0 ? " section--dark" : "")}
          aria-labelledby={`${s.id}-title`}
        >
          <div className="wrap svc-grid">
            <header className="svc-head">
              <span className="svc-num">{pad(i + 1)}</span>
              <span className="svc-icon">
                <Image src={s.icon.src} alt="" width={s.icon.w} height={s.icon.h} sizes="96px" />
              </span>
              <h2 id={`${s.id}-title`} className="svc-title">
                {s.heading.split(" ").map((w, k, all) => (
                  <Fragment key={k}>
                    {k > 0 && " "}
                    <span className={k === all.length - 1 ? "nowrap hl" : "nowrap"}>{w}</span>
                  </Fragment>
                ))}
              </h2>
            </header>
            <div className="svc-body">
              <p className="svc-lead">{s.lead}</p>
              {s.callout && (
                <div className="svc-callout">
                  <h3 className="svc-callout-label">
                    {s.callout.label}
                    <Image src={s.callout.icon.src} alt="" width={s.callout.icon.w} height={s.callout.icon.h} sizes="40px" />
                  </h3>
                  <p>{s.callout.text}</p>
                </div>
              )}
              <ol className="svc-points">
                {s.points.map((lines, j) => (
                  <li key={j}>
                    {lines.map((l, k) => (
                      <span key={k}>
                        {k > 0 && <br />}
                        {l}
                      </span>
                    ))}
                  </li>
                ))}
              </ol>
              {s.result && <p className="svc-result">{s.result}</p>}
              {s.cta && (
                <div className="svc-cta">
                  <a className="btn btn--dark" href={s.cta.href}>
                    {s.cta.label}
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="section section--dark trainings-section" aria-labelledby="trainings-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="trainings-title" className="section-title">
              <Highlight text={TRAININGS.heading} />
            </h2>
          </div>
          <ul className="trainings" role="list">
            {TRAININGS.items.map((t, i) => (
              <li key={t.title} className="training">
                <span className="training-num">{pad(i + 1)}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
          <div className="section-foot">
            <a className="btn btn--solid" href={TRAININGS.cta.href}>
              {TRAININGS.cta.label}
            </a>
          </div>
          <nav className="page-links" aria-label="Sayfa bağlantıları">
            <Link href="/">Ana Sayfa</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">İletişim</Link>
            <a href="#top" className="to-top">
              <ArrowUpIcon width={14} height={14} aria-hidden /> Yukarı
            </a>
          </nav>
        </div>
      </section>
    </main>
  );
}
