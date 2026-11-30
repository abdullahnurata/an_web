/* Links, navigation and brand images shared by server and client components. */

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/abdullahnurata/",
  instagram: "https://www.instagram.com/abdullahnurata/",
  email: "merhaba@abdullahnurata.com",
  emailHref: "mailto:merhaba@abdullahnurata.com?subject=Merhaba",
  tel: "tel:+905363525392",
  argus: "https://www.argusga.com/",
  brandlab: "https://www.argusga.com/brandlab/",
};

export const NAV = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Hakkımda" },
  { href: "/contact", label: "İletişim" },
] as const;

export const MEDIA = {
  /** "al | ABDULLAH NURATA" lockup of the homepage hero, cropped (white / black) */
  lockup: { src: "/media/logo-lockup-white.png", w: 1703, h: 648 },
  lockupDark: { src: "/media/logo-lockup-black.png", w: 1703, h: 648 },
  /** white "al" monogram */
  mark: { src: "/media/40ebd2_a25f43e26ce4498f81ca259f6e61eceb_mv2.png", w: 1080, h: 1080 },
  /** black "al" monogram */
  markDark: { src: "/media/40ebd2_fc609f387667498592306ecf12cf94a7_mv2.png", w: 1080, h: 1080 },
  heroHome: { src: "/media/40ebd2_2b11a89e584644cc91b3de516bab51fd_mv2.webp", w: 1920, h: 1080 },
  heroServices: { src: "/media/40ebd2_9818403081a241f09ad7c29680d95c52_mv2.webp", w: 1672, h: 941 },
  portraitStage: { src: "/media/40ebd2_6009fcf91010460497c407f65ac01f3b_mv2.png", w: 1080, h: 1080 },
  signature: { src: "/media/40ebd2_1bb53b21c62541a9aa04035b086f9120_mv2.png", w: 1920, h: 1080 },
  brandlabLight: { src: "/media/40ebd2_44454fc7840e4525ad519a8205c3381c_mv2.png", w: 1913, h: 338 },
  argusLight: { src: "/media/40ebd2_5a64e693ffa546cdaefa45b2bf6c718b_mv2.png", w: 1920, h: 1080 },
  brandlabDark: { src: "/media/40ebd2_832af3858b4b43f1a67679ed60e37cbe_mv2.png", w: 1913, h: 338 },
  argusDark: { src: "/media/40ebd2_f34b1c9c9944470aa9419298f283d4bd_mv2.png", w: 1920, h: 1080 },
};
