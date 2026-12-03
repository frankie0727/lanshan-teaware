import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const config = JSON.parse(fs.readFileSync(path.join(root, 'site-config.json'), 'utf8'));
const baseUrl = String(config.baseUrl || '').replace(/\/+$/, '');
const articlesRaw = JSON.parse(fs.readFileSync(path.join(root, 'articles.json'), 'utf8'));
const articles = Array.isArray(articlesRaw) ? articlesRaw : (articlesRaw.items || []);

const escapeHtml = (s) => String(s || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const escapeXml = (s) => escapeHtml(s).replace(/'/g, '&apos;');

const toAbsUrl = (rel) => {
  const clean = String(rel || '').replace(/^\.\//, '').replace(/^\/+/, '');
  return `${baseUrl}/${clean}`;
};

const toParentRel = (rel) => {
  if (!rel) return '';
  if (/^https?:\/\//i.test(rel) || rel.startsWith('data:')) return rel;
  const clean = String(rel).replace(/^\.\//, '').replace(/^\/+/, '');
  return `../${clean}`;
};

const formatInlineMd = (text) => {
  let out = escapeHtml(text);
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt, src, title) => {
    const safeSrc = escapeHtml(toParentRel(src));
    const caption = title || alt;
    return `<figure class="my-6 space-y-2"><img src="${safeSrc}" alt="${alt}" loading="lazy" class="w-full h-auto border border-hairline bg-plasterDeep" />${caption ? `<figcaption class="text-xs text-stoneLight tracking-wider">${caption}</figcaption>` : ''}</figure>`;
  });
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|[^)\s]+\.html[^)\s]*)\)/g, (_, label, href) => {
    const fixedHref = /^https?:\/\//i.test(href) ? href : toParentRel(href);
    return `<a href="${escapeHtml(fixedHref)}" class="underline underline-offset-4 text-celadon hover:text-ink">${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-medium text-ink">$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
};

const renderMdBody = (md) => {
  const blocks = String(md || '').replace(/\r\n/g, '\n').split(/\n\s*\n/).filter(b => b.trim());
  return blocks.map(block => {
    const trimmed = block.trim();
    const imgOnly = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    if (imgOnly) {
      const alt = escapeHtml(imgOnly[1]);
      const safeSrc = escapeHtml(toParentRel(imgOnly[2]));
      const caption = escapeHtml(imgOnly[3] || imgOnly[1]);
      return `<figure class="my-8 space-y-2"><img src="${safeSrc}" alt="${alt}" loading="lazy" class="w-full h-auto border border-hairline bg-plasterDeep" />${caption ? `<figcaption class="text-xs text-stoneLight tracking-wider">${caption}</figcaption>` : ''}</figure>`;
    }
    if (trimmed.startsWith('### ')) return `<h3 class="font-editorial text-xl sm:text-2xl text-ink pt-4">${formatInlineMd(trimmed.slice(4))}</h3>`;
    if (trimmed.startsWith('## ')) return `<h2 class="font-editorial text-2xl sm:text-3xl text-ink pt-6">${formatInlineMd(trimmed.slice(3))}</h2>`;
    if (trimmed.startsWith('> ')) {
      const quoteText = trimmed.split('\n').map(l => l.replace(/^>\s?/, '')).join('<br />');
      return `<blockquote class="border-l-2 border-celadon pl-5 py-1 text-sm sm:text-base text-stone italic leading-[1.9]">${formatInlineMd(quoteText).replace(/&lt;br \/&gt;/g, '<br />')}</blockquote>`;
    }
    if (trimmed.split('\n').every(l => /^[-*]\s+/.test(l.trim()))) {
      const items = trimmed.split('\n').map(l => `<li>${formatInlineMd(l.trim().replace(/^[-*]\s+/, ''))}</li>`).join('');
      return `<ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-stone leading-[1.9]">${items}</ul>`;
    }
    return `<p class="text-sm sm:text-base text-stone leading-[2]">${formatInlineMd(trimmed).replace(/\n/g, '<br />')}</p>`;
  }).join('\n        ');
};

// 1. Generate robots.txt
const robotsTxt = `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
fs.writeFileSync(path.join(root, 'robots.txt'), robotsTxt, 'utf8');

// 2. Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const staticPages = [
  { loc: `${baseUrl}/`, priority: '1.0', changefreq: 'weekly' },
  { loc: `${baseUrl}/collection.html`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${baseUrl}/journal.html`, priority: '0.9', changefreq: 'weekly' },
  { loc: `${baseUrl}/philosophy.html`, priority: '0.8', changefreq: 'monthly' },
  { loc: `${baseUrl}/exhibition.html`, priority: '0.8', changefreq: 'monthly' },
  { loc: `${baseUrl}/materials.html`, priority: '0.7', changefreq: 'monthly' }
];

const articleUrls = articles.map(a => ({
  loc: `${baseUrl}/articles/${encodeURIComponent(a.id)}.html`,
  lastmod: /^\d{4}\.\d{2}\.\d{2}$/.test(a.date || '') ? a.date.replace(/\./g, '-') : today,
  priority: '0.8',
  changefreq: 'monthly'
}));

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticPages, ...articleUrls].map(u => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod || today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemapXml, 'utf8');

