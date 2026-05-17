import { useViewerStore } from '../store/useViewerStore';

export function TopBar() {
  const setAboutOpen = useViewerStore((s) => s.setAboutOpen);
  return (
    <header className="flex items-center justify-between px-5 py-3 bg-white shadow-sm border-b border-slate-200">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-cyan-700 grid place-items-center text-white font-bold">PKW</div>
        <div>
          <h1 className="text-sm font-semibold text-slate-800 leading-tight">
            Kachchimaduwa PKW — Design Viewer
          </h1>
          <p className="text-xs text-slate-500 leading-tight">Type C Piano Key Weir, 13 units, W = 50.45 m</p>
        </div>
      </div>
      <button
        onClick={() => setAboutOpen(true)}
        className="text-slate-600 hover:text-slate-900 text-sm px-3 py-1 rounded hover:bg-slate-100"
        aria-label="About this app"
      >
        ≡ About
      </button>
    </header>
  );
}
