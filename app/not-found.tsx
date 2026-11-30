import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "404 | Abdullah Nurata" },
  robots: { index: false },
};

/** Same wording as the site's original (Wix default) 404 page. */
export default function NotFound() {
  return (
    <main className="site-main nf" id="main">
      <p className="eyebrow">ERROR: PAGE NOT FOUND</p>
      <h1 className="nf-code">404</h1>
      <p className="nf-text">This page isn’t available.</p>
      <Link href="/" className="btn btn--dark">
        Go to Homepage
      </Link>
    </main>
  );
}
