import { NavRail } from './components/NavRail';
import { FormPanel } from './components/FormPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { TopBar } from './components/TopBar';
import { useScrollSpy } from './store';

export default function App() {
  useScrollSpy();
  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col text-ink-100">
      <TopBar />
      <div className="flex flex-1 min-h-0">
        <NavRail />
        <FormPanel />
        <PreviewPanel />
      </div>
    </div>
  );
}
