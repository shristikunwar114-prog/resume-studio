import {
  Camera,
  ChevronDown,
  GripVertical,
  Plus,
  X,
  type LucideIcon,
} from 'lucide-react';
import { type ChangeEvent, type ReactNode, useRef } from 'react';

// ---------- TextField ----------
type TextFieldProps = {
  icon?: LucideIcon;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: string;
};
export function TextField({
  icon: Icon,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
  inputMode,
}: TextFieldProps) {
  return (
    <label className="field group">
      {Icon ? <Icon className="icon h-4 w-4" /> : null}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode as never}
      />
    </label>
  );
}

// ---------- TextArea ----------
type TextAreaProps = {
  icon?: LucideIcon;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};
export function TextArea({ icon: Icon, value, onChange, placeholder }: TextAreaProps) {
  return (
    <label className="field items-start pt-3 group">
      {Icon ? <Icon className="icon h-4 w-4 mt-0.5" /> : null}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
      />
    </label>
  );
}

// ---------- SelectField ----------
type SelectProps = {
  icon?: LucideIcon;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
};
export function SelectField({ icon: Icon, value, onChange, options, placeholder }: SelectProps) {
  return (
    <label className="field">
      {Icon ? <Icon className="icon h-4 w-4" /> : null}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-transparent text-inherit pr-8"
      >
        {placeholder && (
          <option value="" className="bg-white text-slate-700">
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-white text-slate-900">
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="icon h-4 w-4 absolute right-1 pointer-events-none opacity-70" />
    </label>
  );
}

// ---------- PhotoField ----------
type PhotoFieldProps = {
  value: string | null;
  onChange: (value: string | null) => void;
};
export function PhotoField({ value, onChange }: PhotoFieldProps) {
  const ref = useRef<HTMLInputElement>(null);
  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => onChange(typeof r.result === 'string' ? r.result : null);
    r.readAsDataURL(f);
  };
  return (
    <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="relative h-20 w-20 rounded-xl overflow-hidden ring-1 ring-slate-200 grid place-items-center group"
        style={{
          background: value
            ? `url(${value}) center/cover`
            : 'linear-gradient(135deg,#e2e8f0,#cbd5e1)',
        }}
      >
        {!value && <Camera className="h-6 w-6 text-slate-500" />}
        <span className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 grid place-items-center transition text-[11px] text-white uppercase tracking-wider">
          Change
        </span>
      </button>
      <div className="flex-1 min-w-0">
        <div className="text-sm text-slate-900 font-medium">Profile photo</div>
        <div className="text-xs text-slate-500 mt-0.5">
          Square image works best. We crop to a circle in your preview.
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => ref.current?.click()}
            className="text-xs px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 transition"
          >
            {value ? 'Replace photo' : 'Upload photo'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="text-xs px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition"
            >
              Remove
            </button>
          )}
        </div>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={handle} />
      </div>
    </div>
  );
}

// ---------- BulletList (line items with add/remove) ----------
type BulletListProps = {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  icon?: LucideIcon;
};
export function BulletList({ value, onChange, placeholder, icon: Icon }: BulletListProps) {
  return (
    <div className="space-y-2">
      {value.map((b, i) => (
        <label key={i} className="field items-start pt-3 group">
          <GripVertical className="h-4 w-4 text-slate-400 mt-0.5 opacity-60" />
          <textarea
            value={b}
            rows={2}
            onChange={(e) => {
              const next = [...value];
              next[i] = e.target.value;
              onChange(next);
            }}
            placeholder={placeholder}
            className="flex-1"
          />
          <button
            type="button"
            onClick={() => onChange(value.filter((_, idx) => idx !== i))}
            className="text-slate-400 hover:text-rose-500 mt-0.5 transition"
            aria-label="Remove"
          >
            <X className="h-4 w-4" />
          </button>
        </label>
      ))}
      <button
        type="button"
        onClick={() => onChange([...value, ''])}
        className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-md bg-white border border-dashed border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400 transition"
      >
        <Plus className="h-3 w-3" /> Add bullet
      </button>
    </div>
  );
}

// ---------- TagListField (chips) ----------
type TagListFieldProps = {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
};
export function TagListField({ value, onChange, placeholder, suggestions }: TagListFieldProps) {
  const add = (raw: string) => {
    const v = raw.trim();
    if (!v) return;
    if (value.includes(v)) return;
    onChange([...value, v]);
  };
  return (
    <div className="py-1 transition">
      <div className="flex flex-wrap gap-x-2 gap-y-1.5 pb-2 border-b border-slate-200 focus-within:border-slate-900">
        {value.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 text-[12.5px] text-slate-900"
          >
            {t}
            <button
              type="button"
              onClick={() => onChange(value.filter((x) => x !== t))}
              className="text-slate-400 hover:text-slate-700"
              aria-label={`Remove ${t}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              add((e.target as HTMLInputElement).value);
              (e.target as HTMLInputElement).value = '';
            } else if (
              e.key === 'Backspace' &&
              (e.target as HTMLInputElement).value === ''
            ) {
              onChange(value.slice(0, -1));
            }
          }}
          placeholder={placeholder}
          className="flex-1 min-w-[120px] bg-transparent outline-none text-sm placeholder:text-slate-400 pt-1"
        />
      </div>
      {suggestions && suggestions.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestions
            .filter((s) => !value.includes(s))
            .slice(0, 12)
            .map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => add(s)}
                className="text-[11px] px-2 py-1 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition"
              >
                + {s}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

// ---------- ItemShell (card wrapper for repeatable items) ----------
type ItemShellProps = {
  index: number;
  title: string;
  subtitle?: string;
  onRemove?: () => void;
  children?: ReactNode;
};
export function ItemShell({ index, title, subtitle, onRemove, children }: ItemShellProps) {
  return (
    <div className="rounded-xl p-4 bg-white border border-slate-200 transition hover:border-slate-300">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-[10px] tracking-widest uppercase text-slate-500 font-medium">
            #{index + 1}
          </div>
          <div className="text-slate-900 font-medium leading-tight">{title || 'Untitled'}</div>
          {subtitle ? <div className="text-xs text-slate-500 mt-0.5">{subtitle}</div> : null}
        </div>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-xs text-slate-500 hover:text-rose-500 transition flex items-center gap-1"
          >
            <X className="h-3 w-3" /> Remove
          </button>
        )}
      </div>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

// ---------- AddItemButton ----------
export function AddItemButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-3 group w-full px-4 py-3 rounded-xl border border-dashed border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-400 text-slate-700 transition flex items-center justify-center gap-2"
    >
      <span className="h-7 w-7 rounded-md bg-slate-900 grid place-items-center">
        <Plus className="h-3.5 w-3.5 text-white" />
      </span>
      <span className="text-sm">{label}</span>
    </button>
  );
}
