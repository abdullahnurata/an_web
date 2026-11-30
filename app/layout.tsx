import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import "./blog.css";
import "./wix.css";
import "./rt-vars.css";
import { fontVariables } from "./fonts";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BackToTop from "@/components/BackToTop";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abdullah Nurata | Pazarlama • Marka • Satış",
    template: "%s",
  },
  applicationName: SITE_NAME,
  generator: undefined,
  formatDetection: { telephone: false },
  verification: {
    google: "sQaC_bYceNYhFjJpVeoPXeVv7tDXMnFgjFJjW813nRU",
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/blog-feed.xml", title: "Abdullah Nurata - RSS" }],
    },
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: "tr_TR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/*
 * Scale factor of the homepage hero, which keeps the original Wix layout:
 *  - < 768px  : the 320px mobile stage is scaled to the device width
 *  - 768-979px: the 980px desktop stage is scaled down to fit
 *  - >= 980px : 1:1
 */
const scaleScript = `(function(){var d=document.documentElement;function f(){var w=d.clientWidth||window.innerWidth;var z=w<768?w/320:(w<980?w/980:1);d.style.setProperty('--z',String(z));}f();window.addEventListener('resize',f);})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scaleScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          İçeriğe geç
        </a>
        <div className="site">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <BackToTop />
      </body>
    </html>
  );
}
