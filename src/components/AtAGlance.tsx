import { Award, BadgeCheck, Boxes, Briefcase, Clock, GraduationCap, MapPin, Server, type LucideIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { recognition } from '../data/recognition';
import { totalSpan } from '../lib/dates';

/** Recruiter snapshot: the facts a screener looks for in the first few seconds, all derived from the data files. */
export default function AtAGlance() {
  const { profile, experience, education } = portfolioData;
  const current = experience.find((r) => r.current) ?? experience[0];
  const degree = education[0];
  const cert = recognition.featuredCertifications[0];
  const award = recognition.awards[0];

  const facts: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
    { icon: Briefcase, label: 'Current role', value: `${current.title}, ${current.company}` },
    { icon: Clock, label: 'SAP experience', value: `${totalSpan(experience)} · Big 4` },
    { icon: Boxes, label: 'Core module', value: 'SAP SD · Order-to-Cash' },
    { icon: Server, label: 'Platform', value: 'SAP S/4HANA · Greenfield' },
    ...(cert ? [{ icon: BadgeCheck, label: 'Certification', value: cert.title.replace(/^SAP Certified\s*[–-]\s*/, 'SAP ') , href: '#recognition' }] : []),
    ...(award ? [{ icon: Award, label: 'Recognition', value: `${award.title.replace(/^.*?[–-]\s*/, '')}, ${award.issuer.replace(/\s+India$/, '')} · ${award.date.split(' ').pop()}`, href: '#recognition' }] : []),
    ...(degree ? [{ icon: GraduationCap, label: 'Education', value: `B.E. Computer Engg · ${degree.end.split(' ').pop()}` }] : []),
    { icon: MapPin, label: 'Location', value: profile.location.replace(/,\s*India$/, '') },
  ];

  return (
    <section aria-label="At a glance" className="glass p-4 sm:p-6">
      <p className="eyebrow mb-4">At a glance</p>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="min-w-0">
            <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <f.icon className="h-3.5 w-3.5 text-sapphire-500" aria-hidden /> {f.label}
            </dt>
            <dd className="mt-1 text-sm font-semibold leading-snug text-slate-900 dark:text-white">
              {f.href ? (
                <a href={f.href} className="rounded underline decoration-sapphire-500/40 underline-offset-4 transition hover:text-sapphire-600 hover:decoration-sapphire-500 dark:hover:text-cyan-300">
                  {f.value}
                </a>
              ) : (
                f.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
