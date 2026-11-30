"use client";

import { useEffect, useState } from "react";
import { formatPostDate, formatRelative } from "@/lib/dates";

/**
 * Post date as shown by the Wix blog: "2 gün önce" for recent posts, "15 Kas" for this
 * year and "28 Ara 2025" for older posts. Rendered with the full date on the server and
 * refined in the browser, where the current date is known.
 */
export default function PostDate({ iso, className }: { iso: string; className?: string }) {
  const [label, setLabel] = useState(() => formatPostDate(iso));
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- relative time depends on the visitor's clock
    setLabel(formatRelative(iso, new Date()));
  }, [iso]);
  return (
    <time dateTime={iso} className={className} title={label} data-hook="time-ago">
      {label}
    </time>
  );
}
