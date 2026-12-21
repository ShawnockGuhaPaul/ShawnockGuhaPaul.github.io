import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioData, TimelineCategory } from '../types/portfolio.ts';

interface TimelineTabProps {
  data: PortfolioData;
}

const TIMELINE_FILTERS: TimelineCategory[] = [
  'All',
  'Engineering',
  'Education',
  'Milestone',
];

export function TimelineTab({ data }: TimelineTabProps) {
  const [filter, setFilter] = useState<TimelineCategory>('All');

  const items = useMemo(() => {
    if (filter === 'All') return data.timeline;
    return data.timeline.filter((item) => item.category === filter);
  }, [data.timeline, filter]);

  if (data.timeline.length === 0) {
    return <div className="min-h-[55vh]" aria-label="Timeline" />;
  }

  return (
    <div className="space-y-12">
      <section className="space-y-6 border-b border-zinc-200 pb-8">
        <div>
          <p className="font-mono text-xs text-blue-600 mb-2">Chronological Archive</p>
          <h1 className="font-serif text-3xl sm:text-4xl tracking-tight text-zinc-950">
            Engineering &amp; Academic Timeline
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter timeline events"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-xl"
        >
          {TIMELINE_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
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

      <section aria-label="Milestone Chronology" className="space-y-6">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="font-mono tabular-nums text-sm font-medium text-blue-600">
                {item.dateLabel}
              </p>
              <p className="text-xs font-mono text-zinc-500 mt-1">
                {item.category} · {item.year}
              </p>
            </div>

            <div className="md:col-span-9 space-y-2.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-zinc-950">
                    {item.title}
                  </h2>
                  <p className="text-xs font-medium text-zinc-500 mt-0.5">
                    {item.organization}
                  </p>
                </div>

                {item.repoLink && (
                  <a
                    href={item.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 hover:text-blue-600 whitespace-nowrap shrink-0"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <p className="text-sm text-zinc-600 leading-relaxed max-w-3xl">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
