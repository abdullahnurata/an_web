"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const ICONS = {
  facebook: (
    <path d="M8.5 19v-7.115H6v-2.83h2.5V7.08C8.5 4.66 9.973 3.4 12.123 3.4c1.03 0 1.915.077 2.172.111v2.523h-1.49c-1.17 0-1.396.556-1.396 1.37v1.65h2.795l-.364 2.831h-2.43V19" />
  ),
  x: (
    <path d="M13.303 10.7714L19.1223 4H17.7433L12.6904 9.87954L8.65471 4H4L10.1028 12.8909L4 19.9918H5.37906L10.715 13.7828L14.977 19.9918H19.6317L13.3027 10.7714H13.303ZM11.4142 12.9692L10.7958 12.0804L5.87595 5.03828H7.9941L11.9638 10.7213L12.5822 11.6101L17.7404 18.9958H15.6222L11.4142 12.9692Z" transform="translate(-2.2 -2.2)" />
  ),
  linkedin: (
    <path d="M17.03 17.03h-2.666v-4.174c0-.996-.018-2.276-1.387-2.276-1.388 0-1.6 1.084-1.6 2.204v4.246H8.712V8.45h2.557v1.172h.036c.356-.675 1.226-1.386 2.524-1.386 2.7 0 3.2 1.777 3.2 4.088v4.706zM5.703 7.276a1.546 1.546 0 1 1 0-3.093 1.546 1.546 0 0 1 0 3.093zM7.04 17.03H4.367V8.45H7.04v8.58z" />
  ),
  link: (
    <path d="M10.946 8.55a3.2 3.2 0 0 1 0 4.526l-2.48 2.48a3.2 3.2 0 1 1-4.526-4.526l1.24-1.24.707.707-1.24 1.24a2.2 2.2 0 0 0 3.112 3.112l2.48-2.48a2.2 2.2 0 0 0 0-3.112l.707-.707zm5.114-4.61a3.2 3.2 0 0 1 0 4.526l-1.24 1.24-.707-.707 1.24-1.24a2.2 2.2 0 1 0-3.112-3.112l-2.48 2.48a2.2 2.2 0 0 0 0 3.112l-.707.707a3.2 3.2 0 0 1 0-4.526l2.48-2.48a3.2 3.2 0 0 1 4.526 0z" />
  ),
};

function shareUrls(url: string, title: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    x: `https://x.com/intent/post?url=${u}&text=${t}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  };
}

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 19 19" width="19" height="19" aria-hidden="true" fill="currentColor">
      {ICONS[name]}
    </svg>
  );
}

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return { copied, copy };
}

/** Share row under a post (Facebook, X, LinkedIn, copy link). */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const links = shareUrls(url, title);
  const { copied, copy } = useCopy();
  const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer,width=640,height=560");
  return (
    <div className="share-row" data-hook="post-main-actions-desktop">
      <button type="button" aria-label="Facebook'ta Paylaş" onClick={() => open(links.facebook)}>
        <Icon name="facebook" />
      </button>
      <button type="button" aria-label="X'te (Twitter) Paylaş" onClick={() => open(links.x)}>
        <Icon name="x" />
      </button>
      <button type="button" aria-label="LinkedIn'de Paylaş" onClick={() => open(links.linkedin)}>
        <Icon name="linkedin" />
      </button>
      <button type="button" aria-label="Bağlantıyı Paylaş" onClick={() => copy(url)}>
        <Icon name="link" />
      </button>
      {copied && (
        <span className="share-copied" role="status">
          Bağlantı kopyalandı
        </span>
      )}
    </div>
  );
}

/** "⋮" (Diğer Eylemler) menu with "Yazıyı Paylaş", opening a share dialog. */
export function MoreActions({ url, title }: { url: string; title: string }) {
  const [menu, setMenu] = useState(false);
  const [dialog, setDialog] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { copied, copy } = useCopy();
  const links = shareUrls(url, title);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menu]);

  return (
    <div className="more-actions" ref={ref}>
      <button
        type="button"
        className="more-btn"
        aria-haspopup="menu"
        aria-expanded={menu}
        aria-label="Diğer Eylemler"
        data-hook="more-button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setMenu((m) => !m);
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="19" viewBox="0 0 19 19" aria-hidden="true">
          <path d="M9.5 13a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm0-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm0-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill="currentColor" />
        </svg>
      </button>
      {menu && (
        <div role="menu" className="more-menu">
          <button
            type="button"
            role="menuitem"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setMenu(false);
              setDialog(true);
            }}
          >
            <svg width="19" viewBox="0 0 19 19" aria-hidden="true">
              <path
                fill="currentColor"
                d="M16.9410444,8.39109677 C17.0195644,8.46818967 17.0195644,8.59371274 16.9410444,8.67080564 L11.9026789,13.6176004 C11.7063789,13.8103326 11.3872657,13.8103326 11.1909657,13.6176004 C11.096339,13.5246935 11.0429857,13.3991705 11.0429857,13.2677172 L11.0429857,11.0013834 C7.27402658,11.0013834 4.38690723,12.7339971 2.38263435,16.1972475 C2.27794104,16.3781194 1.99204777,16.3049799 2.0001011,16.0964337 C2.24975438,10.0357454 5.2637137,6.69011101 11.0429857,6.05953059 L11.0429857,3.79418524 C11.0429857,3.52040659 11.268479,3.29999995 11.5463189,3.29999995 C11.6802056,3.29999995 11.8080522,3.35139522 11.9026789,3.44430206 L16.9410444,8.39109677 Z M3.43409745,13.1243046 C5.43837033,11.0576217 7.98624309,10.0139024 11.0434891,10.0139024 L12.0501555,10.0139024 L12.0501555,12.0746551 L15.6600614,8.53035818 L12.0501555,4.98704968 L12.0501555,6.94501178 L11.1542224,7.0418721 C6.94635665,7.50146442 4.39949056,9.49994971 3.43409745,13.1243046 Z"
              />
            </svg>
            Yazıyı Paylaş
          </button>
        </div>
      )}
      {dialog &&
        createPortal(
          <div className="share-dialog-backdrop" onClick={() => setDialog(false)}>
            <div className="share-dialog" role="dialog" aria-modal="true" aria-label="Yazıyı Paylaş" onClick={(e) => e.stopPropagation()}>
              <button type="button" className="share-dialog-close" aria-label="Kapat" onClick={() => setDialog(false)}>
                ×
              </button>
              <h2>Yazıyı Paylaş</h2>
              <div className="share-dialog-icons">
                <a href={links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook'ta Paylaş">
                  <Icon name="facebook" />
                </a>
                <a href={links.x} target="_blank" rel="noopener noreferrer" aria-label="X'te (Twitter) Paylaş">
                  <Icon name="x" />
                </a>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn'de Paylaş">
                  <Icon name="linkedin" />
                </a>
                <button type="button" aria-label="Bağlantıyı Kopyala" onClick={() => copy(url)}>
                  <Icon name="link" />
                </button>
              </div>
              {copied && (
                <p className="share-copied" role="status">
                  Bağlantı kopyalandı
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
