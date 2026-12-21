import { Heart, Users } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface FamilyTabProps {
  data: PortfolioData;
}

export function FamilyTab({ data }: FamilyTabProps) {
  const { family } = data;
  const hasContent =
    Boolean(family.heading) ||
    Boolean(family.intro) ||
    Boolean(family.story) ||
    Boolean(family.coverImageUrl) ||
    family.members.length > 0 ||
    family.values.length > 0;

  if (!hasContent) {
    return <div className="min-h-[55vh]" aria-label="Family" />;
  }

  return (
    <div className="space-y-16">
      {(family.heading || family.intro || family.story || family.coverImageUrl) && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-b border-zinc-200 pb-12">
          <div className="lg:col-span-6 flex flex-col justify-center py-1">
            {family.heading && (
              <h1 className="font-serif text-3xl sm:text-4xl tracking-tight text-zinc-950 mb-4">
                {family.heading}
              </h1>
            )}
            {family.intro && (
              <p className="font-serif text-xl text-zinc-900 leading-snug mb-5">
                {family.intro}
              </p>
            )}
            {family.story && (
              <p className="text-[15px] leading-relaxed text-zinc-600 max-w-xl">
                {family.story}
              </p>
            )}
          </div>

          {family.coverImageUrl && (
            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <ResilientImage
                  src={family.coverImageUrl}
                  alt={family.heading || 'Family'}
                  fallbackTitle={family.heading || 'Family'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </section>
      )}

      {family.members.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-zinc-950">
            <Users className="w-5 h-5 text-blue-600" strokeWidth={1.75} />
            <h2 className="font-serif text-2xl sm:text-3xl">Family Circle</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {family.members.map((member) => (
              <article
                key={member.id}
                className="rounded-2xl border border-zinc-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  {member.photoUrl && (
                    <div className="w-16 h-16 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100 mb-4">
                      <ResilientImage
                        src={member.photoUrl}
                        alt={member.name}
                        fallbackTitle={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <p className="font-mono text-xs text-blue-600 mb-1.5">
                    {member.relation}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-zinc-950 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-zinc-500 mb-3">
                    {member.roleOrBackground}
                  </p>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {member.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {family.values.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-zinc-950">
            <Heart className="w-5 h-5 text-blue-600" strokeWidth={1.75} />
            <h2 className="font-serif text-2xl sm:text-3xl">Shared Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {family.values.map((val) => (
              <article
                key={val.index}
                className="rounded-2xl border border-zinc-200 bg-white p-6"
              >
                <p className="font-mono text-sm text-blue-600 mb-3 tabular-nums">
                  {val.index}
                </p>
                <h3 className="text-base font-semibold text-zinc-950 mb-2">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
