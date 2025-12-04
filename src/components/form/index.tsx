import {
  Award,
  Briefcase,
  Code2,
  FileText,
  Globe,
  GraduationCap,
  
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Trophy,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useResume } from '../../store';
import { SectionCard, FieldGroup } from './SectionCard';
import {
  AddItemButton,
  BulletList,
  ItemShell,
  PhotoField,
  SelectField,
  TagListField,
  TextArea,
  TextField,
} from './fields';


const SECTION_PROPS: Record<string, { icon: LucideIcon; title: string; description: string; badge?: string }> = {
  personal: {
    icon: User,
    title: 'Personal information',
    description: 'The basics that anchor everything else.',
  },
  summary: {
    icon: FileText,
    title: 'Professional summary',
    description: 'A 2–3 sentence elevator pitch for the role.',
    badge: 'Optional',
  },
  experience: {
    icon: Briefcase,
    title: 'Work experience',
    description: 'Add roles in reverse chronological order.',
    badge: 'Recommended',
  },
  education: {
    icon: GraduationCap,
    title: 'Education',
    description: 'Schools, degrees and graduation years.',
  },
  projects: {
    icon: Code2,
    title: 'Projects',
    description: 'Side projects, OSS work, hackathon wins.',
    badge: 'Optional',
  },
  skills: {
    icon: Sparkles,
    title: 'Skills',
    description: 'Tools, languages, frameworks and competencies.',
    badge: 'Recommended',
  },
  certifications: {
    icon: Award,
    title: 'Certifications',
    description: 'Professional credentials and licenses.',
  },
  achievements: {
    icon: Trophy,
    title: 'Achievements',
    description: 'Awards, talks, publications and standout wins.',
    badge: 'Optional',
  },
  languages: {
    icon: Globe,
    title: 'Languages',
    description: 'Languages you can work in.',
    badge: 'Optional',
  },
  references: {
    icon: Users,
    title: 'References',
    description: 'People who can vouch for your work.',
    badge: 'On request',
  },
};

const LANGUAGE_LEVELS = ['Native', 'Fluent', 'Conversational', 'Beginner', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function PersonalSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  const p = resume.personal;
  const set = (k: keyof typeof p) => (v: string) =>
    dispatch({ type: 'setPersonal', partial: { [k]: v } as Partial<typeof p> });
  const setPhoto = (v: string | null) =>
    dispatch({ type: 'setPersonal', partial: { photo: v } });
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.personal}>
      <PhotoField value={p.photo} onChange={setPhoto} />
      <FieldGroup label="Identity">
        <TextField icon={User} value={p.fullName} onChange={set('fullName')} placeholder="Full name" />
        <TextField icon={Sparkles} value={p.title} onChange={set('title')} placeholder="Headline (e.g. Senior Software Engineer)" />
      </FieldGroup>
      <FieldGroup label="Contact">
        <TextField icon={Mail} type="email" value={p.email} onChange={set('email')} placeholder="Email" autoComplete="email" inputMode="email" />
        <TextField icon={Phone} type="tel" value={p.phone} onChange={set('phone')} placeholder="Phone" autoComplete="tel" inputMode="tel" />
        <TextField icon={MapPin} value={p.location} onChange={set('location')} placeholder="City, State / Country" />
      </FieldGroup>
      <FieldGroup label="Links">
        <TextField icon={Globe} value={p.website} onChange={set('website')} placeholder="Personal website" />
        <TextField  value={p.linkedin} onChange={set('linkedin')} placeholder="LinkedIn" />
        <TextField icon={Code2} value={p.github} onChange={set('github')} placeholder="GitHub" />
      </FieldGroup>
    </SectionCard>
  );
}

