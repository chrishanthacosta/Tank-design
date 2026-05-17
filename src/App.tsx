import { Scene } from './scene/Scene';
import { TopBar } from './ui/TopBar';
import { Sidebar } from './ui/Sidebar';
import { SidePanel } from './ui/SidePanel';
import { AboutModal } from './ui/AboutModal';

export default function App() {
  return (
    <div className="h-full flex flex-col">
      <TopBar />
      <div className="flex-1 flex relative overflow-hidden">
        <Sidebar />
        <main className="flex-1 relative">
          <Scene />
          <SidePanel />
        </main>
      </div>
      <AboutModal />
    </div>
  );
}
