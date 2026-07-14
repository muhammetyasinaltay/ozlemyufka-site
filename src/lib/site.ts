export const WA_PHONE = "905448017547";
export const WA_LINK = `https://wa.me/${WA_PHONE}`;
export const EMAIL = "atakumozlemyufka@gmail.com";
export const PHONE_DISPLAY = "0544 801 75 47";
export const PHONE_TEL = "+905448017547";
export const ADDRESS = "Cumhuriyet Mahallesi, Doğuş Caddesi No:2, 55200 Atakum / Samsun";
export const MAPS_EMBED =
  "https://maps.google.com/maps?q=%C3%96zlem%20Yufka%20Atakum%20Samsun&z=16&hl=tr&output=embed";

export const waOrderLink = (product: string) =>
  `${WA_LINK}?text=${encodeURIComponent(`Merhaba, ${product} siparişi vermek istiyorum.`)}`;

export interface Product {
  name: string;
  tag: string;
  image: string;
}

export const PRODUCTS: Product[] = [
  { name: "Günlük Yufka", tag: "Taze El Açması", image: "/assets/yufka.webp" },
  { name: "Kuru Yufka", tag: "Ramazan & Köy", image: "/assets/kuru.webp" },
  { name: "Tiritlik Yufka", tag: "Geleneksel", image: "/assets/tirit.webp" },
  { name: "Böreklik Yufka", tag: "İncecik", image: "/assets/boreklik.webp" },
  { name: "Su Böreği Yufkası", tag: "Özel Haşlamalık", image: "/assets/su.webp" },
  { name: "Ev Mantısı", tag: "El Üretimi", image: "/assets/mant.webp" },
  { name: "Erişte", tag: "Makarnalık & Çorbalık", image: "/assets/orba.webp" },
  { name: "Çiğ Kadayıf", tag: "Taze Tel", image: "/assets/kaday-f.webp" },
  { name: "Pişmiş Kadayıf", tag: "Çıtır", image: "/assets/pismis.webp" },
  { name: "Ziron – Siron", tag: "Yöresel", image: "/assets/siron.webp" },
  { name: "Üçgen Yufka", tag: "Pratik Katlama", image: "/assets/katlama.webp" },
];

export interface Recipe {
  title: string;
  youtubeId: string;
  score: string;
  time: string;
}

export const RECIPES: Recipe[] = [
  { title: "Yufkadan Kolay Börek", youtubeId: "K3vQ4HOpXJQ", score: "⭐ 4.9 (128)", time: "⏱ 15 dk" },
  { title: "Tavuklu Dürüm", youtubeId: "GtcpbAYbiYI", score: "⭐ 4.8 (95)", time: "⏱ 10 dk" },
  { title: "Patlıcanlı Yaz Böreği", youtubeId: "EwM-sAAaPUY", score: "⭐ 4.7 (87)", time: "⏱ 20 dk" },
  { title: "Yufka Pizzası", youtubeId: "OvOt5raNHEg", score: "⭐ 4.9 (142)", time: "⏱ 25 dk" },
  { title: "Yufkadan Lahmacun", youtubeId: "O0cVQp9y9Qg", score: "⭐ 4.7 (76)", time: "⏱ 5 dk" },
  { title: "Yalancı Boyoz", youtubeId: "jHPOHJj4m9M", score: "⭐ 4.7 (58)", time: "⏱ 15 dk" },
  { title: "Tavuklu Sultan Kebabı", youtubeId: "0wFdQZKlc64", score: "⭐ 4.8 (42)", time: "⏱ 25 dk" },
  { title: "Tavada Kaşarlı Kırpık Börek", youtubeId: "pwdfOQH7ItQ", score: "⭐ 4.7", time: "⏱ 10 dk" },
  { title: "Şiş Mantısı", youtubeId: "Pw5U6EG1ENo", score: "⭐ 4.6", time: "⏱ 15 dk" },
  { title: "Patatesli Gül Böreği", youtubeId: "bYEk4lhV65w", score: "⭐ 4.6", time: "⏱ 30 dk" },
  { title: "Lahmacun Böreği", youtubeId: "KcQxT4Bd6mw", score: "⭐ 4.8", time: "⏱ 30 dk" },
];

export const STATS = [
  { value: "30+", label: "Yıllık Tecrübe" },
  { value: "50+", label: "Aktif İş Ortağı" },
  { value: "1000+", label: "Günlük Üretim Kapasitesi" },
  { value: "%100", label: "Doğal İçerik" },
];

export const NAV_LINKS = [
  { href: "#hikaye", label: "Hikayemiz" },
  { href: "#urunler", label: "Ürünler" },
  { href: "#kurumsal", label: "Kurumsal" },
  { href: "#tarifler", label: "Tarifler" },
  { href: "#iletisim", label: "Bize Ulaşın" },
];
