import { Mail, MapPin, Phone, Sparkles, Trophy } from 'lucide-react';
import type { ResumeData } from '../../types';
import { ThemeShared } from './ThemeShared';

type Props = { data: ResumeData };

// -------------------- Modern (sidebar layout) --------------------
export function ModernTheme({ data }: Props) {
  const p = data.personal;
  return (
    <div style={{ color: 'var(--p-ink)' }} className="grid grid-cols-[280px_1fr] min-h-[1123px]">
      <ThemeShared.Sidebar>
        <ThemeShared.Photo src={p.photo} rounded="rounded-full" />
        <ThemeShared.SidebarBlock title="Contact">
          <ThemeShared.IconRow icon={Mail}>{p.email}</ThemeShared.IconRow>
          <ThemeShared.IconRow icon={Phone}>{p.phone}</ThemeShared.IconRow>
          <ThemeShared.IconRow icon={MapPin}>{p.location}</ThemeShared.IconRow>
          {p.website && <ThemeShared.IconRow icon="globe">{p.website}</ThemeShared.IconRow>}
          {p.linkedin && <ThemeShared.IconRow icon="linkedin">{p.linkedin}</ThemeShared.IconRow>}
          {p.github && <ThemeShared.IconRow icon="github">{p.github}</ThemeShared.IconRow>}
        </ThemeShared.SidebarBlock>
        {data.skills.length > 0 && (
          <ThemeShared.SidebarBlock title="Skills">
            <div className="flex flex-wrap gap-1.5">
              {data.skills.map((s) => (
                <span
                  key={s}
                  className="px-2 py-1 rounded text-[11.5px]"
                  style={{ background: 'rgba(255,255,255,0.18)' }}
                >
                  {s}
                </span>
              ))}
            </div>
          </ThemeShared.SidebarBlock>
        )}
        {data.languages.length > 0 && (
          <ThemeShared.SidebarBlock title="Languages">
            <div className="space-y-1.5">
              {data.languages.map((l) => (
                <div key={l.id} className="flex items-center justify-between text-[11.5px]">
                  <span className="font-medium">{l.name}</span>
                  <span style={{ opacity: 0.85 }}>{l.level}</span>
                </div>
              ))}
            </div>
          </ThemeShared.SidebarBlock>
        )}
      </ThemeShared.Sidebar>
      <div className="p-9">
        <ThemeShared.NameHeader name={p.fullName} title={p.title} />
        {data.summary && (
          <ThemeShared.Section title="Summary">
            <p style={{ color: 'var(--p-muted)' }} className="text-[12.5px] leading-relaxed">
              {data.summary}
            </p>
          </ThemeShared.Section>
        )}
        {data.experience.length > 0 && (
          <ThemeShared.Section title="Experience">
            <div className="space-y-4">
              {data.experience.map((e) => (
                <ThemeShared.Entry
                  key={e.id}
                  primary={e.role}
                  secondary={e.company}
                  meta={[e.location, e.start && `${e.start} – ${e.end}`].filter(Boolean).join(' · ')}
                  bullets={e.bullets.filter(Boolean)}
                />
              ))}
            </div>
          </ThemeShared.Section>
        )}
        {data.projects.length > 0 && (
          <ThemeShared.Section title="Projects">
            <div className="space-y-3">
              {data.projects.map((p2) => (
                <ThemeShared.Entry
                  key={p2.id}
                  primary={p2.name}
                  secondary={p2.link}
                  meta=""
                  description={p2.description}
                  chips={p2.tech}
                />
              ))}
            </div>
          </ThemeShared.Section>
        )}
        {data.education.length > 0 && (
          <ThemeShared.Section title="Education">
            <div className="space-y-3">
              {data.education.map((ed) => (
                <ThemeShared.Entry
                  key={ed.id}
                  primary={ed.school}
                  secondary={[ed.degree, ed.field].filter(Boolean).join(' · ')}
                  meta={[ed.location, ed.start && `${ed.start} – ${ed.end}`, ed.gpa].filter(Boolean).join(' · ')}
                />
              ))}
            </div>
          </ThemeShared.Section>
        )}
        {data.certifications.length > 0 && (
          <ThemeShared.Section title="Certifications">
            <div className="space-y-2">
              {data.certifications.map((c) => (
                <ThemeShared.Entry
                  key={c.id}
                  primary={c.name}
                  secondary={c.issuer}
                  meta={c.date + (c.link ? ` · ${c.link}` : '')}
                />
              ))}
            </div>
          </ThemeShared.Section>
        )}
        {data.achievements.length > 0 && data.achievements.some((a) => a.text.trim()) && (
          <ThemeShared.Section title="Achievements">
            <ul className="space-y-1.5">
              {data.achievements.filter((a) => a.text.trim()).map((a) => (
                <li key={a.id} className="flex items-start gap-2 text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
                  <Trophy className="h-3 w-3 mt-1" style={{ color: 'var(--p-accent)' }} />
                  <span>{a.text}</span>
                </li>
              ))}
            </ul>
          </ThemeShared.Section>
        )}
        {data.references.length > 0 && (
          <ThemeShared.Section title="References">
            <div className="space-y-2.5">
              {data.references.map((r) => (
                <ThemeShared.Entry
                  key={r.id}
                  primary={r.name}
                  secondary={[r.role, r.company].filter(Boolean).join(' · ')}
                  meta={[r.email, r.phone].filter(Boolean).join(' · ')}
                />
              ))}
            </div>
          </ThemeShared.Section>
        )}
      </div>
    </div>
  );
}

