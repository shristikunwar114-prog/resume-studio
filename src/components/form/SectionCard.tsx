import { type LucideIcon } from 'lucide-react';
import { type ReactNode } from 'react';

type Props = {
  id: string;
  index: number;
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  children?: ReactNode;
};

export function SectionCard({ id, index, title, description, icon: Icon, badge, children }: Props) {
  return (
    <section data-section={id} className="relative scroll-mt-6">
      <div className="rounded-xl p-5 md:p-7 bg-white border border-slate-200 hover:border-slate-300 transition">
        <div className="flex items-start gap-3 mb-5">
          <div className="h-9 w-9 rounded-lg bg-slate-100 border border-slate-200 grid place-items-center flex-shrink-0">
            <Icon className="h-4 w-4 text-slate-700" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="text-[10px] tracking-widest uppercase text-slate-500 font-medium">
                {String(index).padStart(2, '0')}
              </div>
              {badge && (
                <span className="text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                  {badge}
                </span>
              )}
            </div>
            <h2 className="text-lg font-semibold text-slate-900 mt-1 leading-tight">
              {title}
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-md">{description}</p>
          </div>
        </div>

        <div className="space-y-4">{children}</div>
      </div>
    </section>
  );
}

export function FieldGroup({
  children,
  label,
  hint,
}: {
  children: ReactNode;
  label?: string;
  hint?: string;
}) {
  return (
    <div>
      {label && (
        <div className="flex items-baseline justify-between mb-2 px-1">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
            {label}
          </div>
          {hint && <div className="text-[11px] text-slate-400">{hint}</div>}
        </div>
      )}
      <div
        className="grid gap-2.5 md:gap-3"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}
      >
        {children}
      </div>
    </div>
  );
}
