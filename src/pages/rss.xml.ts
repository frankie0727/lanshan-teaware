import type { APIRoute } from 'astro';
import { getAllArticles } from '../lib/content';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const articles = await getAllArticles();
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const origin = (site?.toString() || 'https://frankie0727.github.io').replace(/\/+$/, '');
  const siteRoot = `${origin}${base}`;

  const items = articles
    .map((a) => {
      const link = `${siteRoot}/articles/${encodeURIComponent(a.id)}.html`;
      const pubDate = a.date ? new Date(a.date).toUTCString() : new Date().toUTCString();
      return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(a.excerpt || a.title)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>嵐山器室 LANSHAN ATELIER｜茶席誌</title>
    <link>${escapeXml(`${siteRoot}/journal.html`)}</link>
    <description>茶席手記、六大茶系探索與器物選配專欄。記錄水溫、器型與茶湯香氣的對話。</description>
    <language>zh-Hant</language>
    <atom:link href="${escapeXml(`${siteRoot}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
