import { BaseAgent } from "./BaseAgent";
import { CopywriterAgent } from "./CopywriterAgent";
import { SolarEngineeringAgent } from "./SolarEngineeringAgent";
import { NGHubEventAgent } from "./NGHubEventAgent";

// Dicionário de memória para agentes ativos
const activeAgents: Record<string, BaseAgent> = {};

export function spawnAgent(parametros: any): BaseAgent {
  const tipo = parametros.tipo_agente?.toLowerCase() || "";
  const nome = parametros.nome_agente || "Agente Genérico";
  const escopo = parametros.escopo || "Escopo não definido";

  let newAgent: BaseAgent;

  if (tipo.includes("copy") || tipo.includes("comunicação") || tipo.includes("redator") || escopo.toLowerCase().includes("copy")) {
    newAgent = new CopywriterAgent(nome, escopo);
  } else if (tipo.includes("engenheir") || tipo.includes("solar") || tipo.includes("quark") || escopo.toLowerCase().includes("energia")) {
    newAgent = new SolarEngineeringAgent(nome, escopo);
  } else if (tipo.includes("evento") || tipo.includes("logística") || tipo.includes("ng.hub") || escopo.toLowerCase().includes("evento")) {
    newAgent = new NGHubEventAgent(nome, escopo);
  } else {
    // Agente genérico (mock)
    newAgent = new class extends BaseAgent {
      async execute(context: any, objective: string): Promise<any> {
        return `Executando tarefa genérica: ${objective}`;
      }
    }(nome, escopo, ["web_search"]);
  }

  activeAgents[newAgent.id] = newAgent;
  console.log(`[SPAWNER] Agente ${newAgent.name} (${newAgent.id}) criado e registrado.`);
  
  return newAgent;
}

export function getActiveAgents() {
  return Object.values(activeAgents);
}
