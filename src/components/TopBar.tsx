import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Download, FileText, Loader2, Paintbrush } from 'lucide-react';
import { THEMES } from '../data';
import { useResume } from '../store';
import { downloadPdf } from '../utils/pdf';

export function TopBar() {
  const { resume, dispatch, saveState } = useResume();
  const [open, setOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const activeTheme = THEMES.find((t) => t.id === resume.theme) ?? THEMES[0];

  return (
    <header className="flex items-center justify-between gap-4 px-4 md:px-6 py-3 border-b border-slate-200 bg-white z-20 relative">
      <div className="flex items-center gap-2.5">
        <div className="h-8 w-8 rounded-md bg-slate-900 grid place-items-center">
          <FileText className="h-4 w-4 text-white" />
        </div>
        <div className="leading-tight">
          <div className="text-[15px] font-semibold text-slate-900">Resume Studio</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-slate-600">
          {saveState === 'saving' ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <Check className="h-3 w-3 text-emerald-600" />
          )}
          {saveState === 'saving' ? 'Saving…' : 'Saved'}
        </div>

        <div className="relative" ref={ref}>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 text-sm px-3 py-2 rounded-md bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 transition"
          >
            <span
              className="h-4 w-4 rounded-sm ring-1 ring-slate-200"
              style={{ background: activeTheme.gradient }}
            />
            <span>{activeTheme.label}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-slate-500 transition ${open ? 'rotate-180' : ''}`}
            />
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-72 rounded-lg bg-white border border-slate-200 shadow-lg p-1.5 z-30">
              <div className="px-2 pt-1 pb-2 flex items-center gap-2 text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                <Paintbrush className="h-3 w-3" /> Theme
              </div>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'setTheme', value: t.id });
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 text-left p-2 rounded-md hover:bg-slate-50 transition ${
                    resume.theme === t.id ? 'bg-slate-50' : ''
                  }`}
                >
                  <span
                    className="h-8 w-8 rounded-md ring-1 ring-slate-200"
                    style={{ background: t.gradient }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-900 font-medium">{t.label}</div>
                    <div className="text-[11px] text-slate-500 truncate">{t.tag}</div>
                  </div>
                  {resume.theme === t.id && (
                    <Check className="h-4 w-4 text-slate-900" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          disabled={downloading}
          onClick={async () => {
            setDownloading(true);
            try {
              await downloadPdf(resume.personal.fullName || 'resume');
            } finally {
              setDownloading(false);
            }
          }}
          className="inline-flex items-center gap-2 text-sm font-medium px-3.5 py-2 rounded-md bg-slate-900 hover:bg-slate-800 text-white border border-slate-900 transition disabled:opacity-70"
        >
          {downloading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {downloading ? 'Preparing…' : 'Download PDF'}
        </button>
      </div>
    </header>
  );
}
