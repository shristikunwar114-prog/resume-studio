import { AtSign, Code2, FolderGit, Globe, Mail, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

// Icon map used by IconRow. Some brand icons vary between lucide-react
// versions, so we fall back to friendly monosemantic alternatives.
const ICONTYPE: Record<string, LucideIcon> = {
  globe: Globe,
  mail: Mail,
  linkedin: AtSign,
  github: FolderGit,
  code: Code2,
};

export const ThemeShared = {
  Photo({ src, rounded, size = 100 }: { src: string | null; rounded: 'rounded-2xl' | 'rounded-full'; size?: number }) {
    return (
      <div
        className={`overflow-hidden ${rounded} ring-4 ring-white/30 flex-shrink-0`}
        style={{
          width: size,
          height: size,
          background: src
            ? `url(${src}) center/cover`
            : 'linear-gradient(135deg,rgba(255,255,255,0.4),rgba(255,255,255,0.1))',
        }}
      />
    );
  },
  Sidebar({ children }: { children: ReactNode }) {
    return (
      <div
        className="p-7 text-white"
        style={{
          background:
            'linear-gradient(180deg, var(--p-accent) 0%, var(--p-accent-2) 100%)',
        }}
      >
        <div className="space-y-6">{children}</div>
      </div>
    );
  },
  SidebarBlock({ title, children }: { title: string; children: ReactNode }) {
    return (
      <div>
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.18em] opacity-95 border-b border-white/30 pb-1.5 mb-2.5">
          {title}
        </div>
        <div className="text-[12.5px] space-y-1.5">{children}</div>
      </div>
    );
  },
  IconRow({ icon, children }: { icon: keyof typeof ICONTYPE | LucideIcon; children: ReactNode }) {
    const I = typeof icon === 'string' ? ICONTYPE[icon] : icon;
    return (
      <div className="flex items-start gap-2">
        {I && <I className="h-3.5 w-3.5 mt-0.5 opacity-90" />}
        <span className="break-words">{children}</span>
      </div>
    );
  },
  NameHeader({ name, title }: { name: string; title: string }) {
    return (
      <div className="mb-6">
        <div className="text-[11px] uppercase tracking-[0.3em]" style={{ color: 'var(--p-accent)' }}>
          {title}
        </div>
        <h1
          className="mt-1 text-[34px] font-semibold leading-tight"
          style={{ color: 'var(--p-ink)' }}
        >
          {name || 'Your Name'}
        </h1>
        <div className="mt-3 h-px w-16" style={{ background: 'var(--p-accent)' }} />
      </div>
    );
  },
  Section({ title, children }: { title: string; children: ReactNode }) {
    return (
      <div className="mb-5">
        <div
          className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-2"
          style={{ color: 'var(--p-accent)' }}
        >
          {title}
        </div>
        {children}
      </div>
    );
  },
  Entry({
    primary,
    secondary,
    meta,
    bullets,
    description,
    chips,
  }: {
    primary: string;
    secondary?: string;
    meta?: string;
    bullets?: string[];
    description?: string;
    chips?: string[];
  }) {
    return (
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <div className="text-[13.5px] font-semibold" style={{ color: 'var(--p-ink)' }}>
            {primary || '—'}
          </div>
          {meta && (
            <div
              className="text-[11px] uppercase tracking-wider whitespace-nowrap"
              style={{ color: 'var(--p-muted)' }}
            >
              {meta}
            </div>
          )}
        </div>
        {secondary && (
          <div className="text-[12.5px] italic" style={{ color: 'var(--p-accent)' }}>
            {secondary}
          </div>
        )}
        {description && (
          <p
            className="text-[12px] leading-relaxed mt-1"
            style={{ color: 'var(--p-muted)' }}
          >
            {description}
          </p>
        )}
        {bullets && bullets.length > 0 && (
          <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span style={{ color: 'var(--p-accent)' }}>•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
        {chips && chips.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {chips.map((c) => (
              <span
                key={c}
                className="text-[11px] px-1.5 py-0.5 rounded"
                style={{ background: 'var(--p-soft)', color: 'var(--p-ink)' }}
              >
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  },

  // ------ Classic helpers ------
  ClassicSection({ title, children }: { title: string; children: ReactNode }) {
    return (
      <div className="mt-7">
        <div className="grid grid-cols-[100px_1fr] items-baseline gap-4">
          <h3
            className="text-[14px] font-semibold uppercase tracking-[0.18em] leading-none"
            style={{ color: 'var(--p-accent)' }}
          >
            {title}
          </h3>
          <div className="h-px" style={{ background: 'var(--p-line)' }} />
        </div>
        <div className="ml-[116px] mt-3">{children}</div>
      </div>
    );
  },
  ClassicEntry({
    primary,
    byline,
    when,
    bullets,
    description,
    chips,
    hint,
  }: {
    primary: string;
    byline?: string;
    when?: string;
    bullets?: string[];
    description?: string;
    chips?: string[];
    hint?: string;
  }) {
    return (
      <div className="grid grid-cols-[110px_1fr] gap-4">
        <div
          className="text-[11.5px] uppercase tracking-wider italic pt-1"
          style={{ color: 'var(--p-accent)' }}
        >
          {when}
        </div>
        <div>
          <div className="text-[13.5px]">
            <span className="font-semibold">{primary}</span>
            {byline && (
              <span style={{ color: 'var(--p-muted)' }}>, {byline}</span>
            )}
          </div>
          {hint && (
            <div className="text-[11.5px] italic" style={{ color: 'var(--p-muted)' }}>
              {hint}
            </div>
          )}
          {description && (
            <div className="text-[12.5px] mt-1" style={{ color: 'var(--p-muted)' }}>
              {description}
            </div>
          )}
          {bullets && bullets.length > 0 && (
            <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
              {bullets.map((b, i) => (
                <li key={i} className="flex gap-2">
                  <span className="opacity-40">·</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {chips && chips.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {chips.map((c) => (
                <span
                  key={c}
                  className="text-[10.5px] italic"
                  style={{ color: 'var(--p-accent)' }}
                >
                  {c}
                </span>
              )).reduce<ReactNode[]>((acc, el, i) => {
                if (i > 0) acc.push(<span key={`sep-${i}`} style={{ color: 'var(--p-line)' }}> · </span>);
                acc.push(el);
                return acc;
              }, [])}
            </div>
          )}
        </div>
      </div>
    );
  },

  // ------ Minimal helpers ------
  MinimalSection({ title, children }: { title: string; children: ReactNode }) {
    return (
      <div className="mt-9">
        <div className="text-[12px] uppercase tracking-[0.4em]" style={{ color: 'var(--p-accent)' }}>
          — {title}
        </div>
        <div className="mt-3">{children}</div>
      </div>
    );
  },

  // ------ Bold helpers ------
  BoldSection({ title, children }: { title: string; children: ReactNode }) {
    return (
      <div className="mb-7">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-[12px] uppercase font-bold tracking-[0.18em]" style={{ color: 'var(--p-accent)' }}>
            {title}
          </div>
          <div className="h-px flex-1" style={{ background: 'var(--p-line)' }} />
        </div>
        {children}
      </div>
    );
  },
  BoldEntry({
    primary,
    secondary,
    meta,
    bullets,
    description,
    chips,
  }: {
    primary: string;
    secondary?: string;
    meta?: string;
    bullets?: string[];
    description?: string;
    chips?: string[];
  }) {
    return (
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <div className="text-[13.5px] font-bold" style={{ color: 'var(--p-ink)' }}>
            {primary}
          </div>
          {meta && (
            <span
              className="text-[10.5px] uppercase tracking-[0.15em] font-semibold px-2 py-0.5 rounded"
              style={{ background: 'var(--p-soft)', color: 'var(--p-accent)' }}
            >
              {meta}
            </span>
          )}
        </div>
        {secondary && (
          <div className="text-[12.5px]" style={{ color: 'var(--p-accent)' }}>
            {secondary}
          </div>
        )}
        {description && (
          <div className="text-[12.5px] mt-1" style={{ color: 'var(--p-muted)' }}>
            {description}
          </div>
        )}
        {bullets && bullets.length > 0 && (
          <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span style={{ color: 'var(--p-accent)' }}>▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
        {chips && chips.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {chips.map((c) => (
              <span
                key={c}
                className="text-[10.5px] px-1.5 py-0.5 rounded font-semibold"
                style={{ background: 'var(--p-soft)', color: 'var(--p-accent)' }}
              >
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  },

  // ------ Elegant helpers ------
  ElegantSection({ title, children }: { title: string; children: ReactNode }) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-2.5">
          <h3
            className="text-[12px] uppercase tracking-[0.3em] font-semibold italic"
            style={{ color: 'var(--p-accent)' }}
          >
            {title}
          </h3>
          <div className="h-px flex-1" style={{ background: 'var(--p-line)' }} />
          <Sparkles className="h-3 w-3" style={{ color: 'var(--p-accent)' }} />
        </div>
        {children}
      </div>
    );
  },
  ElegantSide({ title, children }: { title: string; children: ReactNode }) {
    return (
      <div>
        <div className="text-[11px] uppercase tracking-[0.3em] mb-2 italic" style={{ color: 'var(--p-accent)' }}>
          — {title}
        </div>
        <div>{children}</div>
      </div>
    );
  },
  ElegantEntry({
    primary,
    byline,
    when,
    bullets,
    description,
    chips,
  }: {
    primary: string;
    byline?: string;
    when?: string;
    bullets?: string[];
    description?: string;
    chips?: string[];
  }) {
    return (
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <div className="text-[13.5px] font-semibold italic" style={{ color: 'var(--p-ink)' }}>
            {primary}
          </div>
          {when && (
            <div className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--p-accent)' }}>
              {when}
            </div>
          )}
        </div>
        {byline && (
          <div className="text-[12px] italic" style={{ color: 'var(--p-muted)' }}>
            {byline}
          </div>
        )}
        {description && (
          <div className="text-[12.5px] mt-1" style={{ color: 'var(--p-muted)' }}>
            {description}
          </div>
        )}
        {bullets && bullets.length > 0 && (
          <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--p-muted)' }}>
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span style={{ color: 'var(--p-accent)' }}>·</span>
                <span><i>{b}</i></span>
              </li>
            ))}
          </ul>
        )}
        {chips && chips.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <span
                key={c}
                className="text-[11px] italic px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(168,130,90,0.10)', color: 'var(--p-accent)' }}
              >
                {c}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  },
};
