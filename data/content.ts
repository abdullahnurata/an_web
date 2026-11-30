/*
 * Text and media of the designed pages (Ana Sayfa, Hizmetler, Hakkımda, İletişim).
 * All wording is the site's original text; only the presentation changed.
 *
 * Rich text is a list of segments: plain strings, bold runs and links.
 */

export type Seg = string | { b: string } | { a: string; href: string; blank?: boolean };
export type Rich = Seg[];

export const segText = (r: Rich) => r.map((s) => (typeof s === "string" ? s : "b" in s ? s.b : s.a)).join("");

export { LINKS, NAV, MEDIA } from "./brand";
import { LINKS } from "./brand";

export const PROFILE = {
  name: "Abdullah Nurata",
  title: "Pazarlama ve Marka Stratejisti • Fractional CMO",
};

/** "Abdullah Nurata Türkiye’nin ilk ve tek büyüme ajansı Argus Growth Agency ve …" (home) */
export const PARTNERS: Rich = [
  "Abdullah Nurata Türkiye’nin ilk ve tek büyüme ajansı ",
  { b: "Argus Growth Agency" },
  " ve iştiraki olan ",
  { b: "Brandlab" },
  " Platformu danışmanlarındandır.",
];

export const HOME_BUTTONS = [
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/blog", label: "Yazılar" },
  { href: "/resume", label: "Hakkımda" },
  { href: "/contact", label: "İletişim" },
];

/* ------------------------------------------------------------------ */
/*  Hakkımda                                                           */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  heading: "Abdullah Nurata",
  paragraphs: [
    ["İstanbul Bilgi Üniversitesi Ekonomi bölümünden mezun olduktan sonra Marmara Üniversitesi’nde Pazarlama alanında Yüksek Lisans derecesini aldı."],
    ["23 yıldır pazarlama, marka, büyüme, iletişim, kurumsallaşma, satış, rekabet, reklam, strateji konularında çalışıyor, okuyor, yazıyor, eğitim ve danışmanlıklar veriyor."],
    ["Ayrıca Türkiye’nin ilk ve tek büyüme ajansı ", { b: "Argus Growth Agency" }, " ve iştiraki olan ", { b: "Brandlab" }, " Platformu danışmanlarındandır."],
    ["İstanbul’da yaşıyor. 44 yaşında. Evli ve bir oğlu var."],
  ] as Rich[],
  linkedin: { before: "Daha detaylı bilgi için ", link: "LinkedIn", after: " sayfamı ziyaret edebilirsiniz." },
};

/* ------------------------------------------------------------------ */
/*  İletişim                                                           */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  heading: "İletişim",
  intro: "Aşağıdaki e-posta adresine yazarsanız size dönüş sağlayacağım.",
  phone: { before: "Yazmak zor gelirse ", link: "buradan", after: " da ulaşabilirsiniz :)" },
  /* Images of the 3D carousel, in the original order (titles as set in the Wix gallery). */
  slides: [
    { src: "/media/40ebd2_0541ecebc9ed4c28847235c8fbe60667_mv2.webp", w: 415, h: 590, title: "Abdullah Nurata 01 (1)" },
    { src: "/media/40ebd2_2d3dacdd6e2d496f99c31485956cf67e_mv2.webp", w: 415, h: 590, title: "Abdullah Nurata 05" },
    { src: "/media/40ebd2_3f1159e2ff1d47b48e84e186805d169e_mv2.webp", w: 415, h: 590, title: "Abdullah Nurata 02" },
    { src: "/media/40ebd2_663b01637f244cc8a0b7093dc2261b8e_mv2.webp", w: 415, h: 590, title: "Abdullah Nurata 03" },
    { src: "/media/40ebd2_1456b29e33f44db8b2d83ad77be883a7_mv2.webp", w: 415, h: 590, title: "Abdullah Nurata 04" },
    { src: "/media/40ebd2_57cde544b89a4c5d97da87add9326a65_mv2.webp", w: 415, h: 590, title: "Abdullah Nurata 06" },
  ],
};

/* ------------------------------------------------------------------ */
/*  Hizmetler                                                          */
/* ------------------------------------------------------------------ */

