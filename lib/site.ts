export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.abdullahnurata.com").replace(/\/$/, "");
export const SITE_NAME = "Abdullah Nurata";

/** Default social share image used by every static page on the original site. */
export const DEFAULT_OG_IMAGE = {
  url: "/media/40ebd2_5aaf98a1ca1341118d83b2dd23872410_mv2.png",
  width: 1080,
  height: 1080,
};

export const CONTACT_EMAIL = "merhaba@abdullahnurata.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/abdullahnurata/";
export const INSTAGRAM_URL = "https://www.instagram.com/abdullahnurata/";

export function absoluteUrl(path: string) {
  if (/^https?:/.test(path)) return path;
  return SITE_URL + (path.startsWith("/") ? path : "/" + path);
}

/** Encode a path (Turkish characters etc.) for use in canonical/sitemap URLs. */
export function encodePath(path: string) {
  return path
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
}
