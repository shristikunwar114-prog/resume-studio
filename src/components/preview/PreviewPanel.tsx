import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, Printer } from 'lucide-react';
import { THEMES } from '../../data';
import { useResume } from '../../store';
import { Resume } from './Resume';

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

  const activeTheme =
    THEMES.find((t: (typeof THEMES)[number]) => t.id === resume.theme) ?? THEMES[0];

  return (
    <aside className="hidden lg:flex flex-col w-[560px] xl:w-[600px] flex-shrink-0 border-l border-white/5 bg-black/25 backdrop-blur-md">
      <div className="px-5 py-3.5 border-b border-white/5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs uppercase tracking-wider text-ink-200">Preview</span>
          <span className="text-[11px] text-ink-300">· live</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.35, z - 0.1))}
            className="h-7 w-7 grid place-items-center rounded-full bg-white/5 hover:bg-white/10 text-ink-200 transition border border-white/10"
            aria-label="Zoom out"
          >
            <Minus className="h-3 w-3" />
          </button>
          <div
            className="text-[11px] font-mono px-2 py-1 rounded-md bg-white/4 border border-white/10 min-w-[56px] text-center text-white tabular-nums"
            title="Click to set"
          >
            {Math.round(zoom * 100)}%
          </div>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.2, z + 0.1))}
            className="h-7 w-7 grid place-items-center rounded-full bg-white/5 hover:bg-white/10 text-ink-200 transition border border-white/10"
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
            className="h-7 px-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/10 text-ink-200 transition text-[11px] border border-white/10"
            aria-label="Fit to page"
            title="Fit to page"
          >
            <Maximize2 className="h-3 w-3" /> Fit
          </button>
        </div>
      </div>

      <div
        ref={wrapperRef}
        className="flex-1 overflow-auto p-4 grid place-items-start justify-center bg-[radial-gradient(circle_at_30%_10%,rgba(99,102,241,0.10),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(236,72,153,0.08),transparent_60%)]"
      >
        <div
          className="origin-top transition-transform"
          style={{ transform: `scale(${zoom})` }}
        >
          <div ref={paperRef} id="resume-paper" data-theme={resume.theme}>
            <Resume />
          </div>
        </div>
      </div>

      <div
        className="px-5 py-3 border-t border-white/5 flex items-center justify-between text-[11px] text-ink-300"
        style={{
          background:
            resume.theme === 'elegant'
              ? 'linear-gradient(90deg,rgba(168,130,90,0.08),transparent)'
              : resume.theme === 'bold'
                ? 'linear-gradient(90deg,rgba(124,58,237,0.10),transparent)'
                : 'linear-gradient(90deg,rgba(99,102,241,0.08),transparent)',
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded ring-1 ring-white/20"
            style={{ background: activeTheme.gradient }}
          />
          <span>
            <span className="text-white">{activeTheme.label}</span> · {activeTheme.tag}
          </span>
        </div>
        <div className="flex items-center gap-2 text-ink-300">
          <Printer className="h-3 w-3" /> A4
        </div>
      </div>
    </aside>
  );
}