/** Opening text of the Hizmetler page: stanzas of lines, line breaks as in the original. */
export const SERVICES_INTRO: string[][] = [
  ["Her şirketin pazarlama ihtiyacı birbirine benzemez."],
  [
    "Kimi şirketin güçlü bir pazarlama altyapısı vardır ama",
    "dışarıdan stratejik bir bakışa ihtiyaç duyar.",
    "Kimi, pazarlama işlerini birilerine devretmiş ama",
    "işin yönünü kaybetmiştir.",
    "Kimi ise henüz nereden başlayacağını bile bilmiyordur.",
  ],
  ["Ben, bu farklı ihtiyaçlara tek bir reçete sunmak yerine;", "pazarlama ve marka danışmanlığını modüler olarak kurguluyorum."],
  [
    "İster temelleri birlikte atalım, ister var olan yapıyı",
    "birlikte gözden geçirip ileri taşıyalım.",
    "Bazen bir strateji ortağı olurum, bazen de",
    "markanın görünmeyen taraflarını netleştiren bir yol arkadaşı.",
  ],
  [
    "Tek bir modele değil, işe yarayan çözüme odaklanırım.",
    "Yaptığım işin odağında her zaman şu var:",
    "Pazarlamanın, şirketin genel hedefleriyle uyumlu ve",
    "sürdürülebilir bir sistem haline gelmesini sağlamak.",
  ],
];

const ICON = {
  checkup: { src: "/media/40ebd2_006b218ec7c14f49a11045abf822ffaa_mv2.png", w: 1080, h: 1080 },
  consulting: { src: "/media/40ebd2_2d3c711aaac343ebb18dc11f2bd9f556_mv2.png", w: 1080, h: 1080 },
  leadership: { src: "/media/40ebd2_3601559353ec436e9b1723c8179bb7a6_mv2.png", w: 1080, h: 1080 },
  training: { src: "/media/40ebd2_a3f9308ff93f4968b14f6ac10e04d765_mv2.png", w: 1080, h: 1080 },
  hand: { src: "/media/40ebd2_0c996eeffa9a4b6f9f4f38b945a2215a_mv2.png", w: 1080, h: 1080 },
};

export type Service = {
  id: string;
  /** label of the overview tile: optional small line above, title lines, optional line below */
  tile: { above?: string; lines: string[]; below?: string };
  heading: string;
  icon: { src: string; w: number; h: number };
  lead: string;
  points: string[][];
  /** the closing sentence highlighted in the original */
  result?: string;
  callout?: { label: string; icon: { src: string; w: number; h: number }; text: string };
  cta?: { label: string; href: string };
};

