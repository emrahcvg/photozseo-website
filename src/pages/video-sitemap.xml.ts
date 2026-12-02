import type { APIRoute } from 'astro';
import { languages, type Lang } from '../i18n/ui';
import { TUTORIALS, SITE, loc, videoPath, imgBase } from '../lib/tutorials';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Google video site haritası: her dildeki her eğitim sayfası, videonun ana içerik olduğu sayfa.
export const GET: APIRoute = () => {
  const urls: string[] = [];
  for (const lang of Object.keys(languages) as Lang[]) {
    for (const v of TUTORIALS) {
      const l = loc(v, lang);
      urls.push(`  <url>
    <loc>${SITE}${videoPath(lang, v.slug)}</loc>
    <video:video>
      <video:thumbnail_loc>${SITE}${imgBase(v.slug)}/cover-16x9.jpg</video:thumbnail_loc>
      <video:title>${esc(l.fullTitle)}</video:title>
      <video:description>${esc(l.summary)}</video:description>
      <video:player_loc>https://www.youtube.com/embed/${v.youtubeId}</video:player_loc>
      <video:duration>${v.duration}</video:duration>
      <video:publication_date>${v.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:requires_subscription>no</video:requires_subscription>
      <video:uploader info="${SITE}/">photoZseo</video:uploader>
    </video:video>
  </url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
