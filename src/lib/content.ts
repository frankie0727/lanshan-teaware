import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { getCollection } from 'astro:content';
import siteConfig from '../../site-config.json';
import categoryConfig from '../../categories.json';
import { resolveOptimizedImage, toPublicImageUrl } from './images';

const legacySectionsPath = path.join(process.cwd(), 'content', 'articles-legacy-sections.json');
const legacySectionsMap: Record<string, { bodyHash?: string; sections?: any[] }> = fs.existsSync(legacySectionsPath)
  ? JSON.parse(fs.readFileSync(legacySectionsPath, 'utf8'))
  : {};

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  material: string;
  craft: string;
  artisan: string;
  ml: number;
  price: number;
  status: 'in_stock' | 'inquiry';
  scenarios: string[];
  img: string;
  img2: string;
  imgSrcSet?: string;
  img2SrcSet?: string;
  gallery: string[];
  galleryOptimized: { src: string; srcSet?: string; fallback: string }[];
  teaPairing: string;
  brewSpecs: { dose: string; temp: string; time: string };
  teaCard: string;
  desc: string;
  videoUrl?: string;
  model3dUrl?: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  subCategory: string;
  author: string;
  cover: string;
  coverSrcSet?: string;
  coverFallback: string;
  excerpt: string;
  readTime: string;
  body: string;
  sections?: any[];
}

export async function getAllProducts(): Promise<ProductItem[]> {
  const entries = await getCollection('products');
  const active = entries.filter((e) => !e.data.draft);

  // Preserve p1..p6 order first, then any newly added products alphabetically
  active.sort((a, b) => {
    const idA = a.data.id || a.id;
    const idB = b.data.id || b.id;
    const numA = /^p(\d+)$/.test(idA) ? Number(idA.slice(1)) : 9999;
    const numB = /^p(\d+)$/.test(idB) ? Number(idB.slice(1)) : 9999;
    if (numA !== numB) return numA - numB;
    return idA.localeCompare(idB);
  });

  return Promise.all(
    active.map(async (entry) => {
      const d = entry.data;
      const id = d.id || entry.id;
      const rawGallery = [...(d.gallery || []), d.img, d.img2].filter(Boolean) as string[];
      const uniqueRaw = Array.from(new Set(rawGallery));
      const galleryOptimized = await Promise.all(
        uniqueRaw.map((src) => resolveOptimizedImage(src, [640, 1200]))
      );
      const first = galleryOptimized[0];
      const second = galleryOptimized[1];
      return {
        id,
        name: d.name,
        subtitle: d.subtitle || '',
        category: d.category,
        material: d.material || '',
        craft: d.craft || '全手工',
        artisan: d.artisan || '嵐山選品',
        ml: d.ml ?? 0,
        price: d.price ?? 0,
        status: d.status || 'in_stock',
        scenarios: d.scenarios || [],
        img: first?.src || toPublicImageUrl(d.img || ''),
        img2: second?.src || '',
        imgSrcSet: first?.srcSet,
        img2SrcSet: second?.srcSet,
        gallery: galleryOptimized.map((g) => g.src),
        galleryOptimized,
        teaPairing: d.teaPairing || '',
        brewSpecs: {
          dose: d.brewSpecs?.dose || '5g',
          temp: d.brewSpecs?.temp || '92°C',
          time: d.brewSpecs?.time || '首泡 45 秒',
        },
        teaCard: d.teaCard || '',
        desc: d.desc || '',
        videoUrl: d.videoUrl,
        model3dUrl: d.model3dUrl,
      };
    })
  );
}

