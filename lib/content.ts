export const SITE_URL = "https://versalo-translate.netlify.app";

export type DemoLanguage = {
  code: string;
  lang: string;
  name: string;
  title: string;
  price: string;
  description: string;
  cta: string;
};

// The same product page, as the store owner would see it after one click.
export const demoLanguages: DemoLanguage[] = [
  {
    code: "EN",
    lang: "en",
    name: "English",
    title: "Stoneware Bud Vase",
    price: "$48.00",
    description: "Hand-glazed in small batches. Each piece is one of a kind.",
    cta: "Add to cart",
  },
  {
    code: "DE",
    lang: "de",
    name: "Deutsch",
    title: "Knospenvase aus Steinzeug",
    price: "48,00 $",
    description: "In kleinen Serien von Hand glasiert. Jedes Stück ist ein Unikat.",
    cta: "In den Warenkorb",
  },
  {
    code: "FR",
    lang: "fr",
    name: "Français",
    title: "Soliflore en grès",
    price: "48,00 $US",
    description: "Émaillé à la main en petites séries. Chaque pièce est unique.",
    cta: "Ajouter au panier",
  },
  {
    code: "ES",
    lang: "es",
    name: "Español",
    title: "Florero de gres",
    price: "48,00 US$",
    description: "Esmaltado a mano en pequeños lotes. Cada pieza es única.",
    cta: "Añadir al carrito",
  },
  {
    code: "PT",
    lang: "pt-BR",
    name: "Português",
    title: "Vaso solitário de grés",
    price: "US$ 48,00",
    description: "Esmaltado à mão em pequenos lotes. Cada peça é única.",
    cta: "Adicionar ao carrinho",
  },
  {
    code: "JA",
    lang: "ja",
    name: "日本語",
    title: "ストーンウェアの一輪挿し",
    price: "$48.00",
    description: "少量ずつ手作業で釉薬をかけています。すべてが一点ものです。",
    cta: "カートに追加",
  },
  {
    code: "KO",
    lang: "ko",
    name: "한국어",
    title: "스톤웨어 미니 화병",
    price: "US$48.00",
    description: "소량으로 하나하나 손으로 유약을 입혔어요. 모든 제품이 하나뿐인 작품입니다.",
    cta: "장바구니에 담기",
  },
  {
    code: "IT",
    lang: "it",
    name: "Italiano",
    title: "Vasetto monofiore in gres",
    price: "48,00 USD",
    description: "Smaltato a mano in piccoli lotti. Ogni pezzo è unico.",
    cta: "Aggiungi al carrello",
  },
];

export const marqueeLanguages: { lang: string; name: string }[] = [
  { lang: "es", name: "Español" },
  { lang: "fr", name: "Français" },
  { lang: "de", name: "Deutsch" },
  { lang: "it", name: "Italiano" },
  { lang: "pt", name: "Português" },
  { lang: "nl", name: "Nederlands" },
  { lang: "sv", name: "Svenska" },
  { lang: "da", name: "Dansk" },
  { lang: "nb", name: "Norsk" },
  { lang: "fi", name: "Suomi" },
  { lang: "pl", name: "Polski" },
  { lang: "cs", name: "Čeština" },
  { lang: "hu", name: "Magyar" },
  { lang: "ro", name: "Română" },
  { lang: "el", name: "Ελληνικά" },
  { lang: "tr", name: "Türkçe" },
  { lang: "uk", name: "Українська" },
  { lang: "ar", name: "العربية" },
  { lang: "he", name: "עברית" },
  { lang: "hi", name: "हिन्दी" },
  { lang: "ja", name: "日本語" },
  { lang: "ko", name: "한국어" },
  { lang: "zh-Hans", name: "简体中文" },
  { lang: "zh-Hant", name: "繁體中文" },
  { lang: "th", name: "ไทย" },
  { lang: "vi", name: "Tiếng Việt" },
  { lang: "id", name: "Bahasa Indonesia" },
  { lang: "ms", name: "Bahasa Melayu" },
  { lang: "fil", name: "Filipino" },
  { lang: "bg", name: "Български" },
];

export const translatedSurfaces = ["Products", "Collections", "Pages", "Menus", "Checkout", "Order emails"];

export const week: { day: string; title: string; text: string }[] = [
  { day: "Monday", title: "Install", text: "Add Versalo to your Shopify admin and choose your languages." },
  { day: "Tuesday", title: "Translate", text: "One click translates your catalog, pages and checkout." },
  { day: "Wednesday", title: "Review", text: "Edit any line inline and lock your brand terms." },
  { day: "Thursday", title: "Publish", text: "Switch on language URLs and the storefront language picker." },
  { day: "Friday", title: "Sell", text: "Shoppers abroad browse and pay in their own language." },
];

export const starterFeatures = [
  "All 30 languages",
  "Products, pages and checkout",
  "Translated URLs and SEO tags",
  "Glossary and inline editor",
  "New products translated automatically",
];