// 3. Generate static pre-rendered article pages in articles/<id>.html
const articlesDir = path.join(root, 'articles');
fs.mkdirSync(articlesDir, { recursive: true });

for (const file of fs.readdirSync(articlesDir)) {
  if (file.endsWith('.html')) fs.unlinkSync(path.join(articlesDir, file));
}

const template = fs.readFileSync(path.join(root, 'article.html'), 'utf8');

articles.forEach((a, idx) => {
  const catLabel = a.subCategory ? `${a.category} / ${a.subCategory}` : (a.category || '茶席誌');
  const backUrl = a.category
    ? `../journal.html?cat=${encodeURIComponent(a.category)}${a.subCategory ? `&sub=${encodeURIComponent(a.subCategory)}` : ''}`
    : '../journal.html';
  const canonicalUrl = `${baseUrl}/articles/${encodeURIComponent(a.id)}.html`;
  const ogImage = toAbsUrl(a.cover || config.defaultImage);
  const isoDate = /^\d{4}\.\d{2}\.\d{2}$/.test(a.date || '') ? a.date.replace(/\./g, '-') : today;
  const prev = idx > 0 ? articles[idx - 1] : null;
  const next = idx < articles.length - 1 ? articles[idx + 1] : null;

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.excerpt || '',
    image: ogImage,
    datePublished: isoDate,
    author: { '@type': 'Person', name: a.author || config.author },
    publisher: { '@type': 'Organization', name: config.siteName },
    mainEntityOfPage: canonicalUrl
  });

  const seoHead = `
  <title>${escapeHtml(a.title)}｜茶席誌｜${escapeHtml(config.siteName)}</title>
  <meta name="description" content="${escapeHtml(a.excerpt || a.title)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="article" />
  <meta property="og:locale" content="zh_TW" />
  <meta property="og:site_name" content="${escapeHtml(config.siteName)}" />
  <meta property="og:title" content="${escapeHtml(a.title)}" />
  <meta property="og:description" content="${escapeHtml(a.excerpt || '')}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(ogImage)}" />
  <script type="application/ld+json">${jsonLd}</script>`;

  const articleBodyHtml = `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.18em] text-stoneLight">
        <a href="${backUrl}" class="arch-link text-ink hover:text-celadon py-1">← 返回${escapeHtml(a.subCategory || a.category || '茶席誌')}</a>
        <span class="tabular-nums">${escapeHtml(a.date || '')}・${escapeHtml(catLabel)}・${escapeHtml(a.author || config.author)}</span>
      </div>
      <h1 class="font-editorial text-3xl sm:text-5xl font-normal text-ink leading-[1.28] pt-2">${escapeHtml(a.title)}</h1>
      ${a.excerpt ? `<p class="text-sm sm:text-base text-stone leading-relaxed border-l-2 border-celadon pl-4 py-1">${escapeHtml(a.excerpt)}</p>` : ''}
      ${a.cover ? `<div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline my-8"><img src="${escapeHtml(toParentRel(a.cover))}" alt="${escapeHtml(a.title)}" class="w-full h-full object-cover" /></div>` : ''}
      <div class="space-y-6 pt-4">
        ${renderMdBody(a.body || '')}
      </div>
      <nav aria-label="文章上下篇切換" class="mt-16 pt-10 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
        <div>
          ${prev ? `<div class="text-stoneLight tracking-[0.16em] mb-2">上一篇</div><a href="${encodeURIComponent(prev.id)}.html" class="font-editorial text-base text-ink hover:text-celadon transition-colors block">${escapeHtml(prev.title)}</a>` : ''}
        </div>
        <div class="sm:text-right">
          ${next ? `<div class="text-stoneLight tracking-[0.16em] mb-2">下一篇</div><a href="${encodeURIComponent(next.id)}.html" class="font-editorial text-base text-ink hover:text-celadon transition-colors block">${escapeHtml(next.title)}</a>` : ''}
        </div>
      </nav>
    </div>`;

  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, seoHead.trim())
    .replace(/href="(index|philosophy|collection|materials|exhibition|journal|article)\.html"/g, 'href="../$1.html"')
    .replace(/href="admin\/"/g, 'href="../admin/"')
    .replace(/src="tailwind-config\.js"/g, 'src="../tailwind-config.js"')
    .replace(/href="styles\.css(\?[^"]*)?"/g, 'href="../styles.css$1"')
    .replace(/src="app\.js(\?[^"]*)?"/g, 'src="../app.js$1"')
    .replace('<article id="articleDetail" class="max-w-3xl mx-auto px-6 md:px-12 pt-36 pb-28 md:pb-36"></article>',
      `<article id="articleDetailStatic" class="max-w-3xl mx-auto px-6 md:px-12 pt-36 pb-28 md:pb-36">\n${articleBodyHtml}\n    </article>`);

  fs.writeFileSync(path.join(articlesDir, `${a.id}.html`), html, 'utf8');
});

console.log(`Generated robots.txt, sitemap.xml (${staticPages.length + articleUrls.length} URLs), and ${articles.length} static article pages.`);