export function SummarySection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.summary}>
      <TextArea
        icon={FileText}
        value={resume.summary}
        onChange={(v) => dispatch({ type: 'setSummary', value: v })}
        placeholder="A 2–3 sentence summary that hooks the reader and positions you for the role."
      />
      <div className="grid gap-2 md:grid-cols-3 text-[11px] text-ink-300/80">
        <Stat label="Words" value={resume.summary.trim() ? resume.summary.trim().split(/\s+/).length : 0} />
        <Stat label="Characters" value={resume.summary.length} />
        <Stat label="Goal" value="30–60 words" />
      </div>
    </SectionCard>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl px-3 py-2 bg-white/4 border border-white/8">
      <div className="uppercase tracking-widest text-[10px] text-ink-300/80">{label}</div>
      <div className="text-white text-sm font-medium mt-0.5">{value}</div>
    </div>
  );
}

export function ExperienceSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.experience}>
      <div className="space-y-4">
        {resume.experience.map((e, i) => (
          <ItemShell
            key={e.id}
            index={i}
            title={e.role || 'New role'}
            subtitle={[e.company, e.start && e.end ? `${e.start} – ${e.end}` : ''].filter(Boolean).join(' · ')}
            onRemove={() => dispatch({ type: 'removeExperience', id: e.id })}
          >
            <FieldGroup label="Role & company">
              <TextField icon={Briefcase} value={e.role} onChange={(v) => dispatch({ type: 'updateExperience', id: e.id, partial: { role: v } })} placeholder="Role" />
              <TextField icon={User} value={e.company} onChange={(v) => dispatch({ type: 'updateExperience', id: e.id, partial: { company: v } })} placeholder="Company" />
              <TextField icon={MapPin} value={e.location} onChange={(v) => dispatch({ type: 'updateExperience', id: e.id, partial: { location: v } })} placeholder="Location (optional)" />
            </FieldGroup>
            <FieldGroup label="Timeframe">
              <TextField icon={Sparkles} value={e.start} onChange={(v) => dispatch({ type: 'updateExperience', id: e.id, partial: { start: v } })} placeholder="Start (e.g. Mar 2022)" />
              <TextField icon={Sparkles} value={e.end} onChange={(v) => dispatch({ type: 'updateExperience', id: e.id, partial: { end: v } })} placeholder="End (or Present)" />
            </FieldGroup>
            <FieldGroup label="Highlights" hint={`${e.bullets.filter(Boolean).length} bullet${e.bullets.filter(Boolean).length === 1 ? '' : 's'}`}>
              <div className="md:col-span-2">
                <BulletList
                  icon={Sparkles}
                  value={e.bullets}
                  onChange={(v) => dispatch({ type: 'updateExperience', id: e.id, partial: { bullets: v } })}
                  placeholder="Quantified outcome. e.g. Cut p95 latency by 32%."
                />
              </div>
            </FieldGroup>
          </ItemShell>
        ))}
        <AddItemButton onClick={() => dispatch({ type: 'addExperience' })} label="Add another role" />
      </div>
    </SectionCard>
  );
}

export function EducationSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.education}>
      <div className="space-y-4">
        {resume.education.map((ed, i) => (
          <ItemShell
            key={ed.id}
            index={i}
            title={ed.school || 'New school'}
            subtitle={ed.degree && ed.field ? `${ed.degree} · ${ed.field}` : ed.degree}
            onRemove={() => dispatch({ type: 'removeEducation', id: ed.id })}
          >
            <FieldGroup label="School">
              <TextField icon={GraduationCap} value={ed.school} onChange={(v) => dispatch({ type: 'updateEducation', id: ed.id, partial: { school: v } })} placeholder="School" />
              <TextField value={ed.location} onChange={(v) => dispatch({ type: 'updateEducation', id: ed.id, partial: { location: v } })} placeholder="Location" />
            </FieldGroup>
            <FieldGroup label="Program">
              <TextField value={ed.degree} onChange={(v) => dispatch({ type: 'updateEducation', id: ed.id, partial: { degree: v } })} placeholder="Degree (B.S., M.A., PhD)" />
              <TextField value={ed.field} onChange={(v) => dispatch({ type: 'updateEducation', id: ed.id, partial: { field: v } })} placeholder="Field of study" />
            </FieldGroup>
            <FieldGroup label="Years">
              <TextField value={ed.start} onChange={(v) => dispatch({ type: 'updateEducation', id: ed.id, partial: { start: v } })} placeholder="Start year" />
              <TextField value={ed.end} onChange={(v) => dispatch({ type: 'updateEducation', id: ed.id, partial: { end: v } })} placeholder="End year" />
              <TextField value={ed.gpa ?? ''} onChange={(v) => dispatch({ type: 'updateEducation', id: ed.id, partial: { gpa: v } })} placeholder="GPA (optional)" />
            </FieldGroup>
          </ItemShell>
        ))}
        <AddItemButton onClick={() => dispatch({ type: 'addEducation' })} label="Add another school" />
      </div>
    </SectionCard>
  );
}

