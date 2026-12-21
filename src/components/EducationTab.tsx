import { GraduationCap, Award } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio.ts';

interface EducationTabProps {
  data: PortfolioData;
}

export function EducationTab({ data }: EducationTabProps) {
  const { education, certifications } = data;

  if (education.length === 0 && certifications.length === 0) {
    return <div className="min-h-[55vh]" aria-label="Education" />;
  }

  return (
    <div className="space-y-16">
      <section className="border-b border-zinc-200 pb-8">
        <p className="font-mono text-xs text-blue-600 mb-2">Academic Record</p>
        <h1 className="font-serif text-3xl sm:text-4xl tracking-tight text-zinc-950">
          Education &amp; Credentials
        </h1>
      </section>

      {education.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-zinc-950">
            <GraduationCap className="w-5 h-5 text-blue-600" strokeWidth={1.75} />
            <h2 className="font-serif text-2xl">Academic &amp; Research Track</h2>
          </div>

          <div className="space-y-6">
            {education.map((edu) => (
              <article
                key={edu.id}
                className="rounded-2xl border border-zinc-200 bg-white p-7 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-4 space-y-1.5">
                    <p className="font-mono tabular-nums text-xs text-blue-600">
                      {edu.period}
                    </p>
                    <p className="text-xs font-mono text-zinc-500">{edu.location}</p>
                    <p className="text-sm font-medium text-zinc-900 pt-2">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-zinc-950 mb-1.5">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-zinc-600">{edu.focus}</p>
                    </div>

                    {edu.highlights.length > 0 && (
                      <ul className="space-y-2 text-sm text-zinc-600 list-disc pl-5">
                        {edu.highlights.map((highlight, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}

                    {edu.coursework && (
                      <div className="pt-3 border-t border-zinc-100 text-xs font-mono text-zinc-500">
                        Coursework: {edu.coursework}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {certifications.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-zinc-950">
            <Award className="w-5 h-5 text-blue-600" strokeWidth={1.75} />
            <h2 className="font-serif text-2xl">Certifications &amp; Specializations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="rounded-2xl border border-zinc-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-2">
                    <span>{cert.issuer}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{cert.year}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-zinc-950 mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {cert.credentialNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
