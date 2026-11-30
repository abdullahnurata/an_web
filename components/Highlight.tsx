/**
 * Heading text whose last word sits on a solid strip (white text on black; inverted inside
 * black sections). Single-word headings are left plain.
 */
export default function Highlight({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  // single-word headings stay plain
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i + 1)}
      <span className="hl">{text.slice(i + 1)}</span>
    </>
  );
}
