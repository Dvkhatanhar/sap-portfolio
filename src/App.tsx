import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { portfolioData } from './data/portfolio';
import { navItems } from './lib/nav';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Engagements from './components/Engagements';
import Timeline from './components/Timeline';
import Impact from './components/Impact';
import Recognition from './components/Recognition';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Toast from './components/Toast';
import ScrollExtras from './components/ScrollExtras';

export default function App() {
  const { theme, toggle } = useTheme();
  const sectionIds = useMemo(() => navItems.map((n) => n.id), []);
  const active = useActiveSection(sectionIds);

  // Shared cross-highlight state: selecting a skill anywhere highlights matching roles and engagements everywhere.
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>();
  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  // Cursor spotlight on glass cards: feed the pointer position to the card under it as CSS variables.
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    let last: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.('.glass') as HTMLElement | null;
      if (last && last !== card) {
        last.style.removeProperty('--mx');
        last.style.removeProperty('--my');
      }
      last = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Always print in light mode: dark text on white paper, whatever theme the visitor uses.
  useEffect(() => {
    let wasDark = false;
    const before = () => {
      wasDark = document.documentElement.classList.contains('dark');
      document.documentElement.classList.remove('dark');
    };
    const after = () => {
      if (wasDark) document.documentElement.classList.add('dark');
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  const copyEmail = useCallback(async () => {
    const email = portfolioData.profile.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for browsers/contexts without the async clipboard API.
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(`Email copied: ${email}`);
  }, [showToast]);

  return (
    <>
      <a href="#engagements" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-sapphire-600 focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />
      <ScrollExtras />
      <main>
        <Hero onCopyEmail={copyEmail} />
        <Engagements activeSkill={activeSkill} onClearSkill={() => setActiveSkill(null)} />
        <Timeline />
        <Impact />
        <Recognition />
        <Skills activeSkill={activeSkill} onSelectSkill={setActiveSkill} />
        <Education />
        <Contact onCopyEmail={copyEmail} />
      </main>
      <footer className="border-t border-slate-200 py-8 dark:border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {portfolioData.profile.name} · {portfolioData.profile.positioning}</p>
          <p className="font-mono">
            Last updated {new Date(__BUILD_DATE__).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
          </p>
        </div>
      </footer>
      <Toast message={toast} />
    </>
  );
}