export const SERVICES: Service[] = [
  {
    id: "pazarlama-check-up",
    tile: { lines: ["Pazarlama", "Check-Up"] },
    heading: "Pazarlama Check-Up",
    icon: ICON.checkup,
    lead: "Pazarlama Check-Up hizmeti, kurumunuzun pazarlama yetkinliğini ve departmanlar arası koordinasyonunu değerlendirmek için bir ölçüt niteliğindedir.",
    points: [
      ["Günümüz iş dünyasında, pazarlama etkinliği, işletmelerin rekabet avantajını sürdürebilmesi için kritik bir öneme sahiptir."],
      ["Bu kapsamlı hizmet, işletmenizin pazarlama faaliyetlerinin ne kadar verimli olduğunu ortaya koyarak, gelişim alanlarını ve fırsatları net bir şekilde belirlemenizi sağlar."],
      ["Hizmet süreci, firmanızın farklı departmanlarındaki kilit çalışan ve yöneticilerle birebir görüşmeler gerçekleştirilerek başlar."],
      ["Bu görüşmelerde, mevcut uygulamalar, süreçler ve departmanlar arası iletişim gibi konular detaylı olarak incelenir."],
      ["Elde edilen veriler; sektörel standartlar, rakip uygulamaları ve en iyi uygulamalarla kıyaslanarak analiz edilir."],
    ],
    result:
      "Pazarlama Check-Up hizmetinin sonunda, firmanızın pazarlama performansını güçlendirmek için özel olarak hazırlanmış bir rapor ve aksiyon önerileri sunulur.",
    cta: {
      label: "Şirketimin pazarlama performansını görmek istiyorum.",
      href: "mailto:merhaba@abdullahnurata.com?subject=E%C4%9Fitimleriniz%20Hakk%C4%B1nda",
    },
  },
  {
    id: "pazarlama-danismanligi",
    tile: { lines: ["Pazarlama", "Danışmanlığı"] },
    heading: "Pazarlama Danışmanlığı",
    icon: ICON.consulting,
    lead: "Pazarlama Danışmanlığı hizmeti, kurumunuzun büyüme hedeflerine uygun stratejiler geliştirmek için uzman desteği sunar.",
    points: [
      ["Deneme yanılma sürecine takılmadan ilerlemek, sınırlı kaynakların verimli kullanılmasını sağlar; bu hizmet tam da bu noktada devreye girer."],
      ["Danışmanlık süreci, firmanızın mevcut yapısının, pazardaki durumunun ve müşteri deneyiminin detaylı analiziyle başlar."],
      ["Analizler sonrasında; şirketin hedefleri, kaynakları ve yetkinlikleri dikkate alınarak gerçekçi ve uygulanabilir bir zaman planı hazırlanır."],
      ["İş hedeflerinize uygun bir pazarlama altyapısı oluşturmak için stratejik bir yol haritası birlikte inşa edilir. Belirlenen uygun zaman dilimlerinde bir araya gelinir."],
      ["Yolunuzu berraklaştırmak, neyi neden yaptığınızı netleştirmek ve tüm paydaşları aynı yöne odaklamak bu hizmetin temel çıktıları arasındadır."],
      ["Danışmanlık süreci boyunca, ihtiyacınıza uygun doğru iş ortaklarına yönlendirilerek hem zaman hem de maliyet avantajı elde etmeniz hedeflenir."],
    ],
    result: "Sonuç olarak, firmanızın rekabet gücünü artıracak, stratejik ve operasyonel açıdan güçlü bir pazarlama yapısı inşa edilir.",
    cta: {
      label: "Danışmanlık almak istiyorum.",
      href: "mailto:merhaba@abdullahnurata.com?subject=Dan%C4%B1%C5%9Fmanl%C4%B1k%20Hizmeti",
    },
  },
  {
    id: "pazarlama-biriminiz-yoksa",
    tile: { above: "Yarı Zamanlı", lines: ["Pazarlama", "Liderliği"], below: "[Fractional CMO]" },
    heading: "Pazarlama Biriminiz Yoksa",
    icon: ICON.leadership,
    lead: "Bu hizmet, markanız için stratejik bir yol arkadaşlığı sunarak pazarlama süreçlerinizi kurgulayıp, uygulamaya geçirmenize yardımcı olur.",
    callout: {
      label: "Yarı Zamanlı Pazarlama",
      icon: ICON.hand,
      text: "Dünyada hızla yayılan yarı zamanlı pazarlama hizmetleri (Fractional CMO), işletmelerin pazarlama uzmanlığına efektif şekilde erişimini sağlayan bir yaklaşımdır. Bir şirketin tam zamanlı bir pazarlama yöneticisi istihdamı yerine deneyimli pazarlama profesyonellerinden günlük hizmet alarak tecrübelerinden faydalanmayı ifade eder.",
    },
    points: [
      ["Böylelikle hem maliyet avantajı sağlar, hem de firmanızın pazarlama çalışmalarını sürekli gelişim odaklı bir yaklaşımla sürdürebilirsiniz."],
      ["Yarı Zamanlı Pazarlama hizmeti, bir pazarlama yapılanması olmayan şirketler için tasarlanmıştır. Şirket içinde pazarlama kaslarının güçlenmesini sağlar."],
      ["Şirketinizin pazarlama yetkinliklerine uyumlu bir yol arkadaşlığı ve uygulama desteği sunulur. Çalışmaların tamamı birlikte, ekibin bir parçası olarak yapılır."],
      ["Haftanın (en az) 1 tam gün mesaisi şirketinizde geçirilir.", "Haftanın diğer uygun günlerinde operasyon desteği sürer."],
      ["Olası tüm pazarlama ihtiyaçları için şirket adına görüşmeler yapılır.", "Rota çıkarılır ve kaptanlık yapılır."],
    ],
    cta: {
      label: "Yarı Zamanlı Pazarlama hakkında daha fazla bilgi almak istiyorum.",
      href: "mailto:merhaba@abdullahnurata.com?subject=Yar%C4%B1%20Zamanl%C4%B1%20Pazarlama%20S%C3%BCreci%20Hk.",
    },
  },
  {
    id: "egitim-programlari",
    tile: { lines: ["Pazarlama", "Eğitimleri"] },
    heading: "Eğitim Programları",
    icon: ICON.training,
    lead: "Eğitimlerimiz, ekiplerinizin bireysel gelişimine katkıda bulunurken kurum aidiyetinin artmasına da yardımcı olur.",
    points: [
      ["Danışmanlık ve Liderlik Hizmetlerinin yanı sıra, şirketinize özel eğitimler organize edebilir ya da devam eden kurum eğitimlerinize katkıda bulunabiliriz."],
      ["Her biri en az 2+ saat süren hazır eğitimlerle çalışanlarınızın gelişimine katkı sağlayabiliriz."],
      ["Bazen de terzi işi çalışır ve özel ihtiyaçlara yönelik bir planlamayı birlikte hazırlayıp, yine birlikte değer üretiriz."],
    ],
  },
];

