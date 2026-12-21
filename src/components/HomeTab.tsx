import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PortfolioData, TabId } from '../types/portfolio.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface HomeTabProps {
  data: PortfolioData;
  onNavigate: (tab: TabId) => void;
}

export function HomeTab({ data, onNavigate }: HomeTabProps) {
  const { profile, work, education, timeline } = data;
  const featuredWork = work.filter((w) => w.featured).slice(0, 3);
  const recentMilestones = timeline.slice(0, 3);
  const primaryDegree = education[0];

  const hasHeroContent = Boolean(
    profile.role || profile.headline || profile.lead || profile.heroImageUrl,
  );
  const hasAnyContent =
    hasHeroContent ||
    profile.metrics.length > 0 ||
    featuredWork.length > 0 ||
    Boolean(primaryDegree) ||
    recentMilestones.length > 0;

  if (!hasAnyContent) {
    return <div className="min-h-[55vh]" aria-label="Home" />;
  }

  return (
    <div className="space-y-16">
      {hasHeroContent && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-4 mb-6">
                {profile.avatarUrl && (
                  <div className="w-14 h-14 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100 shrink-0">
                    <ResilientImage
                      src={profile.avatarUrl}
                      alt={`${profile.name} portrait avatar`}
                      fallbackTitle={profile.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}
                <div>
                  <p className="font-serif text-xl font-semibold text-zinc-950 leading-tight">
                    {profile.name}
                  </p>
                  {profile.role && (
                    <p className="font-mono text-xs text-blue-600 tracking-wide mt-0.5">
                      {profile.role}
                    </p>
                  )}
                </div>
              </div>

              {profile.headline && (
                <h1 className="font-serif text-[clamp(2.15rem,3.8vw,3.25rem)] leading-[1.09] tracking-tight text-zinc-950 mb-5">
                  {profile.headline}
                </h1>
              )}
              {profile.lead && (
                <p className="text-base leading-relaxed text-zinc-600 max-w-2xl mb-8">
                  {profile.lead}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {work.length > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-zinc-950 rounded-lg hover:bg-blue-600 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <a
                href={`https://github.com/${profile.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0"
              >
                <span>@{profile.githubUsername}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {profile.heroImageUrl && (
            <div className="lg:col-span-5">
              <div className="h-full min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <ResilientImage
                  src={profile.heroImageUrl}
                  alt={`Portrait of ${profile.name}`}
                  fallbackTitle={profile.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
