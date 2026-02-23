import React, { useState } from 'react';
import { Mic } from 'lucide-react';
import { useCore } from '../context/CoreContext';
import { AgentGenesisModal } from './AgentGenesisModal';
import { sendCommandToCore } from '../services/coreApi';

export function CoreHub() {
  const { systemStatus, setSystemStatus, addLog } = useCore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [command, setCommand] = useState('');
  const [pendingAgentData, setPendingAgentData] = useState<any>(null);

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    addLog(`Command received: "${command}"`, 'INFO');
    setSystemStatus('Processing');
    
    try {
      const data = await sendCommandToCore(command);
      
      if (data.routing?.categoria === 'CRIAÇÃO DE AGENTE') {
        setPendingAgentData(data.agent);
        setIsModalOpen(true);
        
        if (data.result) {
          setTimeout(() => {
            const resultText = typeof data.result === 'string' 
              ? data.result.substring(0, 100) + '...' 
              : JSON.stringify(data.result).substring(0, 100) + '...';
            addLog(`Execution Result: ${resultText}`, 'SYSTEM');
          }, 5000);
        }
      } else {
        addLog(data.message || 'Command processed.', 'SYSTEM');
        setSystemStatus('Idle');
      }
    } catch (error) {
      addLog('Server processing error.', 'ERROR');
      setSystemStatus('Idle');
    }
    
    setCommand('');
  };

  const handleMicClick = () => {
    if (systemStatus === 'Listening') {
      setSystemStatus('Idle');
      addLog('Microphone deactivated.', 'INFO');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      addLog('Web Speech API is not supported in this browser.', 'ERROR');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setSystemStatus('Listening');
      addLog('Microphone active. Awaiting voice command...', 'INFO');
    };

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      addLog(`Voice captured: "${transcript}"`, 'INFO');
      setSystemStatus('Processing');
      
      // Auto-submit the voice command
      try {
        const data = await sendCommandToCore(transcript);
        
        if (data.routing?.categoria === 'CRIAÇÃO DE AGENTE') {
          setPendingAgentData(data.agent);
          setIsModalOpen(true);
          
          if (data.result) {
            setTimeout(() => {
              const resultText = typeof data.result === 'string' 
                ? data.result.substring(0, 100) + '...' 
                : JSON.stringify(data.result).substring(0, 100) + '...';
              addLog(`Execution Result: ${resultText}`, 'SYSTEM');
            }, 5000);
          }
        } else {
          addLog(data.message || 'Command processed.', 'SYSTEM');
        }
      } catch (error) {
        addLog('Server processing error.', 'ERROR');
      } finally {
        setSystemStatus('Idle');
      }
    };

    recognition.onerror = (event: any) => {
      addLog(`Microphone error: ${event.error}`, 'ERROR');
      setSystemStatus('Idle');
    };

    recognition.onend = () => {
      if (systemStatus === 'Listening') {
         setSystemStatus('Idle');
      }
    };

    try {
      recognition.start();
    } catch (e) {
      addLog('Failed to start microphone.', 'ERROR');
      setSystemStatus('Idle');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full relative w-full">
      <AgentGenesisModal 
        isOpen={isModalOpen} 
        agentData={pendingAgentData}
        onComplete={() => {
          setIsModalOpen(false);
          setSystemStatus('Idle');
          setPendingAgentData(null);
        }} 
      />

      {/* Minimalist Orb / Visualizer */}
      <div className="relative flex items-center justify-center mb-20">
        {/* Ambient Glow */}
        <div className={`absolute w-64 h-64 rounded-full bg-white/[0.03] blur-3xl transition-all duration-1000 ${systemStatus !== 'Idle' ? 'scale-150 opacity-100' : 'scale-100 opacity-50'}`} />
        
        {/* Outer Ring */}
        <div className={`absolute w-72 h-72 rounded-full border border-white/10 transition-all duration-1000 ${systemStatus === 'Processing' ? 'animate-[spin_4s_linear_infinite]' : ''}`} />
        
        {/* Inner Ring */}
        <div className={`absolute w-56 h-56 rounded-full border border-white/5 transition-all duration-700 ${systemStatus === 'Listening' ? 'scale-110 border-white/20' : ''}`} />
        
        {/* Core */}
        <div className={`w-40 h-40 rounded-full bg-black border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.05)] flex items-center justify-center transition-all duration-500 z-10 ${systemStatus === 'Listening' ? 'scale-105 shadow-[0_0_60px_rgba(255,255,255,0.1)]' : ''}`}>
          <div className={`w-16 h-16 rounded-full bg-white/10 blur-xl transition-all duration-300 ${systemStatus === 'Processing' ? 'animate-pulse bg-white/20' : ''}`} />
        </div>
      </div>

      {/* Voice Command Button */}
      <button 
        type="button"
        onClick={handleMicClick}
        className="group relative flex flex-col items-center gap-6 cursor-pointer mb-12 z-20"
      >
        <div className={`relative flex items-center justify-center w-16 h-16 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-500 ${systemStatus === 'Listening' ? 'bg-white/10 scale-110 border-white/30' : 'hover:bg-white/[0.05] hover:scale-105'}`}>
          <Mic className={`w-6 h-6 transition-colors duration-300 ${systemStatus === 'Listening' ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-medium tracking-[0.3em] text-zinc-400 uppercase">
            {systemStatus === 'Listening' ? 'Listening...' : 'Press to Speak'}
          </span>
        </div>
      </button>

      {/* Simulated Command Input */}
      <form onSubmit={handleCommandSubmit} className="relative w-80 z-20">
        <input 
          type="text" 
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="Type a command..."
          className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-sm font-sans text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all text-center backdrop-blur-xl shadow-2xl"
        />
      </form>
    </div>
  );
}

