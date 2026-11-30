const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

const TZ = "Europe/Istanbul";

function parts(d: Date) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" });
  const p = Object.fromEntries(f.formatToParts(d).map((x) => [x.type, x.value]));
  return { y: Number(p.year), m: Number(p.month), d: Number(p.day) };
}

/** Absolute date in the format the Wix blog uses ("15 Kas" this year, "28 Ara 2025" otherwise). */
export function formatPostDate(iso: string, now?: Date): string {
  const d = parts(new Date(iso));
  const label = `${d.d} ${MONTHS[d.m - 1]}`;
  if (now && parts(now).y === d.y) return label;
  return `${label} ${d.y}`;
}

/** Relative label for recent posts ("2 gün önce"), falling back to the absolute date. */
export function formatRelative(iso: string, now: Date): string {
  const diff = now.getTime() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return "Az önce";
  if (min < 60) return `${min} dakika önce`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} saat önce`;
  const days = Math.floor(h / 24);
  if (days < 7) return `${days} gün önce`;
  return formatPostDate(iso, now);
}
