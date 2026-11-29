// Özellik sayfaları için ek içerik (örnek, SSS, ilgili rehberler).
// EN burada; diğer 14 dil feature-extra.gen.json içinde (lang -> slug -> FeatureExtra).
// İçerik, sayfadaki mevcut gerçeklere (ui.ts feature.* metinleri) dayanır — yeni iddia eklemeyin.
import generated from './feature-extra.gen.json';

export interface FeatureExtra {
  examplesTitle: string;
  examplesIntro: string;
  examplesHead: [string, string];
  examples: [string, string][];
  examplesNote: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  guidesTitle: string;
  guides: { href: string; label: string }[];
}

export const FEATURE_EXTRA: Record<'seo-filenames' | 'platform-presets', FeatureExtra> = {
  'seo-filenames': {
    examplesTitle: 'One product, five photos, five clean filenames',
    examplesIntro:
      'You type the product name once and pick a direction tag for each shot. photoZseo builds the filename from both, so every photo of the same product follows the same pattern.',
    examplesHead: ['Direction tag', 'Filename'],
    examples: [
      ['Front', 'blue-leather-bag-front.webp'],
      ['Back', 'blue-leather-bag-back.webp'],
      ['Side', 'blue-leather-bag-side.webp'],
      ['Detail', 'blue-leather-bag-detail.webp'],
      ['Top', 'blue-leather-bag-top.webp'],
    ],
    examplesNote:
      'Compare that with IMG_0421.jpg: a descriptive, hyphen-separated, lowercase name tells search engines and your own team what the picture shows before anyone opens it.',
    faqTitle: 'SEO filenames: common questions',
    faqs: [
      {
        q: 'Do I have to rename every photo by hand?',
        a: 'No. You type the product name once, choose a direction tag (front, back, side, detail or top) per photo, and photoZseo generates the filenames in a consistent, lowercase, hyphen-separated format.',
      },
      {
        q: 'What happens with product names that are not in English?',
        a: 'Turkish, Arabic, Japanese, Hindi and other scripts are supported. Characters are normalized, and romanized when that is needed to keep the filename safe for platforms and crawlers.',
      },
      {
        q: 'Does the filename stay with the photo when I export?',
        a: 'Yes. The SEO filename travels with the file into AirDrop, Shopify, email or the Files app, wherever you send it.',
      },
      {
        q: 'Is alt text generated too?',
        a: 'Yes. Descriptive alt text is built from your product name, the direction tag and the scene, so accessibility and search visibility are handled in one step.',
      },
    ],
    guidesTitle: 'Go deeper',
    guides: [
      { href: '/blog/how-to-name-product-photos-for-seo/', label: 'How to name product photos for SEO' },
      { href: '/blog/product-image-alt-text-examples/', label: 'Alt text for product images: 12 examples and a simple formula' },
      { href: '/blog/product-photo-seo-2026/', label: 'Product photo SEO: the 13 fields Google and ChatGPT read' },
    ],
  },
  'platform-presets': {
    examplesTitle: 'Same photo, different marketplace rules',
    examplesIntro:
      'Every marketplace asks for something different. A preset applies size, aspect ratio, format, compression and filename together, so you do not look the numbers up each time.',
    examplesHead: ['Marketplace', 'What it asks for'],
    examples: [
      ['Amazon', '2000×2000 images'],
      ['Etsy', '3:4 aspect ratio'],
      ['TikTok Shop', '1:1 aspect ratio'],
    ],
    examplesNote:
      'These are examples of the 46 presets. Rules change, so each release refreshes size, format and file-weight settings for the platforms in the app.',
    faqTitle: 'Platform presets: common questions',
    faqs: [
      {
        q: 'How many marketplaces are covered?',
        a: 'There are 46 platform presets, including Amazon, Etsy, Shopify, eBay, Walmart, TikTok Shop and Instagram.',
      },
      {
        q: 'Are the specs kept up to date?',
        a: 'Each release of the app refreshes the size, format and file-weight rules for every marketplace, so you are not working from an outdated guide.',
      },
      {
        q: 'Can I export one photo for several marketplaces at once?',
        a: 'Yes. You can export the same photo for multiple platforms in a single pass. The result is zipped and ready to upload.',
      },
      {
        q: 'How do I get the files into my store?',
        a: 'Export to Shopify as CSV, XLSX or DOCX, or send the files through AirDrop, Files, Mail or a zip archive for bulk upload.',
      },
    ],
    guidesTitle: 'Marketplace guides',
    guides: [
      { href: '/blog/amazon-product-photo-specs-2026/', label: 'Amazon product photo specs (2026)' },
      { href: '/blog/shopify-product-image-size-2026/', label: 'Shopify product image size: why 2048 × 2048 px is the safe choice' },
      { href: '/blog/ebay-product-photo-requirements-2026/', label: 'eBay photo requirements: size, rules and what gets a listing blocked' },
      { href: '/blog/resize-product-photos-multiple-marketplaces/', label: 'How to resize product photos for multiple marketplaces at once' },
    ],
  },
};

type Slug = 'seo-filenames' | 'platform-presets';

/** Dile göre ek içerik; çevirisi olmayan dilde undefined (sayfa yalnızca temel bölümleri gösterir). */
export function getFeatureExtra(lang: string, slug: Slug): FeatureExtra | undefined {
  if (lang === 'en') return FEATURE_EXTRA[slug];
  return (generated as unknown as Record<string, Partial<Record<Slug, FeatureExtra>>>)[lang]?.[slug];
}
