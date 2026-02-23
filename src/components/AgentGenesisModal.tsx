import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import { useCore } from '../context/CoreContext';

interface AgentGenesisModalProps {
  isOpen: boolean;
  agentData?: any;
  onComplete: () => void;
}

export function AgentGenesisModal({ isOpen, agentData, onComplete }: AgentGenesisModalProps) {
  const [step, setStep] = useState(0);
  const { addLog, spawnAgent } = useCore();

  useEffect(() => {
    if (!isOpen) {
      setStep(0);
      return;
    }

    let timeout1: NodeJS.Timeout;
    let timeout2: NodeJS.Timeout;
    let timeout3: NodeJS.Timeout;

    timeout1 = setTimeout(() => {
      setStep(1);
      addLog('Analyzing orchestration demand...', 'SYSTEM');
    }, 1000);

    timeout2 = setTimeout(() => {
      setStep(2);
      addLog('Allocating neural pathways...', 'SYSTEM');
    }, 3000);

    timeout3 = setTimeout(() => {
      setStep(3);
      addLog('Initializing Agent protocols...', 'NETWORK');
      
      setTimeout(() => {
        const name = agentData?.name || 'Unknown Agent';
        const task = agentData?.task || 'Awaiting instructions';
        const isCopy = name.toLowerCase().includes('copy') || task.toLowerCase().includes('copy');

        spawnAgent({
          name: name,
          iconName: isCopy ? 'FileText' : 'Zap',
          status: 'Active',
          statusColor: 'bg-zinc-200',
          statusGlow: 'shadow-[0_0_15px_rgba(255,255,255,0.4)]',
          task: task,
          progress: 0,
        });
        addLog(`Agent ${name} successfully initialized.`, 'SPAWN');
        onComplete();
      }, 1500);
    }, 4500);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, [isOpen, onComplete, addLog, spawnAgent, agentData]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-2xl transition-all">
      <div className="w-[480px] bg-white/[0.02] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 p-6 border-b border-white/5 bg-white/[0.01]">
          <Terminal className="w-4 h-4 text-zinc-400" />
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-zinc-400 uppercase">Agent Compilation</h2>
          <div className="ml-auto flex gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
          </div>
        </div>
        
        {/* Body */}
        <div className="p-8 font-mono text-[11px] space-y-5">
          <div className={`transition-all duration-700 transform ${step >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            <span className="text-zinc-600">[0.000s]</span> <span className="text-zinc-300 ml-2">Analyzing orchestration demand...</span>
          </div>
          <div className={`transition-all duration-700 transform ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            <span className="text-zinc-600">[1.042s]</span> <span className="text-zinc-300 ml-2">Allocating neural pathways...</span>
          </div>
          <div className={`transition-all duration-700 transform ${step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            <span className="text-zinc-600">[3.105s]</span> <span className="text-zinc-200 ml-2 font-medium">Initializing Agent protocols...</span>
          </div>
          
          <div className="pt-6 flex items-center gap-3 text-zinc-400 animate-pulse">
            <div className="w-1.5 h-4 bg-zinc-400" />
            <span className="tracking-widest uppercase text-[10px]">Processing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
