import type { APIRoute } from 'astro';
import { getAllArticles } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const articles = await getAllArticles();
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const origin = (site?.toString() || 'https://frankie0727.github.io').replace(/\/+$/, '');
  const siteRoot = `${origin}${base}`;

  const mainPages = [
    { title: '首頁', path: '/index.html' },
    { title: '茶席之美', path: '/philosophy.html' },
    { title: '布席品茗', path: '/teaset.html' },
    { title: '活動茶席', path: '/events.html' },
    { title: '婚禮茶席', path: '/wedding.html' },
    { title: '器物選集', path: '/collection.html' },
    { title: '茶席誌', path: '/journal.html' },
    { title: '主理人', path: '/exhibition.html' },
  ];

  const lines: string[] = [
    '# 嵐山器室 LANSHAN ATELIER',
    '',
    '> 嚴選景德鎮青瓷、宜興原礦朱泥與台灣老岩泥手作茶器，專注當代東方茶席美學與感官品茗。',
    '',
    '## 主要頁面',
    ...mainPages.map((p) => `- [${p.title}](${siteRoot}${p.path})`),
    '',
    '## 茶席誌文章',
    ...articles.map((a) => `- [${a.title}](${siteRoot}/articles/${encodeURIComponent(a.id)}.html)`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
