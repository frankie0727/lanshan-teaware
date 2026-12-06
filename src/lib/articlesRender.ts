import { resolveOptimizedImage } from './images';

const BASE = (import.meta.env.BASE_URL || '/lanshan-teaware').replace(/\/+$/, '');

function escapeHtml(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function formatInlineMd(text: string): Promise<string> {
  let out = escapeHtml(text);
  const imgMatches = Array.from(out.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g));
  for (const m of imgMatches) {
    const [full, alt, rawSrc, title] = m;
    const opt = await resolveOptimizedImage(rawSrc, [640, 1280]);
    const caption = title || alt;
    const srcsetAttr = opt.srcSet ? ` srcset="${escapeHtml(opt.srcSet)}" sizes="(min-width: 768px) 720px, 94vw"` : '';
    const html = `<figure class="my-6 space-y-2"><img src="${escapeHtml(opt.src)}"${srcsetAttr} alt="${alt}" loading="lazy" class="w-full h-auto border border-hairline bg-plasterDeep" />${caption ? `<figcaption class="text-xs text-stoneLight tracking-wider">${caption}</figcaption>` : ''}</figure>`;
    out = out.replace(full, html);
  }
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|[^)\s]+\.html[^)\s]*)\)/g, (_, label, href) => {
    const fixedHref = /^https?:\/\//i.test(href) ? href : `${BASE}/${String(href).replace(/^\.\//, '').replace(/^\/+/, '')}`;
    return `<a href="${escapeHtml(fixedHref)}" class="underline underline-offset-4 text-celadon hover:text-ink">${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-medium text-ink">$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

export async function renderMdBody(md: string): Promise<string> {
  const blocks = String(md || '').replace(/\r\n/g, '\n').split(/\n\s*\n/).filter((b) => b.trim());
  const parts = await Promise.all(
    blocks.map(async (block) => {
      const trimmed = block.trim();
      const imgOnly = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
      if (imgOnly) {
        const alt = escapeHtml(imgOnly[1]);
        const opt = await resolveOptimizedImage(imgOnly[2], [640, 1280]);
        const caption = escapeHtml(imgOnly[3] || imgOnly[1]);
        const srcsetAttr = opt.srcSet ? ` srcset="${escapeHtml(opt.srcSet)}" sizes="(min-width: 768px) 720px, 94vw"` : '';
        return `<figure class="my-8 space-y-2"><img src="${escapeHtml(opt.src)}"${srcsetAttr} alt="${alt}" loading="lazy" class="w-full h-auto border border-hairline bg-plasterDeep" />${caption ? `<figcaption class="text-xs text-stoneLight tracking-wider">${caption}</figcaption>` : ''}</figure>`;
      }
      if (trimmed.startsWith('### ')) {
        return `<h3 class="font-editorial text-xl sm:text-2xl text-ink pt-4">${await formatInlineMd(trimmed.slice(4))}</h3>`;
      }
      if (trimmed.startsWith('## ')) {
        return `<h2 class="font-editorial text-2xl sm:text-3xl text-ink pt-6">${await formatInlineMd(trimmed.slice(3))}</h2>`;
      }
      if (trimmed.startsWith('> ')) {
        const quoteText = trimmed.split('\n').map((l) => l.replace(/^>\s?/, '')).join('<br />');
        return `<blockquote class="border-l-2 border-celadon pl-5 py-1 text-sm sm:text-base text-stone italic leading-[1.9]">${(await formatInlineMd(quoteText)).replace(/&lt;br \/&gt;/g, '<br />')}</blockquote>`;
      }
      if (trimmed.split('\n').every((l) => /^[-*]\s+/.test(l.trim()))) {
        const items = await Promise.all(
          trimmed.split('\n').map(async (l) => `<li>${await formatInlineMd(l.trim().replace(/^[-*]\s+/, ''))}</li>`)
        );
        return `<ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-stone leading-[1.9]">${items.join('')}</ul>`;
      }
      return `<p class="text-sm sm:text-base text-stone leading-[2]">${(await formatInlineMd(trimmed)).replace(/\n/g, '<br />')}</p>`;
    })
  );
  return parts.join('\n');
}

