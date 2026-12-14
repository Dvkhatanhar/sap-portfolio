import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-14 sm:py-24" aria-label="Education">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="06 · Education" title="Engineering foundation" />

        <div className="grid gap-5">
          {education.map((ed) => (
            <Reveal key={ed.degree}>
              <article className="glass glass-hover relative overflow-hidden p-5 sm:p-7">
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-sapphire-500/15 blur-3xl" aria-hidden />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sapphire-600 to-cyan-400 text-white sm:h-16 sm:w-16">
                    <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-slate-900 sm:text-2xl dark:text-white">{ed.degree}</h3>
                    <p className="mt-1 text-base font-medium text-sapphire-700 dark:text-cyan-300">{ed.institution}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden />{ed.location}</span>
                      <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden />{ed.start} – {ed.end}</span>
                    </div>
                  </div>
                  <p className="inline-flex self-start rounded-full bg-gold-400/15 px-3 py-1 font-mono text-xs text-gold-600 sm:self-center dark:text-gold-300">
                    Graduated {ed.end.split(' ').pop()}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
