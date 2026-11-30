import type { Metadata } from "next";
import SubscribeForm from "@/components/SubscribeForm";
import SliceBox from "@/components/SliceBox";
import Highlight from "@/components/Highlight";
import { CONTACT, LINKS } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <main className="site-main" id="main">
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h1 className="section-title">
              <Highlight text={CONTACT.heading} />
            </h1>
          </div>
          <div className="contact-grid">
            <div className="carousel-frame">
              <SliceBox slides={CONTACT.slides} />
            </div>
            <div className="contact-text">
              <p className="contact-intro">{CONTACT.intro}</p>
              <a className="contact-mail" href={LINKS.emailHref}>
                {LINKS.email}
              </a>
              <p className="contact-phone">
                {CONTACT.phone.before}
                <a className="text-link" href={LINKS.tel}>
                  {CONTACT.phone.link}
                </a>
                {CONTACT.phone.after}
              </p>
              <div className="contact-sub">
                <SubscribeForm variant="contact" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
