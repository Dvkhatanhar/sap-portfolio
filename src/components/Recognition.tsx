import { useRef, type PointerEvent, type ReactNode } from 'react';
import { Award, BadgeCheck, Building2, CalendarCheck, ExternalLink, GraduationCap, Sparkles, Star, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { recognition } from '../data/recognition';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "Nov 2026" → Date (1st of that month), or null if it can't be read. */
function parseMonth(s?: string) {
  const m = s?.trim().toLowerCase().match(/^([a-z]{3})[a-z]*\s+(\d{4})$/);
  if (!m) return null;
  const month = MONTHS.indexOf(m[1]);
  return month === -1 ? null : new Date(Number(m[2]), month, 1);
}

/** Card that tilts slightly towards the pointer (mouse only, and not with reduced motion). */
function TiltCard({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={reset} className={`transition-transform duration-200 ease-out ${className}`}>
      {children}
    </div>
  );
}

export default function Recognition() {
  const { awards, featuredCertifications, additionalBadges, defaultBadgeIssuer } = recognition;
  const badges = [
    ...portfolioData.certifications.map((c) => ({ name: c.name, issuer: c.issuer || defaultBadgeIssuer })),
    ...additionalBadges,
  ];

  return (
    <section id="recognition" className="relative py-14 sm:py-24" aria-label="Awards and Certifications">
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-gold-400/10 blur-[110px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="04 · Awards & Certifications" title="Recognised for delivery, certified for what’s next">
          Firm-level recognition from Deloitte and SAP certification in Joule Studio, alongside the skill badges earned on
          the job.
        </SectionHeading>

        <div className="grid gap-5 lg:grid-cols-2">
          {awards.map((a) => (
            <Reveal key={a.title}>
              <TiltCard className="h-full">
                <article className="glass group relative h-full overflow-hidden border-gold-400/40 p-6 sm:p-8 dark:border-gold-400/30">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-400/25 blur-3xl transition-transform duration-700 group-hover:scale-125" aria-hidden />
                  {/* Light sweep on hover */}
                  <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100" aria-hidden />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-obsidian-950 shadow-lg shadow-gold-500/30">
                      <Trophy className="h-7 w-7" aria-hidden />
                      <Sparkles className="absolute -right-2 -top-2 h-4 w-4 animate-pulse text-gold-400" aria-hidden />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-600 dark:text-gold-300">
                      <Star className="h-3 w-3 fill-current" aria-hidden /> Award
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-2xl font-bold leading-tight text-slate-900 sm:text-3xl dark:text-white">{a.title}</h3>
                  <p className="relative mt-1 text-sm font-medium text-gold-600 dark:text-gold-300">{a.subtitle}</p>
                  <p className="relative mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4" aria-hidden />{a.issuer}</span>
                    <span className="inline-flex items-center gap-1.5"><CalendarCheck className="h-4 w-4" aria-hidden />{a.date}</span>
                  </p>
                  <p className="relative mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">{a.description}</p>
                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {a.tags.map((t) => (
                      <li key={t} className="rounded-full border border-gold-400/40 px-2.5 py-1 font-mono text-[11px] text-gold-700 dark:text-gold-300">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}

          {featuredCertifications.map((c, i) => {
            const issued = parseMonth(c.issued);
            const expires = parseMonth(c.expires);
            const now = Date.now();
            const pct =
              issued && expires ? Math.min(100, Math.max(0, ((expires.getTime() - now) / (expires.getTime() - issued.getTime())) * 100)) : null;
            const monthsLeft = expires ? Math.max(0, Math.round((expires.getTime() - now) / (30.44 * 864e5))) : null;
            return (
              <Reveal key={c.title} delay={120 + i * 80}>
                <TiltCard className="h-full">
                  <article className="glass group relative h-full overflow-hidden border-sapphire-500/40 p-6 sm:p-8">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sapphire-500/25 blur-3xl transition-transform duration-700 group-hover:scale-125" aria-hidden />

                    <div className="relative flex items-start justify-between gap-4">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sapphire-600 to-cyan-400 text-white shadow-lg shadow-sapphire-600/30">
                        <BadgeCheck className="h-7 w-7" aria-hidden />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sapphire-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sapphire-700 dark:text-cyan-300">
                        <Sparkles className="h-3 w-3" aria-hidden /> {c.issuer} Certified
                      </span>
                    </div>

                    <h3 className="relative mt-5 font-display text-2xl font-bold leading-tight text-slate-900 sm:text-3xl dark:text-white">{c.title}</h3>
                    <p className="relative mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">{c.description}</p>

                    <ul className="relative mt-4 flex flex-wrap gap-2">
                      {c.skills.map((s) => (
                        <li key={s} className="rounded-full border border-sapphire-500/30 px-2.5 py-1 font-mono text-[11px] text-sapphire-700 dark:text-sapphire-300">
                          {s}
                        </li>
                      ))}
                    </ul>

                    {pct !== null && (
                      <div className="relative mt-6">
                        <div className="flex justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          <span>Issued {c.issued}</span>
                          <span>{monthsLeft ? `${monthsLeft} mo left` : 'Renewal due'} · expires {c.expires}</span>
                        </div>
                        <div
                          className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10"
                          role="progressbar"
                          aria-label="Certification validity remaining"
                          aria-valuenow={Math.round(pct)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div className="h-full rounded-full bg-gradient-to-r from-sapphire-500 to-cyan-400" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    )}

                    {c.credentialUrl && (
                      <a
                        href={c.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary relative mt-6 w-full sm:w-auto"
                        aria-label={`Verify the ${c.title} credential on Credly (opens in new tab)`}
                      >
                        Verify credential <ExternalLink className="h-4 w-4" aria-hidden />
                      </a>
                    )}
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-5 glass p-5 sm:p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-gold-500" aria-hidden /> Skill badges & training
            </h3>
            <ul
              className={`mt-4 grid gap-2 sm:gap-3 ${
                // Fit the row to the number of badges so there are no empty slots.
                badges.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : badges.length % 2 === 0 && badges.length < 4 ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {badges.map((b) => (
                <li
                  key={b.name}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white/60 p-3 transition hover:-translate-y-0.5 hover:border-gold-400/60 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold-400/15 text-gold-600 transition group-hover:rotate-6 dark:text-gold-300">
                    {/training|embark/i.test(b.name) ? <GraduationCap className="h-4 w-4" aria-hidden /> : <BadgeCheck className="h-4 w-4" aria-hidden />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold leading-snug text-slate-800 sm:text-sm dark:text-slate-100">{b.name}</span>
                    <span className="block text-[11px] leading-snug text-slate-500 dark:text-slate-400">{b.issuer}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
