import data from '../data/tutorials.json';
import { defaultLang, type Lang } from '../i18n/ui';
import { TUTORIALS_UI } from '../i18n/tutorials-ui';

export const SITE = 'https://photozseo.com';

export interface TutorialLocale { title: string; fullTitle: string; summary: string; chapters: string[]; transcript: string[] }
export interface Tutorial {
  n: number; slug: string; youtubeId: string; duration: number; uploadDate: string;
  chapters: { t: number; end: number }[];
  i18n: Record<string, TutorialLocale>;
}

export const TUTORIALS = data as Tutorial[];
export const TUTORIAL_SLUGS = TUTORIALS.map((v) => v.slug);

export const prefixFor = (lang: Lang) => (lang === defaultLang ? '' : `/${lang}`);
export const hubPath = (lang: Lang) => `${prefixFor(lang)}/tutorials/`;
export const videoPath = (lang: Lang, slug: string) => `${prefixFor(lang)}/tutorials/${slug}/`;
export const imgBase = (slug: string) => `/img/tutorials/${slug}`;
export const loc = (v: Tutorial, lang: Lang): TutorialLocale => v.i18n[lang] ?? v.i18n.en;

/** YouTube oynatıcı arayüz dili (hl) ve altyazı izi (cc_lang_pref). */
const YT_HL: Partial<Record<Lang, string>> = { zh: 'zh-CN', pt: 'pt-BR' };
const YT_CC: Partial<Record<Lang, string>> = { zh: 'zh-Hans', pt: 'pt-BR' };
export const ytHl = (lang: Lang) => YT_HL[lang] ?? lang;
export const ytCc = (lang: Lang) => YT_CC[lang] ?? lang;

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
export const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${s % 60}S`;
export const minutesLabel = (lang: Lang, s: number) => TUTORIALS_UI[lang].minutes.replace('{m}', String(Math.max(1, Math.round(s / 60))));

export function videoJsonLd(v: Tutorial, lang: Lang) {
  const l = loc(v, lang);
  const url = `${SITE}${videoPath(lang, v.slug)}`;
  const img = `${SITE}${imgBase(v.slug)}`;
  return {
    '@type': 'VideoObject',
    '@id': `${url}#video`,
    name: l.fullTitle,
    description: l.summary,
    thumbnailUrl: [`${img}/cover-16x9.jpg`, `${img}/cover-4x3.jpg`, `${img}/cover-1x1.jpg`],
    uploadDate: v.uploadDate.includes('T') ? v.uploadDate : `${v.uploadDate}T12:00:00+03:00`,
    duration: isoDuration(v.duration),
    embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
    url,
    inLanguage: 'en',
    transcript: l.transcript.join('\n\n'),
    publisher: { '@id': `${SITE}/#org` },
    hasPart: v.chapters.map((c, i) => ({
      '@type': 'Clip',
      name: l.chapters[i],
      startOffset: c.t,
      endOffset: c.end,
      url: `${url}?t=${c.t}`,
    })),
  };
}
