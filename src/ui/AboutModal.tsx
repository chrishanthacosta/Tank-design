import { useViewerStore } from '../store/useViewerStore';
import { DESIGN } from '../design/kachchimaduwa';

export function AboutModal() {
  const open = useViewerStore((s) => s.aboutOpen);
  const setOpen = useViewerStore((s) => s.setAboutOpen);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 bg-black/40 z-30 grid place-items-center"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-slate-900">About this viewer</h2>
        <p className="text-sm text-slate-600 mt-2">
          Read-only 3D visualisation of the Kachchimaduwa Tank PKW spillway detail design.
        </p>
        <ul className="text-xs text-slate-700 mt-4 space-y-1">
          <li>
            <strong>Project:</strong> {DESIGN.project}
          </li>
          <li>
            <strong>Typology:</strong> Type {DESIGN.weir.typology} (downstream overhang only)
          </li>
          <li>
            <strong>Width:</strong> W = {DESIGN.weir.W} m, {DESIGN.weir.N} units
          </li>
          <li>
            <strong>Crest / FSL:</strong> RL {DESIGN.levels.crestFSL} m MSL
          </li>
          <li>
            <strong>Source:</strong> Kachchimaduwa_PKW_Design_Memo.md
          </li>
          <li>
            <strong>Revision:</strong> {DESIGN.revisionDate}
          </li>
        </ul>
        <div className="mt-5 flex justify-end">
          <button
            onClick={() => setOpen(false)}
            className="px-3 py-1.5 text-sm bg-cyan-700 text-white rounded hover:bg-cyan-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
