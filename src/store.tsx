import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  Achievement,
  Certification,
  Education,
  Experience,
  Language,
  PersonalInfo,
  Project,
  Reference,
  ResumeData,
  ThemeId,
} from './types';
import { defaultResume, uid } from './data';

type Action =
  | { type: 'set'; partial: Partial<ResumeData> }
  | { type: 'setPersonal'; partial: Partial<PersonalInfo> }
  | { type: 'setSummary'; value: string }
  | { type: 'setTheme'; value: ThemeId }
  | { type: 'setAccent'; value: string }
  // experience
  | { type: 'addExperience' }
  | { type: 'updateExperience'; id: string; partial: Partial<Experience> }
  | { type: 'removeExperience'; id: string }
  // education
  | { type: 'addEducation' }
  | { type: 'updateEducation'; id: string; partial: Partial<Education> }
  | { type: 'removeEducation'; id: string }
  // projects
  | { type: 'addProject' }
  | { type: 'updateProject'; id: string; partial: Partial<Project> }
  | { type: 'removeProject'; id: string }
  // certifications
  | { type: 'addCertification' }
  | { type: 'updateCertification'; id: string; partial: Partial<Certification> }
  | { type: 'removeCertification'; id: string }
  // achievements
  | { type: 'addAchievement' }
  | { type: 'updateAchievement'; id: string; value: string }
  | { type: 'removeAchievement'; id: string }
  // languages
  | { type: 'addLanguage' }
  | { type: 'updateLanguage'; id: string; partial: Partial<Language> }
  | { type: 'removeLanguage'; id: string }
  // references
  | { type: 'addReference' }
  | { type: 'updateReference'; id: string; partial: Partial<Reference> }
  | { type: 'removeReference'; id: string }
  // array setters (skills)
  | { type: 'setSkills'; value: string[] };

function reducer(state: ResumeData, action: Action): ResumeData {
  switch (action.type) {
    case 'set':
      return { ...state, ...action.partial };
    case 'setPersonal':
      return { ...state, personal: { ...state.personal, ...action.partial } };
    case 'setSummary':
      return { ...state, summary: action.value };
    case 'setTheme':
      return { ...state, theme: action.value };
    case 'setAccent':
      return { ...state, accent: action.value };
    case 'addExperience':
      return {
        ...state,
        experience: [
          ...state.experience,
          { id: uid(), role: '', company: '', location: '', start: '', end: '', bullets: [''] },
        ],
      };
    case 'updateExperience':
      return {
        ...state,
        experience: state.experience.map((e) =>
          e.id === action.id ? { ...e, ...action.partial } : e,
        ),
      };
    case 'removeExperience':
      return { ...state, experience: state.experience.filter((e) => e.id !== action.id) };
    case 'addEducation':
      return {
        ...state,
        education: [
          ...state.education,
          { id: uid(), school: '', degree: '', field: '', location: '', start: '', end: '', gpa: '' },
        ],
      };
    case 'updateEducation':
      return {
        ...state,
        education: state.education.map((e) =>
          e.id === action.id ? { ...e, ...action.partial } : e,
        ),
      };
    case 'removeEducation':
      return { ...state, education: state.education.filter((e) => e.id !== action.id) };
    case 'addProject':
      return {
        ...state,
        projects: [
          ...state.projects,
          { id: uid(), name: '', link: '', description: '', tech: [] },
        ],
      };
    case 'updateProject':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.id ? { ...p, ...action.partial } : p,
        ),
      };
    case 'removeProject':
      return { ...state, projects: state.projects.filter((p) => p.id !== action.id) };
    case 'addCertification':
      return {
        ...state,
        certifications: [
          ...state.certifications,
          { id: uid(), name: '', issuer: '', date: '', link: '' },
        ],
      };
    case 'updateCertification':
      return {
        ...state,
        certifications: state.certifications.map((c) =>
          c.id === action.id ? { ...c, ...action.partial } : c,
        ),
      };
    case 'removeCertification':
      return { ...state, certifications: state.certifications.filter((c) => c.id !== action.id) };
    case 'addAchievement':
      return {
        ...state,
        achievements: [...state.achievements, { id: uid(), text: '' }],
      };
    case 'updateAchievement':
      return {
        ...state,
        achievements: state.achievements.map((a) =>
          a.id === action.id ? { ...a, text: action.value } : a,
        ),
      };
    case 'removeAchievement':
      return { ...state, achievements: state.achievements.filter((a) => a.id !== action.id) };
    case 'addLanguage':
      return {
        ...state,
        languages: [...state.languages, { id: uid(), name: '', level: 'Conversational' }],
      };
    case 'updateLanguage':
      return {
        ...state,
        languages: state.languages.map((l) =>
          l.id === action.id ? { ...l, ...action.partial } : l,
        ),
      };
    case 'removeLanguage':
      return { ...state, languages: state.languages.filter((l) => l.id !== action.id) };
    case 'addReference':
      return {
        ...state,
        references: [
          ...state.references,
          { id: uid(), name: '', role: '', company: '', email: '', phone: '' },
        ],
      };
    case 'updateReference':
      return {
        ...state,
        references: state.references.map((r) =>
          r.id === action.id ? { ...r, ...action.partial } : r,
        ),
      };
    case 'removeReference':
      return { ...state, references: state.references.filter((r) => r.id !== action.id) };
    case 'setSkills':
      return { ...state, skills: action.value };
    default:
      return state;
  }
}

type Store = {
  resume: ResumeData;
  dispatch: React.Dispatch<Action>;
  active: string;
  setActive: (id: string) => void;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
  saveState: 'idle' | 'saving' | 'saved';
};

const Ctx = createContext<Store | null>(null);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, dispatch] = useReducer(reducer, defaultResume);
  const [active, setActive] = useState('personal');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const saveTimer = useRef<number | null>(null);
  const lastSavedRef = useRef<string | null>(null);

  // Auto-save indicator
  useEffect(() => {
    const json = JSON.stringify(resume);
    if (lastSavedRef.current === null) {
      // First run — record baseline without flashing the "saving…" state.
      lastSavedRef.current = json;
      return;
    }
    if (json !== lastSavedRef.current) {
      setSaveState('saving');
      lastSavedRef.current = json;
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(() => setSaveState('saved'), 600);
    }
  }, [resume]);

  const value = useMemo<Store>(
    () => ({ resume, dispatch, active, setActive, scrollContainerRef, saveState }),
    [resume, active, saveState],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useResume() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}

// Helper: hook to scroll the form container to a section by id
export function useScrollSpy() {
  const { active, setActive, scrollContainerRef } = useResume();
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const handler = () => {
      const sectionIds = Array.from(
        container.querySelectorAll<HTMLElement>('[data-section]'),
      ).map((el) => el.getAttribute('data-section') ?? '');
      if (sectionIds.length === 0) return;

      // Reached the bottom — force the last section to be active, otherwise
      // short trailing sections can never cross the threshold.
      const atBottom =
        container.scrollTop + container.clientHeight >= container.scrollHeight - 4;
      if (atBottom) {
        setActive(sectionIds[sectionIds.length - 1]);
        return;
      }

      const cRect = container.getBoundingClientRect();
      const threshold = cRect.top + 140;
      let currentId = sectionIds[0];
      for (const id of sectionIds) {
        const el = container.querySelector<HTMLElement>(`[data-section="${id}"]`);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= threshold) currentId = id;
      }
      setActive(currentId);
    };
    handler();
    container.addEventListener('scroll', handler, { passive: true });
    return () => container.removeEventListener('scroll', handler);
  }, [scrollContainerRef, setActive]);
  return active;
}
