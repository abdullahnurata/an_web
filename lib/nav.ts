/** Whether a navigation item is the current section (posts and tag pages belong to Blog). */
export const isCurrent = (pathname: string | null, href: string) =>
  href === "/"
    ? pathname === "/"
    : href === "/blog"
      ? !!pathname && (pathname.startsWith("/blog") || pathname.startsWith("/post/"))
      : !!pathname?.startsWith(href);
