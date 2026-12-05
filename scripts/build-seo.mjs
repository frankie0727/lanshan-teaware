import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const config = JSON.parse(fs.readFileSync(path.join(root, 'site-config.json'), 'utf8'));
const baseUrl = String(config.baseUrl || '').replace(/\/+$/, '');

const normalizeImgRef = (rel) => {
  const s = String(rel || '').trim();
  if (!s || /^https?:\/\//i.test(s) || s.startsWith('data:')) return s;
  return `./${s.replace(/^\.\//, '').replace(/^\/+/, '')}`;
};

const parseFrontmatterValue = (raw) => {
  const v = String(raw || '').trim();
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v === 'null' || v === '~') return '';
  if (v.startsWith('"') && v.endsWith('"')) {
    try { return JSON.parse(v); } catch { return v.slice(1, -1); }
  }
  if (v.startsWith("'") && v.endsWith("'")) {
    return v.slice(1, -1).replace(/''/g, "'");
  }
  return v;
};

const parseMarkdownArticle = (rawText, filenameSlug) => {
  const normalized = String(rawText || '').replace(/\r\n/g, '\n');
  const m = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;

  const fmBlock = m[1];
  const body = m[2].trim();
  const meta = {};
  const lines = fmBlock.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const kv = line.match(/^([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const val = kv[2];
    if (val === '|' || val === '|-' || val === '>' || val === '>-') {
      const chunks = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1].trim() === '')) {
        i++;
        chunks.push(lines[i].replace(/^\s{2}/, ''));
      }
      meta[key] = chunks.join('\n').trim();
    } else {
      meta[key] = parseFrontmatterValue(val);
    }
  }

  const id = String(meta.id || filenameSlug).trim();
  const bodyNorm = body.replace(/\r\n/g, '\n').trim();
  const dateRaw = String(meta.date || '').trim();
  const dateFmt = /^\d{4}-\d{2}-\d{2}/.test(dateRaw)
    ? dateRaw.slice(0, 10).replace(/-/g, '.')
    : dateRaw;
  const estMinutes = Math.max(1, Math.round(bodyNorm.replace(/\s+/g, '').length / 450));

  return {
    id,
    title: String(meta.title || id).trim(),
    draft: meta.draft === true,
    date: dateFmt || new Date().toISOString().slice(0, 10).replace(/-/g, '.'),
    category: String(meta.category || '茶席手記').trim(),
    subCategory: String(meta.subCategory || '').trim(),
    author: String(meta.author || config.author || '陳宇馨').trim(),
    cover: normalizeImgRef(meta.cover || config.defaultImage),
    excerpt: String(meta.excerpt || '').trim(),
    body: bodyNorm,
    readTime: String(meta.readTime || '').trim() || `約 ${estMinutes} 分鐘閱讀`
  };
};

const contentArticlesDir = path.join(root, 'content', 'articles');
const legacyPath = path.join(root, 'content', 'articles-legacy-sections.json');
const legacyMap = fs.existsSync(legacyPath)
  ? JSON.parse(fs.readFileSync(legacyPath, 'utf8'))
  : {};

let articles = [];
if (fs.existsSync(contentArticlesDir)) {
  const mdFiles = fs.readdirSync(contentArticlesDir).filter(f => f.endsWith('.md'));
  if (mdFiles.length > 0) {
    for (const fn of mdFiles) {
      const slug = fn.replace(/\.md$/i, '');
      const parsed = parseMarkdownArticle(fs.readFileSync(path.join(contentArticlesDir, fn), 'utf8'), slug);
      if (!parsed || parsed.draft) continue;
      const bodyHash = crypto.createHash('sha256').update(parsed.body, 'utf8').digest('hex');
      const legacy = legacyMap[parsed.id];
      if (legacy && legacy.bodyHash === bodyHash && Array.isArray(legacy.sections)) {
        parsed.sections = legacy.sections;
      }
      const { draft, ...publicArticle } = parsed;
      articles.push(publicArticle);
    }
    articles.sort((a, b) => {
      const da = String(a.date || '').replace(/\./g, '');
      const db = String(b.date || '').replace(/\./g, '');
      if (db !== da) return db.localeCompare(da);
      const na = parseInt(String(a.id).replace(/\D+/g, ''), 10);
      const nb = parseInt(String(b.id).replace(/\D+/g, ''), 10);
      if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
      return String(a.id).localeCompare(String(b.id));
    });
    fs.writeFileSync(path.join(root, 'articles.json'), JSON.stringify({ items: articles }, null, 2) + '\n', 'utf8');
  }
}

