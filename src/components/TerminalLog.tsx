import { Terminal } from 'lucide-react';
import { useCore } from '../context/CoreContext';
import { useEffect, useRef } from 'react';

export function TerminalLog() {
  const { logs } = useCore();
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 p-6 border-b border-white/5 bg-white/[0.01]">
        <Terminal className="w-4 h-4 text-zinc-400" />
        <h2 className="text-[11px] font-semibold tracking-[0.2em] text-zinc-400 uppercase">System Log</h2>
      </div>
      <div className="flex-1 p-6 overflow-y-auto font-mono text-[11px] space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-4 leading-relaxed opacity-80 hover:opacity-100 transition-opacity">
            <span className="text-zinc-600 shrink-0">{log.time}</span>
            <span className={`shrink-0 ${log.color} font-medium`}>{log.type}</span>
            <span className="text-zinc-400">{log.message}</span>
          </div>
        ))}
        <div className="flex gap-4 leading-relaxed animate-pulse mt-4" ref={logsEndRef}>
          <span className="text-zinc-600">_</span>
        </div>
      </div>
    </div>
  );
}