export async function getAllArticles(): Promise<ArticleItem[]> {
  const entries = await getCollection('articles');
  const active = entries.filter((e) => !e.data.draft);

  // Sort newest date first, matching build-seo.mjs
  active.sort((a, b) => {
    const da = String(a.data.date || '').replace(/\./g, '-');
    const db = String(b.data.date || '').replace(/\./g, '-');
    if (da !== db) return db.localeCompare(da);
    const idA = a.data.id || a.id;
    const idB = b.data.id || b.id;
    return idB.localeCompare(idA);
  });

  return Promise.all(
    active.map(async (entry) => {
      const d = entry.data;
      const id = d.id || entry.id;
      const rawBody = (entry.data.body || entry.body || '').replace(/\r\n/g, '\n').trim();
      const bodyHash = crypto.createHash('sha256').update(rawBody).digest('hex');
      const legacy = legacySectionsMap[id];
      const useSections = legacy && legacy.bodyHash === bodyHash && Array.isArray(legacy.sections)
        ? legacy.sections
        : undefined;

      const coverOpt = await resolveOptimizedImage(d.cover || siteConfig.defaultImage, [640, 1280]);
      const estMinutes = Math.max(1, Math.round(rawBody.replace(/\s+/g, '').length / 450));

      // Pre-resolve section images if any
      let sections = useSections;
      if (sections) {
        sections = await Promise.all(
          sections.map(async (sec) => {
            if ((sec.type === 'figure' || sec.type === 'figureWide') && sec.src) {
              const opt = await resolveOptimizedImage(sec.src, [640, 1280]);
              return { ...sec, optimizedSrc: opt.src, optimizedSrcSet: opt.srcSet };
            }
            if (sec.type === 'diptych') {
              const leftOpt = sec.left?.src ? await resolveOptimizedImage(sec.left.src, [480, 960]) : null;
              const rightOpt = sec.right?.src ? await resolveOptimizedImage(sec.right.src, [480, 960]) : null;
              return {
                ...sec,
                left: sec.left ? { ...sec.left, optimizedSrc: leftOpt?.src, optimizedSrcSet: leftOpt?.srcSet } : sec.left,
                right: sec.right ? { ...sec.right, optimizedSrc: rightOpt?.src, optimizedSrcSet: rightOpt?.srcSet } : sec.right,
              };
            }
            if (sec.type === 'magazineVisualSplit' && sec.image) {
              const opt = await resolveOptimizedImage(sec.image, [480, 960]);
              return { ...sec, optimizedImage: opt.src, optimizedSrcSet: opt.srcSet };
            }
            return sec;
          })
        );
      }

      return {
        id,
        slug: id,
        title: d.title,
        date: d.date || '',
        category: d.category || '茶席手記',
        subCategory: d.subCategory || '',
        author: d.author || siteConfig.author || '陳宇馨',
        cover: coverOpt.src,
        coverSrcSet: coverOpt.srcSet,
        coverFallback: coverOpt.fallback,
        excerpt: d.excerpt || '',
        readTime: d.readTime || `約 ${estMinutes} 分鐘閱讀`,
        body: rawBody,
        sections,
      };
    })
  );
}

export function getSiteConfig() {
  return siteConfig;
}

export function getCategoryConfig() {
  return categoryConfig;
}

function readPageJson<T>(filename: string): T {
  const filePath = path.join(process.cwd(), 'content', 'pages', filename);
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
}

export function getSitePageConfig() {
  return readPageJson<any>('site.json');
}

export function getHomePageContent() {
  return readPageJson<any>('home.json');
}

export function getExhibitionPageContent() {
  return readPageJson<any>('exhibition.json');
}

export function getPhilosophyPageContent() {
  return readPageJson<any>('philosophy.json');
}

export async function getMaterialsPageContent() {
  const data = readPageJson<any>('materials.json');
  const items = await Promise.all(
    (data.items || []).map(async (item: any) => {
      const dryOpt = await resolveOptimizedImage(item.dryImage, [640, 1200]);
      const teaOpt = await resolveOptimizedImage(item.teaImage, [640, 1200]);
      return {
        ...item,
        drySrc: dryOpt.src,
        drySrcSet: dryOpt.srcSet,
        teaSrc: teaOpt.src,
        teaSrcSet: teaOpt.srcSet,
      };
    })
  );
  return { ...data, items };
}
