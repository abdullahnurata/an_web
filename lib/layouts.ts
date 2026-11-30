import "server-only";
import home from "@/data/layouts/home.json";
import type { PageLayout } from "@/types/layout";

/**
 * Positioned layouts captured from the original Wix site. Only the homepage hero is still
 * rendered this way (desktop 980px stage + 320px mobile stage, original rich-text markup).
 */
const LAYOUTS = {
  home: home as unknown as PageLayout,
};

export function getLayout(key: keyof typeof LAYOUTS): PageLayout {
  return LAYOUTS[key];
}