if (articles.length === 0) {
  const articlesRaw = JSON.parse(fs.readFileSync(path.join(root, 'articles.json'), 'utf8'));
  articles = Array.isArray(articlesRaw) ? articlesRaw : (articlesRaw.items || []);
}

const contentProductsDir = path.join(root, 'content', 'products');
if (fs.existsSync(contentProductsDir)) {
  const prodFiles = fs.readdirSync(contentProductsDir).filter(f => f.endsWith('.json'));
  if (prodFiles.length > 0) {
    const products = [];
    for (const fn of prodFiles) {
      const slug = fn.replace(/\.json$/i, '');
      const rawProd = JSON.parse(fs.readFileSync(path.join(contentProductsDir, fn), 'utf8'));
      if (!rawProd || rawProd.draft === true) continue;
      const rawGallery = Array.isArray(rawProd.gallery) ? rawProd.gallery : [rawProd.img, rawProd.img2];
      const gallery = [...new Set(rawGallery.filter(Boolean).map(normalizeImgRef))];
      const { draft, gallery: _g, img: _i, img2: _i2, ...rest } = rawProd;
      products.push({
        id: String(rawProd.id || slug).trim(),
        ...rest,
        img: gallery[0] || '',
        img2: gallery[1] || '',
        gallery
      });
    }
    products.sort((a, b) => {
      const na = parseInt(String(a.id).replace(/\D+/g, ''), 10);
      const nb = parseInt(String(b.id).replace(/\D+/g, ''), 10);
      if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
      return String(a.id).localeCompare(String(b.id));
    });
    fs.writeFileSync(path.join(root, 'products.json'), JSON.stringify({ items: products }, null, 2) + '\n', 'utf8');
  }
}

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