// -------------------- Classic (centered header, serif) --------------------
export function ClassicTheme({ data }: Props) {
  const p = data.personal;
  return (
    <div style={{ color: 'var(--p-ink)' }} className="p-12">
      <div className="text-center">
        <h1 className="text-[40px] font-semibold tracking-wide" style={{ letterSpacing: '0.02em' }}>
          {p.fullName || 'Your Name'}
        </h1>
        <div className="mt-1 text-[13px]" style={{ color: 'var(--p-accent)' }}>
          {p.title}
        </div>
        <div
          className="mt-3 text-[11.5px] flex flex-wrap justify-center gap-x-3 gap-y-1"
          style={{ color: 'var(--p-muted)' }}
        >
          {[p.email, p.phone, p.location, p.website, p.linkedin, p.github].filter(Boolean).map((c, i, arr) => (
            <span key={i}>
              {c}
              {i < arr.length - 1 && <span className="opacity-50"> · </span>}
            </span>
          ))}
        </div>
        <div className="mt-4 mx-auto h-px w-24" style={{ background: 'var(--p-accent)' }} />
      </div>

      {data.summary && (
        <ThemeShared.ClassicSection title="Summary">
          <p style={{ color: 'var(--p-muted)' }} className="text-[12.5px] leading-relaxed italic">
            {data.summary}
          </p>
        </ThemeShared.ClassicSection>
      )}
      {data.experience.length > 0 && (
        <ThemeShared.ClassicSection title="Experience">
          <div className="space-y-4">
            {data.experience.map((e) => (
              <ThemeShared.ClassicEntry
                key={e.id}
                primary={e.role}
                byline={[e.company, e.location].filter(Boolean).join(' · ')}
                when={e.start && `${e.start} – ${e.end}`}
                bullets={e.bullets.filter(Boolean)}
              />
            ))}
          </div>
        </ThemeShared.ClassicSection>
      )}
      {data.education.length > 0 && (
        <ThemeShared.ClassicSection title="Education">
          <div className="space-y-3">
            {data.education.map((ed) => (
              <ThemeShared.ClassicEntry
                key={ed.id}
                primary={ed.school}
                byline={[ed.degree, ed.field].filter(Boolean).join(' · ')}
                when={ed.start && `${ed.start} – ${ed.end}`}
                hint={ed.gpa}
              />
            ))}
          </div>
        </ThemeShared.ClassicSection>
      )}
      {data.projects.length > 0 && (
        <ThemeShared.ClassicSection title="Projects">
          <div className="space-y-3">
            {data.projects.map((p2) => (
              <ThemeShared.ClassicEntry
                key={p2.id}
                primary={p2.name}
                byline={p2.link}
                description={p2.description}
                chips={p2.tech}
              />
            ))}
          </div>
        </ThemeShared.ClassicSection>
      )}
      <div className="grid grid-cols-2 gap-x-8">
        <div>
          {data.skills.length > 0 && (
            <ThemeShared.ClassicSection title="Skills">
              <div className="flex flex-wrap gap-1.5">
                {data.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-1 rounded text-[11.5px]"
                    style={{ background: 'var(--p-soft)', color: 'var(--p-ink)' }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </ThemeShared.ClassicSection>
          )}
          {data.languages.length > 0 && (
            <ThemeShared.ClassicSection title="Languages">
              <div className="space-y-1 text-[12.5px]">
                {data.languages.map((l) => (
                  <div key={l.id} className="flex justify-between" style={{ color: 'var(--p-muted)' }}>
                    <span>{l.name}</span>
                    <span className="italic">{l.level}</span>
                  </div>
                ))}
              </div>
            </ThemeShared.ClassicSection>
          )}
        </div>
        <div>
          {data.certifications.length > 0 && (
            <ThemeShared.ClassicSection title="Certifications">
              <div className="space-y-2">
                {data.certifications.map((c) => (
                  <ThemeShared.ClassicEntry
                    key={c.id}
                    primary={c.name}
                    byline={c.issuer}
                    when={c.date}
                  />
                ))}
              </div>
            </ThemeShared.ClassicSection>
          )}
          {data.achievements.length > 0 && data.achievements.some((a) => a.text.trim()) && (
            <ThemeShared.ClassicSection title="Achievements">
              <ul className="space-y-1.5 text-[12.5px]">
                {data.achievements.filter((a) => a.text.trim()).map((a) => (
                  <li key={a.id} style={{ color: 'var(--p-muted)' }}>— {a.text}</li>
                ))}
              </ul>
            </ThemeShared.ClassicSection>
          )}
        </div>
      </div>
      {data.references.length > 0 && (
        <ThemeShared.ClassicSection title="References">
          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            {data.references.map((r) => (
              <div key={r.id} className="text-[12.5px]">
                <div className="font-medium">{r.name}</div>
                <div style={{ color: 'var(--p-muted)' }}>
                  {[r.role, r.company].filter(Boolean).join(' · ')}
                </div>
                <div style={{ color: 'var(--p-muted)' }} className="text-[11px]">
                  {[r.email, r.phone].filter(Boolean).join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </ThemeShared.ClassicSection>
      )}
    </div>
  );
}

// -------------------- Minimal (whitespace, monochrome) --------------------
export function MinimalTheme({ data }: Props) {
  const p = data.personal;
  return (
    <div style={{ color: 'var(--p-ink)', background: 'var(--p-soft)' }} className="px-14 py-16 min-h-[1123px]">
      <div className="text-center mb-12">
        <h1
          className="text-[34px] font-light tracking-wide lowercase"
          style={{ letterSpacing: '0.06em' }}
        >
          {p.fullName || 'your name'}
        </h1>
        <div className="mt-2 text-[12.5px] uppercase tracking-[0.3em]" style={{ color: 'var(--p-muted)' }}>
          {p.title}
        </div>
        <div
          className="mt-5 text-[11.5px] flex flex-wrap justify-center gap-x-4 gap-y-1 uppercase tracking-wider"
          style={{ color: 'var(--p-muted)' }}
        >
          {[p.email, p.phone, p.location, p.website, p.linkedin, p.github].filter(Boolean).map((c, i, arr) => (
            <span key={i}>
              {c}
              {i < arr.length - 1 && <span className="opacity-30">/</span>}
            </span>
          ))}
        </div>
      </div>

      {data.summary && (
        <ThemeShared.MinimalSection title="about">
          <p style={{ color: 'var(--p-muted)' }} className="text-[12.5px] leading-relaxed max-w-[640px] mx-auto text-center">
            {data.summary}
          </p>
        </ThemeShared.MinimalSection>
      )}
      {data.experience.length > 0 && (
        <ThemeShared.MinimalSection title="experience">
          <div className="space-y-6">
            <div>
              <div className="grid grid-cols-[1fr_auto] gap-x-6 items-baseline">
                <div className="text-[14px] uppercase tracking-widest" style={{ color: 'var(--p-accent)' }}>
                  Companies
                </div>
                <div className="text-[11.5px] uppercase tracking-wider" style={{ color: 'var(--p-muted)' }}>
                  Years
                </div>
              </div>
              <div className="mt-2 h-px" style={{ background: 'var(--p-line)' }} />
            </div>
            {data.experience.map((e) => (
              <div key={e.id} className="grid grid-cols-[1.2fr_2fr] gap-6">
                <div>
                  <div className="text-[14px]">{e.role}</div>
                  <div className="text-[12px]" style={{ color: 'var(--p-muted)' }}>
                    {[e.company, e.location].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <div>
                  <div className="text-[11.5px] mb-1.5 uppercase tracking-wider" style={{ color: 'var(--p-muted)' }}>
                    {e.start && `${e.start} – ${e.end}`}
                  </div>
                  <ul className="space-y-1 text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
                    {e.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span style={{ color: 'var(--p-accent)' }}>·</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </ThemeShared.MinimalSection>
      )}
      {data.education.length > 0 && (
        <ThemeShared.MinimalSection title="education">
          <div className="space-y-3">
            {data.education.map((ed) => (
              <div key={ed.id} className="grid grid-cols-[1.2fr_2fr] gap-6">
                <div>
                  <div className="text-[14px]">{ed.school}</div>
                </div>
                <div>
                  <div className="text-[12.5px]">
                    {[ed.degree, ed.field].filter(Boolean).join(' · ')}
                  </div>
                  <div className="text-[11.5px] uppercase tracking-wider" style={{ color: 'var(--p-muted)' }}>
                    {ed.start && `${ed.start} – ${ed.end}`}
                    {ed.gpa ? `  ·  ${ed.gpa}` : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ThemeShared.MinimalSection>
      )}
      {data.projects.length > 0 && (
        <ThemeShared.MinimalSection title="projects">
          <ul className="space-y-3">
            {data.projects.map((p2) => (
              <li key={p2.id} className="grid grid-cols-[1.2fr_2fr] gap-6">
                <div>
                  <div className="text-[14px]">{p2.name}</div>
                  {p2.link && (
                    <div className="text-[11.5px] uppercase tracking-wider" style={{ color: 'var(--p-muted)' }}>
                      {p2.link}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
                    {p2.description}
                  </div>
                  {p2.tech.length > 0 && (
                    <div className="text-[11.5px] uppercase tracking-wider mt-1" style={{ color: 'var(--p-accent)' }}>
                      {p2.tech.join('  /  ')}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </ThemeShared.MinimalSection>
      )}
      {data.skills.length > 0 && (
        <ThemeShared.MinimalSection title="skills">
          <div className="text-[12.5px] flex flex-wrap gap-x-2 gap-y-1.5">
            {data.skills.map((s, i) => (
              <span key={s}>
                {s}
                {i < data.skills.length - 1 && <span style={{ color: 'var(--p-line)' }}>  ·  </span>}
              </span>
            ))}
          </div>
        </ThemeShared.MinimalSection>
      )}
      {data.certifications.length + data.languages.length + data.achievements.length > 0 && (
        <div className="grid grid-cols-3 gap-8">
          {data.certifications.length > 0 && (
            <ThemeShared.MinimalSection title="certifications">
              <div className="space-y-1.5 text-[12px]">
                {data.certifications.map((c) => (
                  <div key={c.id}>
                    <div>{c.name}</div>
                    <div className="text-[11px]" style={{ color: 'var(--p-muted)' }}>
                      {c.issuer}  ·  {c.date}
                    </div>
                  </div>
                ))}
              </div>
            </ThemeShared.MinimalSection>
          )}
          {data.languages.length > 0 && (
            <ThemeShared.MinimalSection title="languages">
              <div className="space-y-1.5 text-[12px]">
                {data.languages.map((l) => (
                  <div key={l.id}>
                    <span>{l.name}</span>
                    <span style={{ color: 'var(--p-muted)' }}> — {l.level}</span>
                  </div>
                ))}
              </div>
            </ThemeShared.MinimalSection>
          )}
          {data.achievements.length > 0 && data.achievements.some((a) => a.text.trim()) && (
            <ThemeShared.MinimalSection title="awards">
              <ul className="space-y-1.5 text-[12px]">
                {data.achievements.filter((a) => a.text.trim()).map((a) => (
                  <li key={a.id} style={{ color: 'var(--p-muted)' }}>
                    {a.text}
                  </li>
                ))}
              </ul>
            </ThemeShared.MinimalSection>
          )}
        </div>
      )}
      {data.references.length > 0 && (
        <ThemeShared.MinimalSection title="references">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[12px]">
            {data.references.map((r) => (
              <div key={r.id}>
                <div>{r.name}</div>
                <div className="text-[11.5px]" style={{ color: 'var(--p-muted)' }}>
                  {[r.role, r.company, r.email].filter(Boolean).join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </ThemeShared.MinimalSection>
      )}
    </div>
  );
}

// -------------------- Bold (gradient, confident) --------------------
export function BoldTheme({ data }: Props) {
  const p = data.personal;
  return (
    <div style={{ color: 'var(--p-ink)' }} className="min-h-[1123px]">
      <div
        className="px-10 pt-12 pb-8 text-white relative"
        style={{
          background:
            'linear-gradient(135deg,var(--p-accent) 0%, var(--p-accent-2) 100%)',
        }}
      >
        <div className="flex items-center gap-6">
          <ThemeShared.Photo src={p.photo} rounded="rounded-2xl" size={88} />
          <div>
            <h1 className="text-[44px] font-extrabold leading-[30px]tracking-tight">
              {p.fullName || 'Your Name'}
            </h1>
            <div className="mt-1 text-[14px] uppercase tracking-[0.25em] opacity-90">
              {p.title}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] opacity-85">
              {[p.email, p.phone, p.location].filter(Boolean).map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
            {(p.website || p.linkedin || p.github) && (
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] opacity-80">
                {[p.website, p.linkedin, p.github].filter(Boolean).map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="px-10 py-8 grid grid-cols-[1.4fr_1fr] gap-8">
        <div>
          {data.summary && (
            <ThemeShared.BoldSection title="About">
              <p className="text-[12.5px] leading-relaxed" style={{ color: 'var(--p-muted)' }}>
                {data.summary}
              </p>
            </ThemeShared.BoldSection>
          )}
          {data.experience.length > 0 && (
            <ThemeShared.BoldSection title="Experience">
              <div className="space-y-5">
                {data.experience.map((e) => (
                  <ThemeShared.BoldEntry
                    key={e.id}
                    primary={e.role}
                    secondary={e.company}
                    meta={[e.location, e.start && `${e.start} – ${e.end}`].filter(Boolean).join(' · ')}
                    bullets={e.bullets.filter(Boolean)}
                  />
                ))}
              </div>
            </ThemeShared.BoldSection>
          )}
          {data.projects.length > 0 && (
            <ThemeShared.BoldSection title="Projects">
              <div className="space-y-3">
                {data.projects.map((p2) => (
                  <ThemeShared.BoldEntry
                    key={p2.id}
                    primary={p2.name}
                    secondary={p2.link}
                    description={p2.description}
                    chips={p2.tech}
                  />
                ))}
              </div>
            </ThemeShared.BoldSection>
          )}
        </div>
        <div>
          {data.skills.length > 0 && (
            <ThemeShared.BoldSection title="Skills">
              <div className="flex flex-wrap gap-1.5">
                {data.skills.map((s, i) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-md text-[11.5px] font-medium text-white"
                    style={{
                      background:
                        i % 2 === 0
                          ? 'linear-gradient(135deg,var(--p-accent),var(--p-accent-2))'
                          : 'var(--p-ink)',
                      opacity: 0.92,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </ThemeShared.BoldSection>
          )}
          {data.education.length > 0 && (
            <ThemeShared.BoldSection title="Education">
              <div className="space-y-3">
                {data.education.map((ed) => (
                  <ThemeShared.BoldEntry
                    key={ed.id}
                    primary={ed.school}
                    secondary={[ed.degree, ed.field].filter(Boolean).join(' · ')}
                    meta={[ed.start && `${ed.start} – ${ed.end}`, ed.gpa].filter(Boolean).join(' · ')}
                  />
                ))}
              </div>
            </ThemeShared.BoldSection>
          )}
          {data.languages.length > 0 && (
            <ThemeShared.BoldSection title="Languages">
              <div className="flex flex-wrap gap-1.5">
                {data.languages.map((l) => (
                  <span
                    key={l.id}
                    className="px-2.5 py-1 rounded-md text-[11.5px]"
                    style={{ background: 'var(--p-soft)' }}
                  >
                    {l.name} · <i>{l.level}</i>
                  </span>
                ))}
              </div>
            </ThemeShared.BoldSection>
          )}
        </div>
      </div>
      {data.references.length > 0 && (
        <div className="px-10 pb-10">
          <ThemeShared.BoldSection title="References">
            <div className="grid grid-cols-2 gap-4">
              {data.references.map((r) => (
                <ThemeShared.BoldEntry
                  key={r.id}
                  primary={r.name}
                  secondary={[r.role, r.company].filter(Boolean).join(' · ')}
                  meta={[r.email, r.phone].filter(Boolean).join(' · ')}
                />
              ))}
            </div>
          </ThemeShared.BoldSection>
        </div>
      )}
    </div>
  );
}

// -------------------- Elegant (cream, gold) --------------------
export function ElegantTheme({ data }: Props) {
  const p = data.personal;
  return (
    <div style={{ color: 'var(--p-ink)', background: 'var(--p-soft)' }} className="min-h-[1123px]">
      <div className="px-14 pt-16 pb-6 text-center">
        <div className="text-[12px] uppercase tracking-[0.4em]" style={{ color: 'var(--p-accent)' }}>
          CURRICULUM VITAE
        </div>
        <h1 className="mt-4 text-[44px] font-semibold leading-tight" style={{ letterSpacing: '0.01em' }}>
          {p.fullName || 'Your Name'}
        </h1>
        <div className="mt-2 text-[14px] italic" style={{ color: 'var(--p-muted)' }}>
          {p.title}
        </div>
        <div className="my-5 mx-auto flex items-center justify-center gap-3" style={{ color: 'var(--p-accent)' }}>
          <div className="h-px w-16" style={{ background: 'var(--p-accent)' }} />
          <Sparkles className="h-3 w-3" />
          <div className="h-px w-16" style={{ background: 'var(--p-accent)' }} />
        </div>
        <div className="text-[12px] flex flex-wrap justify-center gap-x-5 gap-y-1 text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
          {[p.email, p.phone, p.location, p.website, p.linkedin, p.github].filter(Boolean).map((c, i) => (
            <span key={i}><i>{c}</i></span>
          ))}
        </div>
      </div>

      <div
        className={`px-14 pb-12 grid gap-x-10 ${
          p.photo || data.skills.length || data.education.length || data.languages.length
            ? 'grid-cols-[2fr_1fr]'
            : 'grid-cols-1'
        }`}
      >
        <div className="space-y-7">
          {data.summary && (
            <ThemeShared.ElegantSection title="Profile">
              <p className="text-[12.5px] leading-relaxed italic" style={{ color: 'var(--p-muted)' }}>
                {data.summary}
              </p>
            </ThemeShared.ElegantSection>
          )}
          {data.experience.length > 0 && (
            <ThemeShared.ElegantSection title="Experience">
              <div className="space-y-5">
                {data.experience.map((e) => (
                  <ThemeShared.ElegantEntry
                    key={e.id}
                    primary={e.role}
                    byline={[e.company, e.location].filter(Boolean).join(' · ')}
                    when={e.start && `${e.start} – ${e.end}`}
                    bullets={e.bullets.filter(Boolean)}
                  />
                ))}
              </div>
            </ThemeShared.ElegantSection>
          )}
          {data.projects.length > 0 && (
            <ThemeShared.ElegantSection title="Selected Projects">
              <div className="space-y-4">
                {data.projects.map((p2) => (
                  <ThemeShared.ElegantEntry
                    key={p2.id}
                    primary={p2.name}
                    byline={p2.link}
                    description={p2.description}
                    chips={p2.tech}
                  />
                ))}
              </div>
            </ThemeShared.ElegantSection>
          )}
          {data.certifications.length > 0 && (
            <ThemeShared.ElegantSection title="Certifications">
              <div className="space-y-2">
                {data.certifications.map((c) => (
                  <div key={c.id} className="text-[12.5px]">
                    <span className="font-medium italic">{c.name}</span>
                    <span style={{ color: 'var(--p-muted)' }}> — {c.issuer}, {c.date}</span>
                  </div>
                ))}
              </div>
            </ThemeShared.ElegantSection>
          )}
          {data.achievements.length > 0 && data.achievements.some((a) => a.text.trim()) && (
            <ThemeShared.ElegantSection title="Honors">
              <ul className="space-y-1.5 text-[12.5px]">
                {data.achievements.filter((a) => a.text.trim()).map((a) => (
                  <li key={a.id} style={{ color: 'var(--p-muted)' }}>— <i>{a.text}</i></li>
                ))}
              </ul>
            </ThemeShared.ElegantSection>
          )}
          {data.references.length > 0 && (
            <ThemeShared.ElegantSection title="References">
              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                {data.references.map((r) => (
                  <div key={r.id} className="text-[12.5px]">
                    <div className="font-medium italic">{r.name}</div>
                    <div style={{ color: 'var(--p-muted)' }}>
                      {[r.role, r.company].filter(Boolean).join(' · ')}
                    </div>
                    <div className="text-[11.5px]" style={{ color: 'var(--p-accent)' }}>
                      {[r.email, r.phone].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </ThemeShared.ElegantSection>
          )}
        </div>
        <div className="space-y-7">
          {p.photo && <ThemeShared.Photo src={p.photo} rounded="rounded-full" size={140} />}
          {data.skills.length > 0 && (
            <ThemeShared.ElegantSide title="Expertise">
              <div className="flex flex-wrap gap-1.5">
                {data.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-1 rounded text-[11px]"
                    style={{ background: 'rgba(168,130,90,0.10)', color: 'var(--p-accent)' }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </ThemeShared.ElegantSide>
          )}
          {data.education.length > 0 && (
            <ThemeShared.ElegantSide title="Education">
              <div className="space-y-3">
                {data.education.map((ed) => (
                  <div key={ed.id}>
                    <div className="text-[13.5px] font-medium italic">{ed.school}</div>
                    <div className="text-[12px]" style={{ color: 'var(--p-muted)' }}>
                      {[ed.degree, ed.field].filter(Boolean).join(', ')}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--p-accent)' }}>
                      {ed.start} — {ed.end}
                    </div>
                  </div>
                ))}
              </div>
            </ThemeShared.ElegantSide>
          )}
          {data.languages.length > 0 && (
            <ThemeShared.ElegantSide title="Languages">
              <div className="space-y-1.5 text-[12.5px]">
                {data.languages.map((l) => (
                  <div key={l.id}>
                    <span className="font-medium italic">{l.name}</span>
                    <span className="opacity-70"> — {l.level}</span>
                  </div>
                ))}
              </div>
            </ThemeShared.ElegantSide>
          )}
        </div>
      </div>
    </div>
  );
}


