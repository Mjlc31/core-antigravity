import { Activity, Box, Database, ShieldAlert, Zap, FileText } from 'lucide-react';
import { useCore } from '../context/CoreContext';
import { motion, AnimatePresence } from 'motion/react';

const iconMap: Record<string, any> = {
  Box, Zap, ShieldAlert, Database, FileText,
};

export function ActiveAgentsGrid() {
  const { activeAgents } = useCore();

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.01]">
        <div className="flex items-center gap-3">
          <Activity className="w-4 h-4 text-zinc-400" />
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-zinc-400 uppercase">Active Agents</h2>
        </div>
        <div className="text-[10px] font-mono text-zinc-500 tracking-widest">
          {activeAgents.length} ONLINE
        </div>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto space-y-4 overflow-x-hidden">
        <AnimatePresence>
          {activeAgents.map((agent) => {
            const Icon = iconMap[agent.iconName] || Box;
            return (
              <motion.div 
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="relative group p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 group-hover:bg-white/[0.05] transition-colors">
                      <Icon className="w-4 h-4 text-zinc-300" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-zinc-200 tracking-tight">{agent.name}</h3>
                      <div className="text-[10px] font-mono text-zinc-500 mt-0.5">{agent.id}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${agent.statusColor} ${agent.statusGlow}`} />
                  </div>
                </div>
                
                <p className="text-[12px] text-zinc-400 mb-4 leading-relaxed font-light">
                  {agent.task}
                </p>
                
                {/* Minimalist Progress bar */}
                <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-zinc-300 relative transition-all duration-1000 ease-out"
                    style={{ width: `${agent.progress}%` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