export function renderEditorialSections(sections: any[]): string {
  return sections
    .map((sec) => {
      if (!sec || !sec.type) return '';
      if (sec.type === 'prose') {
        const list = Array.isArray(sec.paragraphs)
          ? sec.paragraphs
          : String(sec.content || '').split(/\n\s*\n/).filter(Boolean);
        return `
          <div class="article-prose space-y-6">
            ${list.map((p: string, idx: number) => `<p class="${sec.dropCap && idx === 0 ? 'lead-drop' : ''}">${p}</p>`).join('')}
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
        const src = escapeHtml(sec.optimizedSrc || `${BASE}/${String(sec.src || '').replace(/^\.\//, '').replace(/^\/+/, '')}`);
        const srcset = sec.optimizedSrcSet ? ` srcset="${escapeHtml(sec.optimizedSrcSet)}" sizes="(min-width: 768px) 720px, 94vw"` : '';
        return `
          <figure class="my-12 space-y-3">
            <div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline">
              <img src="${src}"${srcset} alt="${escapeHtml(sec.alt || sec.caption || '')}" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.caption || '')}</figcaption>
          </figure>
        `;
      }
      if (sec.type === 'figureWide') {
        const src = escapeHtml(sec.optimizedSrc || `${BASE}/${String(sec.src || '').replace(/^\.\//, '').replace(/^\/+/, '')}`);
        const srcset = sec.optimizedSrcSet ? ` srcset="${escapeHtml(sec.optimizedSrcSet)}" sizes="(min-width: 768px) 800px, 94vw"` : '';
        return `
          <figure class="my-14 sm:-mx-10 space-y-3">
            <div class="aspect-[16/9] bg-plasterDeep overflow-hidden border border-hairline">
              <img src="${src}"${srcset} alt="${escapeHtml(sec.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed px-1">${escapeHtml(sec.caption || '')}</figcaption>
          </figure>
        `;
      }
      if (sec.type === 'diptych') {
        const leftSrc = escapeHtml(sec.left?.optimizedSrc || '');
        const leftSrcSet = sec.left?.optimizedSrcSet ? ` srcset="${escapeHtml(sec.left.optimizedSrcSet)}" sizes="(min-width: 768px) 360px, 94vw"` : '';
        const rightSrc = escapeHtml(sec.right?.optimizedSrc || '');
        const rightSrcSet = sec.right?.optimizedSrcSet ? ` srcset="${escapeHtml(sec.right.optimizedSrcSet)}" sizes="(min-width: 768px) 360px, 94vw"` : '';
        return `
          <div class="my-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <figure class="space-y-2.5">
              <div class="aspect-[4/3] bg-plasterDeep overflow-hidden border border-hairline">
                <img src="${leftSrc}"${leftSrcSet} alt="${escapeHtml(sec.left?.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
              </div>
              <figcaption class="text-xs text-stoneLight tracking-[0.08em] leading-relaxed">${escapeHtml(sec.left?.caption || '')}</figcaption>
            </figure>
            <figure class="space-y-2.5">
              <div class="aspect-[4/3] bg-plasterDeep overflow-hidden border border-hairline">
                <img src="${rightSrc}"${rightSrcSet} alt="${escapeHtml(sec.right?.alt || '')}" loading="lazy" class="w-full h-full object-cover" />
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
              ${(sec.milestones || []).map((m: any) => `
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
          const itemsHtml = sec.items
            .map((item: any, idx: number) => `
              ${idx > 0 ? '<div class="w-16 h-px bg-hairline"></div>' : ''}
              <div class="space-y-2">
                <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span class="font-editorial text-lg ${idx % 2 === 0 ? 'text-clay' : 'text-celadon'} font-medium">${escapeHtml(item.label || '')}</span>
                </div>
                <p class="text-sm text-stone leading-[2]">${escapeHtml(item.detail || '')}</p>
              </div>
            `)
            .join('');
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
    })
    .join('');
}
