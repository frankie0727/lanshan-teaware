import fs from 'node:fs';
import path from 'node:path';
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

function parseFrontmatterValue(raw: string): string | boolean {
  const v = String(raw || '').trim();
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (v === 'null' || v === '~') return '';
  if (v.startsWith('"') && v.endsWith('"')) {
    try {
      return JSON.parse(v);
    } catch {
      return v.slice(1, -1);
    }
  }
  if (v.startsWith("'") && v.endsWith("'")) {
    return v.slice(1, -1).replace(/''/g, "'");
  }
  return v;
}

function parseMarkdownFile(rawText: string) {
  const normalized = String(rawText || '').replace(/\r\n/g, '\n');
  const m = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: normalized.trim() };

  const fmBlock = m[1];
  const body = m[2].trim();
  const data: Record<string, any> = {};
  const lines = fmBlock.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const kv = line.match(/^([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const val = kv[2];
    if (val === '|' || val === '|-' || val === '>' || val === '>-') {
      const chunks: string[] = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1].trim() === '')) {
        i++;
        chunks.push(lines[i].replace(/^\s{2}/, ''));
      }
      data[key] = chunks.join('\n').trim();
    } else {
      data[key] = parseFrontmatterValue(val);
    }
  }

  return { data, body };
}

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/products' }),
  schema: z.object({
    id: z.string().optional(),
    draft: z.boolean().optional().default(false),
    gallery: z.array(z.string()).optional().default([]),
    img: z.string().optional(),
    img2: z.string().optional(),
    name: z.string(),
    subtitle: z.string().optional().default(''),
    category: z.string().default('蓋碗'),
    material: z.string().optional().default(''),
    craft: z.string().optional().default('全手工'),
    artisan: z.string().optional().default('嵐山選品'),
    ml: z.number().optional().default(0),
    price: z.number().default(0),
    status: z.enum(['in_stock', 'inquiry']).optional().default('in_stock'),
    scenarios: z.array(z.string()).optional().default([]),
    teaPairing: z.string().optional().default(''),
    brewSpecs: z
      .object({
        dose: z.string().optional().default('5g'),
        temp: z.string().optional().default('92°C'),
        time: z.string().optional().default('首泡 45 秒'),
      })
      .optional(),
    teaCard: z.string().optional().default(''),
    desc: z.string().optional().default(''),
    videoUrl: z.string().optional(),
    model3dUrl: z.string().optional(),
  }),
});

const articles = defineCollection({
  loader: async () => {
    const dir = path.join(process.cwd(), 'content', 'articles');
    if (!fs.existsSync(dir)) return [];
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
    return files.map((file) => {
      const slug = file.replace(/\.md$/i, '');
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const { data, body } = parseMarkdownFile(raw);
      const id = String(data.id || slug).trim();
      return {
        id,
        ...data,
        id_field: id,
        body,
        title: String(data.title || id).trim(),
        draft: data.draft === true,
        date: String(data.date || '').trim(),
        category: String(data.category || '茶席手記').trim(),
        subCategory: String(data.subCategory || '').trim(),
        author: String(data.author || '陳宇馨').trim(),
        cover: String(data.cover || '').trim(),
        excerpt: String(data.excerpt || '').trim(),
        readTime: String(data.readTime || '').trim(),
      };
    });
  },
  schema: z.object({
    id: z.string().optional(),
    title: z.string(),
    draft: z.boolean().optional().default(false),
    date: z.string().optional().default(''),
    category: z.string().optional().default('茶席手記'),
    subCategory: z.string().optional().default(''),
    author: z.string().optional().default('陳宇馨'),
    cover: z.string().optional().default(''),
    excerpt: z.string().optional().default(''),
    readTime: z.string().optional().default(''),
    body: z.string().optional().default(''),
  }),
});

export const collections = { products, articles };
