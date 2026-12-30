'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FaqEntry {
  id: string;
  category: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqEntry[];
  categories?: { value: string; label: string }[];
  allLabel?: string;
}

/** Accordion FAQ dengan filter kategori opsional. */
export function FaqAccordion({ items, categories, allLabel }: FaqAccordionProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const showFilter = Boolean(categories && categories.length > 1);
  const visible = activeCategory === 'all' ? items : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {showFilter && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="FAQ categories">
          {[{ value: 'all', label: allLabel ?? 'All' }, ...(categories ?? []).filter((c) => c.value !== 'all')].map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveCategory(cat.value)}
              aria-pressed={activeCategory === cat.value}
              className={cn(
                'cursor-pointer border px-4 py-2 text-[0.68rem] font-semibold tracking-[0.16em] uppercase transition-colors',
                activeCategory === cat.value
                  ? 'border-forest bg-forest text-ivory'
                  : 'border-forest/15 text-forest/70 hover:border-forest/40 hover:text-forest',
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="border-t border-forest/10">
        {visible.map((item) => (
          <details key={item.id} name="faq" className="group border-b border-forest/10">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
              <span className="font-display text-[1.35rem] leading-snug font-medium text-forest sm:text-[1.45rem]">
                {item.question}
              </span>
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest transition-all duration-300 group-open:rotate-45 group-open:border-brass group-open:bg-brass group-open:text-white">
                <Plus className="size-4" aria-hidden />
              </span>
            </summary>
            <div className="pr-10 pb-6 text-[0.92rem] leading-relaxed text-muted">{item.answer}</div>
          </details>
        ))}
      </div>
    </div>
  );
}
