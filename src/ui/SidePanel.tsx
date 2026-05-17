import { useViewerStore } from '../store/useViewerStore';
import { PARTS } from '../design/geometry';

export function SidePanel() {
  const selection = useViewerStore((s) => s.selection);
  const setSelection = useViewerStore((s) => s.setSelection);
  if (!selection) return null;
  const meta = PARTS[selection.partId];
  if (!meta) return null;

  return (
    <aside className="absolute top-4 right-4 w-72 bg-white shadow-xl border border-slate-200 rounded-lg p-4 z-20">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-cyan-700 font-semibold">Selected</p>
          <h3 className="text-base font-semibold text-slate-900 leading-tight">{meta.name}</h3>
          {selection.unitIndex !== undefined && (
            <p className="text-xs text-slate-500">Unit #{selection.unitIndex + 1} of 13</p>
          )}
        </div>
        <button
          onClick={() => setSelection(null)}
          className="text-slate-400 hover:text-slate-700 text-lg leading-none"
          aria-label="Close"
        >
          ×
        </button>
      </div>

      <div className="mt-3 space-y-2 text-sm text-slate-700">
        {meta.rls && (
          <Row label="Top / Bottom RL">
            <span className="font-mono">
              {meta.rls.top !== undefined ? `${meta.rls.top.toFixed(2)} m` : '—'} /{' '}
              {meta.rls.bottom !== undefined ? `${meta.rls.bottom.toFixed(2)} m` : '—'}
            </span>
          </Row>
        )}
        <Row label="Dimensions">
          <span className="font-mono">{meta.dims}</span>
        </Row>
        {meta.rcNote && (
          <Row label="Reinforcement">
            <span className="font-mono text-xs">{meta.rcNote}</span>
          </Row>
        )}
        {meta.description && <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">{meta.description}</p>}
      </div>
    </aside>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-slate-400">{label}</p>
      <p className="text-sm">{children}</p>
    </div>
  );
}
