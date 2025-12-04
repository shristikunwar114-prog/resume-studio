import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, Printer } from 'lucide-react';
import { THEMES } from '../data';
import { useResume } from '../store';
import { Resume } from './preview/Resume';

export function PreviewPanel() {
  const { resume } = useResume();
  const paperRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.78);

  // Auto-fit zoom to wrapper width so the paper never overflows horizontally.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const measure = () => {
      const available = wrapper.clientWidth - 32; // padding
      const target = 794; // page width
      const autoFit = Math.min(1.2, Math.max(0.35, available / target));
      setZoom((z) => (Math.abs(z - 0.78) < 0.05 ? autoFit : z));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, []);

  // Force re-render once on mount to trigger auto-fit
  useEffect(() => {
    setZoom(0.78);
  }, [resume.theme]);

  const activeTheme = THEMES.find((t) => t.id === resume.theme) ?? THEMES[0];

  return (
    <aside className="hidden lg:flex flex-col w-[620px] xl:w-[720px] flex-shrink-0 border-l border-slate-200 bg-white">
      <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-xs uppercase tracking-wider text-slate-900 font-medium">Preview</span>
          <span className="text-[11px] text-slate-500">live</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.35, z - 0.1))}
            className="h-7 w-7 grid place-items-center rounded-md bg-white hover:bg-slate-50 text-slate-700 transition border border-slate-200"
            aria-label="Zoom out"
          >
            <Minus className="h-3 w-3" />
          </button>
          <div className="text-[11px] font-mono px-2 py-1 rounded-md bg-white border border-slate-200 min-w-[56px] text-center text-slate-900 tabular-nums">
            {Math.round(zoom * 100)}%
          </div>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.2, z + 0.1))}
            className="h-7 w-7 grid place-items-center rounded-md bg-white hover:bg-slate-50 text-slate-700 transition border border-slate-200"
            aria-label="Zoom in"
          >
            <Plus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => {
              const w = wrapperRef.current?.clientWidth ?? 560;
              setZoom(Math.min(1.2, Math.max(0.35, (w - 32) / 794)));
            }}
            className="h-7 px-2.5 inline-flex items-center gap-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 transition text-[11px] border border-slate-200"
            aria-label="Fit to page"
            title="Fit to page"
          >
            <Maximize2 className="h-3 w-3" /> Fit
          </button>
        </div>
      </div>

      <div
        ref={wrapperRef}
        className="flex-1 overflow-auto p-4 grid place-items-start justify-center bg-slate-100"
      >
        <div
          className="origin-top transition-transform"
          style={{ transform: `scale(${zoom})` }}
        >
          <div ref={paperRef} id="resume-paper">
            <Resume />
          </div>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600 bg-white">
        <div className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded ring-1 ring-slate-200"
            style={{ background: activeTheme.gradient }}
          />
          <span>
            <span className="text-slate-900">{activeTheme.label}</span> · {activeTheme.tag}
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Printer className="h-3 w-3" /> A4
        </div>
      </div>
    </aside>
  );
}
