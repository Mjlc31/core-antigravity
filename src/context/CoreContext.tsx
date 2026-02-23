import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type LogType = 'SYSTEM' | 'SPAWN' | 'NETWORK' | 'INFO' | 'ERROR';

export interface LogEntry {
  id: string;
  time: string;
  type: LogType;
  message: string;
  color: string;
}

export type AgentStatus = 'Trabalhando' | 'Aguardando' | 'Finalizado' | 'Ativo' | 'Active';

export interface Agent {
  id: string;
  name: string;
  iconName: string;
  status: AgentStatus;
  statusColor: string;
  statusGlow: string;
  task: string;
  progress: number;
}

export type SystemStatus = 'Idle' | 'Listening' | 'Processing';

interface CoreContextType {
  logs: LogEntry[];
  activeAgents: Agent[];
  systemStatus: SystemStatus;
  addLog: (message: string, type: LogType) => void;
  spawnAgent: (agentData: Omit<Agent, 'id'>) => void;
  killAgent: (agentId: string) => void;
  setSystemStatus: (status: SystemStatus) => void;
}

const CoreContext = createContext<CoreContextType | undefined>(undefined);

const initialLogs: LogEntry[] = [
  { id: '1', time: '10:45:30', type: 'SYSTEM', message: 'Initializing C.O.R.E. Kernel...', color: 'text-zinc-500' },
  { id: '2', time: '10:45:32', type: 'SYSTEM', message: 'Verifying neural pathways...', color: 'text-zinc-400' },
  { id: '3', time: '10:45:35', type: 'SPAWN', message: 'Agent_Billing_v2 initialized.', color: 'text-zinc-200' },
];

const initialAgents: Agent[] = [
  {
    id: 'AG-01',
    name: 'Logistics NG.Hub',
    iconName: 'Box',
    status: 'Active',
    statusColor: 'bg-zinc-200',
    statusGlow: 'shadow-[0_0_15px_rgba(255,255,255,0.4)]',
    task: 'Optimizing delivery routes in South sector.',
    progress: 78,
  },
  {
    id: 'AG-02',
    name: 'Billing v2',
    iconName: 'Zap',
    status: 'Active',
    statusColor: 'bg-zinc-200',
    statusGlow: 'shadow-[0_0_15px_rgba(255,255,255,0.4)]',
    task: 'Processing Quark default batch.',
    progress: 45,
  }
];

const getTypeColor = (type: LogType) => {
  switch (type) {
    case 'SYSTEM': return 'text-zinc-500';
    case 'SPAWN': return 'text-zinc-200';
    case 'NETWORK': return 'text-zinc-400';
    case 'INFO': return 'text-zinc-500';
    case 'ERROR': return 'text-red-400';
    default: return 'text-zinc-500';
  }
};

export const CoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
  const [activeAgents, setActiveAgents] = useState<Agent[]>(initialAgents);
  const [systemStatus, setSystemStatus] = useState<SystemStatus>('Idle');

  const addLog = useCallback((message: string, type: LogType) => {
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    
    const newLog: LogEntry = {
      id: Math.random().toString(36).substring(7),
      time,
      type,
      message,
      color: getTypeColor(type),
    };
    
    setLogs((prev) => [...prev, newLog]);
  }, []);

  const spawnAgent = useCallback((agentData: Omit<Agent, 'id'>) => {
    const newAgent: Agent = {
      ...agentData,
      id: `AG-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    };
    setActiveAgents((prev) => [...prev, newAgent]);
  }, []);

  const killAgent = useCallback((agentId: string) => {
    setActiveAgents((prev) => prev.filter(a => a.id !== agentId));
  }, []);

  return (
    <CoreContext.Provider value={{ logs, activeAgents, systemStatus, addLog, spawnAgent, killAgent, setSystemStatus }}>
      {children}
    </CoreContext.Provider>
  );
};

export const useCore = () => {
  const context = useContext(CoreContext);
  if (context === undefined) {
    throw new Error('useCore must be used within a CoreProvider');
  }
  return context;
};
