import {
  Award,
  Briefcase,
  Code2,
  FileText,
  GraduationCap,
  Globe,
  Sparkles,
  Trophy,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { SECTIONS } from '../data';
import { useResume } from '../store';

const ICONS: Record<string, LucideIcon> = {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Code2,
  Sparkles,
  Award,
  Trophy,
  Globe,
  Users,
};

export function NavRail() {
  const { active, setActive, scrollContainerRef } = useResume();
  return (
    <aside className="hidden md:flex md:flex-col w-[220px] flex-shrink-0 px-3 py-5 border-r border-slate-200 bg-white">
      <div className="px-2 mb-3 text-[11px] uppercase tracking-wider text-slate-500 font-medium">
        Sections
      </div>
      <nav className="flex-1 overflow-y-auto pr-1 -mr-1 space-y-0.5">
        {SECTIONS.map((s, i) => {
          const Icon = ICONS[s.icon];
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActive(s.id);
                const el = document.querySelector(`[data-section="${s.id}"]`);
                if (el && scrollContainerRef.current) {
                  (el as HTMLElement).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }
              }}
              className={`nav-item w-full text-left ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              <span className="text-sm flex-1">{s.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                  isActive ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