export function ProjectsSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.projects}>
      <div className="space-y-4">
        {resume.projects.map((p, i) => (
          <ItemShell
            key={p.id}
            index={i}
            title={p.name || 'New project'}
            subtitle={p.link || '—'}
            onRemove={() => dispatch({ type: 'removeProject', id: p.id })}
          >
            <FieldGroup label="Name & link">
              <TextField icon={Code2} value={p.name} onChange={(v) => dispatch({ type: 'updateProject', id: p.id, partial: { name: v } })} placeholder="Project name" />
              <TextField icon={Globe} value={p.link} onChange={(v) => dispatch({ type: 'updateProject', id: p.id, partial: { link: v } })} placeholder="Link (optional)" />
            </FieldGroup>
            <FieldGroup label="Description">
              <div className="md:col-span-2">
                <TextArea
                  icon={FileText}
                  value={p.description}
                  onChange={(v) => dispatch({ type: 'updateProject', id: p.id, partial: { description: v } })}
                  placeholder="One line about impact, one line about stack."
                />
              </div>
            </FieldGroup>
            <FieldGroup label="Tech stack" hint="Press Enter to add">
              <div className="md:col-span-2">
                <TagListField
                  value={p.tech}
                  onChange={(v) => dispatch({ type: 'updateProject', id: p.id, partial: { tech: v } })}
                  placeholder="React, GraphQL, Postgres…"
                  suggestions={['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'Go', 'Rust', 'PostgreSQL']}
                />
              </div>
            </FieldGroup>
          </ItemShell>
        ))}
        <AddItemButton onClick={() => dispatch({ type: 'addProject' })} label="Add another project" />
      </div>
    </SectionCard>
  );
}

export function SkillsSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.skills}>
      <TagListField
        value={resume.skills}
        onChange={(v) => dispatch({ type: 'setSkills', value: v })}
        placeholder="Type a skill and press Enter…"
        suggestions={[
          'TypeScript',
          'React',
          'Node.js',
          'Python',
          'GraphQL',
          'PostgreSQL',
          'AWS',
          'Docker',
          'Kubernetes',
          'Figma',
          'Design Systems',
          'Product Strategy',
        ]}
      />
    </SectionCard>
  );
}

export function CertificationsSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.certifications}>
      <div className="space-y-4">
        {resume.certifications.map((c, i) => (
          <ItemShell
            key={c.id}
            index={i}
            title={c.name || 'New certification'}
            subtitle={c.issuer}
            onRemove={() => dispatch({ type: 'removeCertification', id: c.id })}
          >
            <FieldGroup label="Credential">
              <TextField icon={Award} value={c.name} onChange={(v) => dispatch({ type: 'updateCertification', id: c.id, partial: { name: v } })} placeholder="Certification name" />
              <TextField value={c.issuer} onChange={(v) => dispatch({ type: 'updateCertification', id: c.id, partial: { issuer: v } })} placeholder="Issuer" />
            </FieldGroup>
            <FieldGroup label="Details">
              <TextField value={c.date} onChange={(v) => dispatch({ type: 'updateCertification', id: c.id, partial: { date: v } })} placeholder="Year (2024)" />
              <TextField icon={Globe} value={c.link} onChange={(v) => dispatch({ type: 'updateCertification', id: c.id, partial: { link: v } })} placeholder="Verification link (optional)" />
            </FieldGroup>
          </ItemShell>
        ))}
        <AddItemButton onClick={() => dispatch({ type: 'addCertification' })} label="Add certification" />
      </div>
    </SectionCard>
  );
}

