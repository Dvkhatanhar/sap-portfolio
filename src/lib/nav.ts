import { portfolioData } from '../data/portfolio';
import { recognition } from '../data/recognition';

/** Site navigation: portfolioData.nav plus the Awards & Certifications entry, inserted after "Impact". */
export const navItems: { id: string; label: string }[] = (() => {
  const base = portfolioData.nav.filter((n) => n.id !== recognition.nav.id);
  const at = base.findIndex((n) => n.id === recognition.nav.after);
  const entry = { id: recognition.nav.id, label: recognition.nav.label };
  return at === -1 ? [...base, entry] : [...base.slice(0, at + 1), entry, ...base.slice(at + 1)];
})();
