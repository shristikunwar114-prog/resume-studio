import { useResume } from '../store';
import {
  AchievementsSection,
  CertificationsSection,
  EducationSection,
  ExperienceSection,
  FORM_SECTIONS,
  LanguagesSection,
  PersonalSection,
  ProjectsSection,
  ReferencesSection,
  SkillsSection,
  SummarySection,
} from './form';

const COMPONENTS: Record<
  (typeof FORM_SECTIONS)[number],
  (props: { id: string; index: number }) => React.JSX.Element
> = {
  personal: PersonalSection,
  summary: SummarySection,
  experience: ExperienceSection,
  education: EducationSection,
  projects: ProjectsSection,
  skills: SkillsSection,
  certifications: CertificationsSection,
  achievements: AchievementsSection,
  languages: LanguagesSection,
  references: ReferencesSection,
};

export function FormPanel() {
  const { scrollContainerRef } = useResume();
  return (
    <main
      ref={scrollContainerRef}
      className="flex-1 min-w-0 overflow-y-auto px-6 md:px-10 py-8 md:py-10 relative"
    >
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 md:mb-10">
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
            Build your resume
          </h1>
          <p className="text-slate-600 mt-2 text-sm md:text-base max-w-prose">
            Fill in the sections below. The preview on the right updates as you type, and you
            can export a polished PDF when you're done.
          </p>
        </div>

        <div className="space-y-5 md:space-y-6">
          {FORM_SECTIONS.map((id, i) => {
            const C = COMPONENTS[id];
            return <C key={id} id={id} index={i + 1} />;
          })}
        </div>

        <div className="mt-10 mb-4 rounded-xl p-6 border border-slate-200 bg-white text-center">
          <h3 className="text-slate-900 font-medium">You're all set</h3>
          <p className="text-slate-600 text-sm mt-1">
            Hit <span className="text-slate-900 font-medium">Download PDF</span> at the top right
            to export.
          </p>
        </div>
      </div>
    </main>
  );
}
