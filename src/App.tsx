import { TerminalLog } from './components/TerminalLog';
import { CoreHub } from './components/CoreHub';
import { ActiveAgentsGrid } from './components/ActiveAgentsGrid';
import { CoreProvider } from './context/CoreContext';

export default function App() {
  return (
    <CoreProvider>
      <div className="h-screen w-screen overflow-hidden bg-black text-zinc-300 flex p-6 gap-6 font-sans selection:bg-white/20">
        {/* Subtle ambient lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.03] blur-[120px] rounded-full pointer-events-none" />
        
        {/* Left Column: Terminal (25%) */}
        <div className="w-1/4 h-full relative z-10 rounded-[2rem] overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-3xl shadow-2xl flex flex-col">
          <TerminalLog />
        </div>

        {/* Center Column: Core Hub (50%) */}
        <div className="w-2/4 h-full relative z-10 flex flex-col">
          <CoreHub />
        </div>

        {/* Right Column: Active Agents (25%) */}
        <div className="w-1/4 h-full relative z-10 rounded-[2rem] overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-3xl shadow-2xl flex flex-col">
          <ActiveAgentsGrid />
        </div>
      </div>
    </CoreProvider>
  );
}
