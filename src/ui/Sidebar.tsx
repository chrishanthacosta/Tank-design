import { useViewerStore, type PresetKey } from '../store/useViewerStore';
import { DESIGN, ratingQ } from '../design/kachchimaduwa';

const PRESETS: Array<{ key: PresetKey; label: string }> = [
  { key: 'iso', label: '3D iso' },
  { key: 'plan', label: 'Plan' },
  { key: 'us', label: 'U/S elev' },
  { key: 'ds', label: 'D/S elev' },
  { key: 'sectionInlet', label: '§ Inlet' },
  { key: 'sectionOutlet', label: '§ Outlet' },
];

export function Sidebar() {
  const preset = useViewerStore((s) => s.preset);
  const setPreset = useViewerStore((s) => s.setPreset);
  const waterRL = useViewerStore((s) => s.waterRL);
  const setWaterRL = useViewerStore((s) => s.setWaterRL);
  const showRLLabels = useViewerStore((s) => s.showRLLabels);
  const toggleRLLabels = useViewerStore((s) => s.toggleRLLabels);
  const showDimLabels = useViewerStore((s) => s.showDimLabels);
  const toggleDimLabels = useViewerStore((s) => s.toggleDimLabels);
  const xray = useViewerStore((s) => s.xray);
  const toggleXray = useViewerStore((s) => s.toggleXray);
  const exploded = useViewerStore((s) => s.exploded);
  const toggleExploded = useViewerStore((s) => s.toggleExploded);

  const crest = DESIGN.levels.crestFSL;
  const minRL = crest - DESIGN.weir.P;
  const maxRL = crest + 1.98;
  const H = waterRL - crest;
  const Q = ratingQ(Math.max(0, H));

  return (
    <aside className="w-60 shrink-0 bg-white border-r border-slate-200 flex flex-col p-4 gap-5 overflow-y-auto">
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">View</h2>
        <div className="flex flex-col gap-1">
          {PRESETS.map((p) => (
            <button
              key={p.key}
              onClick={() => setPreset(p.key)}
              className={`text-left text-sm px-2 py-1.5 rounded border transition ${
                preset === p.key
                  ? 'bg-cyan-50 border-cyan-300 text-cyan-900 font-medium'
                  : 'border-transparent hover:bg-slate-100 text-slate-700'
              }`}
            >
              <span className="inline-block w-4 text-center">
                {preset === p.key ? '●' : '○'}
              </span>{' '}
              {p.label}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Water level
        </h2>
        <input
          type="range"
          min={minRL}
          max={maxRL}
          step={0.01}
          value={waterRL}
          onChange={(e) => setWaterRL(parseFloat(e.target.value))}
          className="w-full accent-cyan-600"
        />
        <div className="mt-2 text-xs font-mono text-slate-700 leading-relaxed">
          <div>H = {H.toFixed(2)} m</div>
          <div>WL = {waterRL.toFixed(2)} m MSL</div>
          <div>Q = {Q.toFixed(0)} m³/s</div>
        </div>
        <button
          onClick={() => setWaterRL(crest)}
          className="mt-2 text-xs underline text-slate-500 hover:text-slate-800"
        >
          reset to FSL
        </button>
      </section>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Display</h2>
        <Toggle label="RL labels" value={showRLLabels} onChange={toggleRLLabels} />
        <Toggle label="Dim labels" value={showDimLabels} onChange={toggleDimLabels} />
        <Toggle label="X-ray" value={xray} onChange={toggleXray} />
        <Toggle label="Exploded" value={exploded} onChange={toggleExploded} />
      </section>

      <section className="mt-auto text-[10px] text-slate-400 leading-snug border-t border-slate-100 pt-2">
        Data: Kachchimaduwa_PKW_Design_Memo.md · rev {DESIGN.revisionDate}
      </section>
    </aside>
  );
}

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700 py-1 cursor-pointer hover:text-slate-900">
      <input type="checkbox" checked={value} onChange={onChange} className="accent-cyan-600" />
      {label}
    </label>
  );
}