const renderEditorialSections = (sections) => {
  return sections.map(sec => {
    if (!sec || !sec.type) return '';
    if (sec.type === 'prose') {
      const list = Array.isArray(sec.paragraphs)
        ? sec.paragraphs
        : String(sec.content || '').split(/\n\s*\n/).filter(Boolean);
      return `
        <div class="article-prose space-y-6">
          ${list.map((p, idx) => `<p class="${sec.dropCap && idx === 0 ? 'lead-drop' : ''}">${p}</p>`).join('')}
        </div>
      `;
    }
    if (sec.type === 'sectionHeading') {
      return `
        <div class="mt-14 mb-7 pt-8 border-t border-hairline">
          <div class="flex items-center gap-3 text-[11px] tracking-[0.24em] text-celadon uppercase">
            <span class="font-cormorant italic text-sm font-medium">${escapeHtml(sec.num || '')}</span>
            <span class="w-6 h-px bg-celadon/40"></span>
            <span>${escapeHtml(sec.en || '')}</span>
          </div>
          <div class="mt-2.5 inline-block">
            <h3 class="font-editorial text-2xl sm:text-[26px] text-ink leading-[1.45] font-normal tracking-wide">
              ${escapeHtml(sec.title || '')}
            </h3>
            <svg class="w-56 sm:w-64 h-3 mt-1.5 text-clay/75" viewBox="0 0 260 12" fill="none" aria-hidden="true">
              <path d="M1 7.2C24 6.1 58 4.8 96 5.1C138 5.4 182 6.9 224 5.8C239 5.4 251 4.9 259 4.5C251 5.3 238 6.1 223 6.6C180 7.9 136 6.6 95 6.3C57 6.0 24 7.0 1 7.6Z" fill="currentColor" />
              <path d="M18 9.6C68 8.3 128 8.6 196 9.3" stroke="rgb(var(--rgb-celadon))" stroke-opacity="0.4" stroke-width="0.6" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      `;
    }
    if (sec.type === 'quote') {
      const quoteText = sec.text || sec.content || '';
      return `<div class="article-prose"><blockquote>${quoteText}</blockquote></div>`;
    }
    if (sec.type === 'figure') {
      const safeSrc = escapeHtml(toParentRel(sec.src));
      return `
        <figure class="my-12 space-y-3">
          <div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline">
            <img src="${safeSrc}" alt="${escapeHtml(sec.alt || sec.caption || '')}" loading="lazy" class="w-full h-full object-cover" />
          </div>
          <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.caption || '')}</figcaption>
        </figure>
      `;
    }
    if (sec.type === 'figureWide') {
      const safeSrc = escapeHtml(toParentRel(sec.src));
      return `
        <figure class="my-14 sm:-mx-10 space-y-3">
          <div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline">
            <img src="${safeSrc}" alt="${escapeHtml(sec.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
          </div>
          <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed px-1">${escapeHtml(sec.caption || '')}</figcaption>
        </figure>
      `;
    }
    if (sec.type === 'diptych') {
      const leftSrc = escapeHtml(toParentRel(sec.left?.src || ''));
      const rightSrc = escapeHtml(toParentRel(sec.right?.src || ''));
      return `
        <div class="my-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <figure class="space-y-2.5">
            <div class="aspect-[4/3] bg-plasterDeep overflow-hidden border border-hairline">
              <img src="${leftSrc}" alt="${escapeHtml(sec.left?.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.left?.caption || '')}</figcaption>
          </figure>
          <figure class="space-y-2.5">
            <div class="aspect-[4/3] bg-plasterDeep overflow-hidden border border-hairline">
              <img src="${rightSrc}" alt="${escapeHtml(sec.right?.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.right?.caption || '')}</figcaption>
          </figure>
        </div>
      `;
    }
    if (sec.type === 'timelineNotes') {
      return `
        <aside class="my-14 space-y-8">
          <div class="text-[10px] tracking-[0.24em] text-celadon uppercase">${escapeHtml(sec.eyebrow || 'CHRONICLE')}</div>
          <div class="relative pl-7 sm:pl-9 border-l border-hairline space-y-8">
            ${(sec.milestones || []).map(m => `
              <div class="relative space-y-1.5">
                <span class="absolute -left-[33px] sm:-left-[41px] top-2 w-2 h-2 rounded-full bg-celadon ring-4 ring-plaster"></span>
                <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span class="font-editorial text-lg text-ink font-medium">${escapeHtml(m.stage || '')}</span>
                  <span class="font-editorial text-xs text-clay tracking-[0.1em]">${escapeHtml(m.subtitle || '')}</span>
                </div>
                <p class="text-sm text-stone leading-[1.95]">${escapeHtml(m.desc || '')}</p>
              </div>
            `).join('')}
          </div>
        </aside>
      `;
    }
    if (sec.type === 'magazineVisualSplit') {
      const leafSketch = `
        <svg class="w-12 h-12 text-celadon/80 shrink-0" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 36C12 22 22 12 36 10C34 24 26 34 12 36Z" />
          <path d="M12 36C19 29 26 22 35 11" />
          <path d="M21 27C22 23 23 20 26 18" stroke-opacity="0.6" />
          <path d="M18 30C22 29 25 28 28 25" stroke-opacity="0.6" />
        </svg>
      `;
      if (Array.isArray(sec.items) && sec.items.length > 0) {
        const itemsHtml = sec.items.map((item, idx) => `
          ${idx > 0 ? '<div class="w-16 h-px bg-hairline"></div>' : ''}
          <div class="space-y-2">
            <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span class="font-editorial text-lg ${idx % 2 === 0 ? 'text-clay' : 'text-celadon'} font-medium">${escapeHtml(item.label || '')}</span>
            </div>
            <p class="text-sm text-stone leading-[2]">${escapeHtml(item.detail || '')}</p>
          </div>
        `).join('');
        return `
          <aside class="my-14 relative pl-6 sm:pl-9 border-l border-celadon/40 space-y-8">
            <div class="flex items-center gap-4">
              ${leafSketch}
              <div>
                <div class="text-[10px] tracking-[0.24em] text-celadon uppercase">RITUAL NOTES・${escapeHtml(sec.title || '茶席時間手札')}</div>
                <div class="font-editorial text-lg text-ink mt-0.5">${escapeHtml(sec.title || '茶席時間手札')}</div>
              </div>
            </div>
            <div class="space-y-7">${itemsHtml}</div>
          </aside>
        `;
      }
      return `
        <aside class="my-14 relative pl-6 sm:pl-9 border-l border-celadon/40 space-y-8">
          <div class="flex items-center gap-4">
            ${leafSketch}
            <div>
              <div class="text-[10px] tracking-[0.24em] text-celadon uppercase">RITUAL NOTES・茶席時間手札</div>
              <div class="font-editorial text-lg text-ink mt-0.5">兩種溫度，各自盛開的碧螺春</div>
            </div>
          </div>
          <div class="space-y-7">
            <div class="space-y-2">
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span class="font-editorial text-lg text-clay font-medium">其一・${escapeHtml(sec.hot?.title || '溫潤熱沖')}</span>
                <span class="font-editorial text-sm text-ink tracking-[0.08em]">水溫 ${escapeHtml(sec.hot?.temp || '75–80°C')} ・ 置茶 ${escapeHtml(sec.hot?.ratio || '5g / 150ml')} ・ ${escapeHtml(sec.hot?.time || '首泡 45 秒')}</span>
              </div>
              <p class="text-sm text-stone leading-[2]">${sec.hot?.desc || ''}</p>
            </div>
            <div class="w-16 h-px bg-hairline"></div>
            <div class="space-y-2">
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span class="font-editorial text-lg text-celadon font-medium">其二・${escapeHtml(sec.cold?.title || '低溫冷萃')}</span>
                <span class="font-editorial text-sm text-ink tracking-[0.08em]">${escapeHtml(sec.cold?.temp || '4°C 冷藏')} ・ 置茶 ${escapeHtml(sec.cold?.ratio || '2g / 200ml')} ・ ${escapeHtml(sec.cold?.time || '靜置 6–8 小時')}</span>
              </div>
              <p class="text-sm text-stone leading-[2]">${sec.cold?.desc || ''}</p>
            </div>
          </div>
        </aside>
      `;
    }
    return '';
  }).join('');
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

  const bodyHtml = Array.isArray(a.sections) && a.sections.length > 0
    ? renderEditorialSections(a.sections)
    : `<div class="space-y-6">${renderMdBody(a.body || '')}</div>`;

  const articleBodyHtml = `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.18em] text-stoneLight">
        <a href="${backUrl}" class="arch-link text-ink hover:text-celadon py-1">← 返回${escapeHtml(a.subCategory || a.category || '茶席誌')}</a>
        <div class="flex flex-wrap items-center gap-3">
          ${a.readTime ? `<span class="text-stone">${escapeHtml(a.readTime)}</span>` : ''}
          <span class="tabular-nums">${escapeHtml(a.date || '')}・${escapeHtml(catLabel)}・${escapeHtml(a.author || config.author)}</span>
        </div>
      </div>
      <h1 class="font-editorial text-3xl sm:text-[42px] font-normal text-ink leading-[1.32] pt-2">${escapeHtml(a.title)}</h1>
      ${a.excerpt ? `<p class="text-sm sm:text-base text-stone leading-[1.95] border-l-2 border-celadon pl-5 py-1">${escapeHtml(a.excerpt)}</p>` : ''}
      ${a.cover ? `<div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline my-10"><img src="${escapeHtml(toParentRel(a.cover))}" alt="${escapeHtml(a.title)}" class="w-full h-full object-cover" /></div>` : ''}
      <div class="pt-2">
        ${bodyHtml}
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