export const TRAININGS = {
  heading: "Hazır Eğitimler",
  items: [
    {
      title: "Zaten Pazarlamacısın!",
      text: "Şirket içindeki farklı departmanların pazarlama ve müşteri ile olan ilişkisini anlatan ve farkındalık oluşturan bir içerik sunar.",
    },
    {
      title: "Marka Nedir?",
      text: "Markanın ve markalaşmanın önemini anlatan, Türkiye’den ve dünyadan örnekler ile zenginleştirilmiş, temel düzeyde marka farkındalığı oluşturan bir içerik sunar.",
    },
    {
      title: "Pazarlama Fonksiyonları",
      text: "Marka Yönetiminden Ticari Pazarlamaya, Reklamdan Halkla İlişkilere kadar Pazarlama altında toplanan onlarca fonksiyonu örneklerle anlatan öğretici bir içerik sunar.",
    },
    {
      title: "Satış ve Pazarlama",
      text: "İşletmeler için vazgeçilmez olan bu iki fonksiyonun önemini, ayrışması gereken noktaları ve sıklıkla karıştırılan özelliklerini anlatan keyifli bir içerik sunar.",
    },
    {
      title: "Satışlarımı Nasıl Artırırım?",
      text: "Özellikle perakende mağazacılık ve satış konularında nihai tüketici ile birebir muhatap olan noktaların faydalanacağı, örnek olaylarla zenginleştirilmiş bir içerik sunar.",
    },
    {
      title: "Müşteri Tanıma Sanatı",
      text: "Müşterilerin nasıl farklılaştığını, seçim kriterlerinin nasıl değiştiğini, ihtiyacın nasıl deşifre edileceğini, kime nasıl yaklaşılması gerektiğini anlatan eğlenceli bir içerik sunar.",
    },
  ],
  cta: {
    label: "Eğitimler hakkında daha fazla bilgi almak istiyorum.",
    href: "mailto:merhaba@abdullahnurata.com?subject=E%C4%9Fitimleriniz%20Hakk%C4%B1nda",
  },
};

/** Visible text of each designed page, for the site search. */
export function pageText(key: string): string {
  switch (key) {
    case "home":
      return [PROFILE.name, PROFILE.title, ...HOME_BUTTONS.map((b) => b.label), segText(PARTNERS)].join("\n");
    case "resume":
      return [ABOUT.heading, ...ABOUT.paragraphs.map(segText), Object.values(ABOUT.linkedin).join("")].join("\n");
    case "contact":
      return [CONTACT.heading, CONTACT.intro, LINKS.email, Object.values(CONTACT.phone).join("")].join("\n");
    case "hizmetler":
      return [
        ...SERVICES_INTRO.map((s) => s.join(" ")),
        "Hizmetler",
        ...SERVICES.flatMap((s) => [
          s.heading,
          s.lead,
          s.callout ? `${s.callout.label} ${s.callout.text}` : "",
          ...s.points.map((p) => p.join(" ")),
          s.result ?? "",
          s.cta?.label ?? "",
        ]),
        TRAININGS.heading,
        ...TRAININGS.items.flatMap((t) => [t.title, t.text]),
        TRAININGS.cta.label,
      ]
        .filter(Boolean)
        .join("\n");
    default:
      return "";
  }
}