export function AchievementsSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.achievements}>
      <div className="space-y-2">
        {resume.achievements.map((a) => (
          <label key={a.id} className="field items-start pt-3">
            <Trophy className="icon h-4 w-4 mt-0.5" />
            <textarea
              rows={2}
              value={a.text}
              onChange={(e) => dispatch({ type: 'updateAchievement', id: a.id, value: e.target.value })}
              placeholder="e.g. Speaker, ReactConf 2024 — “Designing for the next billion users.”"
            />
            <button
              type="button"
              onClick={() => dispatch({ type: 'removeAchievement', id: a.id })}
              className="text-ink-300 hover:text-rose-300 mt-0.5"
            >
              ×
            </button>
          </label>
        ))}
        <AddItemButton onClick={() => dispatch({ type: 'addAchievement' })} label="Add achievement" />
      </div>
    </SectionCard>
  );
}

export function LanguagesSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.languages}>
      <div className="space-y-4">
        {resume.languages.map((l, i) => (
          <ItemShell
            key={l.id}
            index={i}
            title={l.name || 'New language'}
            subtitle={l.level}
            onRemove={() => dispatch({ type: 'removeLanguage', id: l.id })}
          >
            <FieldGroup label="Language">
              <TextField icon={Globe} value={l.name} onChange={(v) => dispatch({ type: 'updateLanguage', id: l.id, partial: { name: v } })} placeholder="English" />
              <SelectField
                value={l.level}
                onChange={(v) => dispatch({ type: 'updateLanguage', id: l.id, partial: { level: v } })}
                options={LANGUAGE_LEVELS.map((x) => ({ label: x, value: x }))}
              />
            </FieldGroup>
          </ItemShell>
        ))}
        <AddItemButton onClick={() => dispatch({ type: 'addLanguage' })} label="Add language" />
      </div>
    </SectionCard>
  );
}

export function ReferencesSection({ id, index }: { id: string; index: number }) {
  const { resume, dispatch } = useResume();
  return (
    <SectionCard id={id} index={index} {...SECTION_PROPS.references}>
      <div className="space-y-4">
        {resume.references.map((r, i) => (
          <ItemShell
            key={r.id}
            index={i}
            title={r.name || 'New reference'}
            subtitle={[r.role, r.company].filter(Boolean).join(' · ')}
            onRemove={() => dispatch({ type: 'removeReference', id: r.id })}
          >
            <FieldGroup label="Person">
              <TextField icon={User} value={r.name} onChange={(v) => dispatch({ type: 'updateReference', id: r.id, partial: { name: v } })} placeholder="Full name" />
              <TextField icon={Briefcase} value={r.role} onChange={(v) => dispatch({ type: 'updateReference', id: r.id, partial: { role: v } })} placeholder="Role" />
              <TextField value={r.company} onChange={(v) => dispatch({ type: 'updateReference', id: r.id, partial: { company: v } })} placeholder="Company" />
            </FieldGroup>
            <FieldGroup label="Contact">
              <TextField icon={Mail} type="email" value={r.email} onChange={(v) => dispatch({ type: 'updateReference', id: r.id, partial: { email: v } })} placeholder="Email" />
              <TextField icon={Phone} type="tel" value={r.phone} onChange={(v) => dispatch({ type: 'updateReference', id: r.id, partial: { phone: v } })} placeholder="Phone" />
            </FieldGroup>
          </ItemShell>
        ))}
        {resume.references.length === 0 && (
          <div className="rounded-2xl p-4 bg-white/3 border border-dashed border-white/10 text-ink-200 text-sm">
            ✨ Add a reference, or update your summary with “Available upon request”.
          </div>
        )}
        <AddItemButton onClick={() => dispatch({ type: 'addReference' })} label="Add reference" />
      </div>
    </SectionCard>
  );
}

export const FORM_SECTIONS = ['personal', 'summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'achievements', 'languages', 'references'] as const;
