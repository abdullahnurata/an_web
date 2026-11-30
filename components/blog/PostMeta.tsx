import Image from "next/image";
import PostDate from "./PostDate";
import { MoreActions } from "./Share";

export const AUTHOR_AVATAR = "/media/author-avatar.png";

/**
 * Post meta row. `post`: avatar, author and date ("Abdullah Nurata · 2 gün önce");
 * `card`: date. Both end with the "⋮" share menu. (Reading time is not shown.)
 */
export default function PostMeta({
  author,
  published,
  url,
  title,
  layout,
}: {
  author: string;
  published: string;
  url: string;
  title: string;
  layout: "card" | "post";
}) {
  return (
    <div className={`post-meta post-meta--${layout}`}>
      {layout === "post" && (
        <span className="post-meta-avatar">
          <Image src={AUTHOR_AVATAR} alt={`Yazarın fotoğrafı: ${author}`} width={96} height={96} sizes="40px" />
        </span>
      )}
      <div className="post-meta-text">
        {layout === "post" && <span className="post-meta-author">{author}</span>}
        <span className="post-meta-line">
          <PostDate iso={published} />
        </span>
      </div>
      <MoreActions url={url} title={title} />
    </div>
  );
}
