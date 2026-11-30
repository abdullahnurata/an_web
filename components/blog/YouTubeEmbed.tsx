"use client";

import { useState } from "react";

/** YouTube block rendered like the Wix blog: thumbnail + play button, player loads on click. */
export default function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  if (play) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="pb-yt" aria-label={`${title} — oynat`} onClick={() => setPlay(true)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, as on the original */}
      <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" loading="lazy" />
      <span className="pb-yt-play" aria-hidden />
    </button>
  );
}
