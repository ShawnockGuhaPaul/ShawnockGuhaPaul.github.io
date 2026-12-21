import type { PortfolioData } from '../types/portfolio.ts';

interface AboutTabProps {
  data: PortfolioData;
}

export function AboutTab({ data }: AboutTabProps) {
  const { profile, about } = data;
  const hasContent =
    Boolean(about.intro) ||
    about.story.length > 0 ||
    about.disciplines.length > 0 ||
    about.principles.length > 0;

  if (!hasContent) {
    return <div className="min-h-[55vh]" aria-label="About" />;
  }

  return (
    <div className="space-y-16">
      {(about.intro || about.story.length > 0) && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-zinc-200 pb-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-blue-600 mb-3">Biography &amp; Craft</p>
            <h1 className="font-serif text-3xl sm:text-4xl tracking-tight text-zinc-950 leading-tight mb-4">
              About {profile.name}
            </h1>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {about.intro && (
              <p className="font-serif text-xl sm:text-2xl text-zinc-900 leading-snug">
                {about.intro}
              </p>
            )}
            {about.story.map((paragraph, index) => (
              <p key={index} className="text-[15px] leading-relaxed text-zinc-600 max-w-2xl">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
