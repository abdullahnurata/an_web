import type { Metadata } from "next";
import AboutBlock from "@/components/AboutBlock";
import { ABOUT } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("resume");

export default function ResumePage() {
  return (
    <main className="site-main" id="main">
      <section className="section">
        <div className="wrap">
          <AboutBlock as="h1" headingId="about-title" heading={ABOUT.heading} photo="circle" partners />
        </div>
      </section>
    </main>
  );
}
