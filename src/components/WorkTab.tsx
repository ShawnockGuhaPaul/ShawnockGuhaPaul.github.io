import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioData, WorkCategory } from '../types/portfolio.ts';

interface WorkTabProps {
  data: PortfolioData;
}

const CATEGORIES: WorkCategory[] = [
  'All',
  'Systems & Embedded',
  'Mobile & Apps',
  'Web & Full-Stack',
  'ML & Research',
];

export function WorkTab({ data }: WorkTabProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return data.work;
    return data.work.filter((w) => w.category === activeCategory);
  }, [data.work, activeCategory]);

  if (data.work.length === 0) {
    return <div className="min-h-[55vh]" aria-label="Work" />;
  }

  return (
    <div className="space-y-12">
      <section className="space-y-6 border-b border-zinc-200 pb-8">
        <div>
          <p className="font-mono text-xs text-blue-600 mb-2">Engineering Archive</p>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight text-zinc-950">
            Selected Work &amp; Repositories
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-xl"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-zinc-200 bg-white p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.year}</span>
                </div>
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-blue-600 whitespace-nowrap shrink-0"
                >
                  <span>Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <h2 className="font-serif text-xl font-semibold text-zinc-950 mb-1">
                {item.title}
              </h2>
              <p className="text-xs text-zinc-500 mb-3">{item.subtitle}</p>
              <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                {item.summary}
              </p>
            </div>

            <div className="pt-3 border-t border-zinc-100 text-xs font-mono text-zinc-500 truncate">
              {item.stack}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
