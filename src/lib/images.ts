import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

const BASE = (import.meta.env.BASE_URL || '/lanshan-teaware').replace(/\/+$/, '');

export function normalizeFilename(rel: string | undefined | null): string {
  const s = String(rel || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s) || s.startsWith('data:')) return '';
  return s
    .replace(/^\.\//, '')
    .replace(/^\/+/, '')
    .replace(/^lanshan-teaware\//, '')
    .replace(/^public\//, '')
    .replace(/^images\//, '');
}

export function toPublicImageUrl(rel: string | undefined | null): string {
  const s = String(rel || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s) || s.startsWith('data:')) return s;
  const filename = normalizeFilename(s);
  return `${BASE}/images/${filename}`;
}

export function getImageAsset(rel: string | undefined | null): ImageMetadata | null {
  const filename = normalizeFilename(rel);
  if (!filename) return null;
  const exactKey = `/src/assets/images/${filename}`;
  if (assetModules[exactKey]?.default) {
    return assetModules[exactKey].default;
  }
  const lower = exactKey.toLowerCase();
  for (const [k, mod] of Object.entries(assetModules)) {
    if (k.toLowerCase() === lower && mod?.default) {
      return mod.default;
    }
  }
  return null;
}

export interface OptimizedImageInfo {
  src: string;
  srcSet?: string;
  fallback: string;
  width?: number;
  height?: number;
}

export async function resolveOptimizedImage(
  rel: string | undefined | null,
  widths: number[] = [640, 1200]
): Promise<OptimizedImageInfo> {
  const fallback = toPublicImageUrl(rel);
  const meta = getImageAsset(rel);
  if (!meta) {
    return { src: fallback, fallback };
  }
  const validWidths = widths.filter((w) => w < meta.width);
  if (!validWidths.includes(meta.width) && meta.width <= Math.max(...widths)) {
    validWidths.push(meta.width);
  }
  const primaryWidth = Math.min(meta.width, Math.max(...widths));
  const primary = await getImage({
    src: meta,
    width: primaryWidth,
    format: 'webp',
    quality: 82,
  });

  let srcSet: string | undefined;
  if (validWidths.length > 1) {
    const entries = await Promise.all(
      validWidths
        .sort((a, b) => a - b)
        .map(async (w) => {
          const img = await getImage({ src: meta, width: w, format: 'webp', quality: 82 });
          return `${img.src} ${w}w`;
        })
    );
    srcSet = entries.join(', ');
  }

  return {
    src: primary.src,
    srcSet,
    fallback,
    width: primary.attributes.width ? Number(primary.attributes.width) : meta.width,
    height: primary.attributes.height ? Number(primary.attributes.height) : meta.height,
  };
}
