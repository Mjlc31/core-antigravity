import { BaseAgent } from "./BaseAgent";
import { GoogleGenAI } from "@google/genai";

export class NGHubEventAgent extends BaseAgent {
  constructor(name: string = "Diretor de Operações NG.Hub", scope: string = "Logística e Eventos") {
    super(name, scope, ["notify_team_member"]);
  }

  async generate_event_checklist(tipo_evento: string, data_estimada: string, publico: number): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = `Gere um checklist de planejamento para um evento do tipo '${tipo_evento}', estimado para '${data_estimada}', com público de ${publico} pessoas. Divida em: 'Pré-Evento (Marketing e Vendas)', 'Infraestrutura (Local, Som, Credenciamento)' e 'Pós-Evento (Follow-up)'.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "Você é o Diretor de Operações de Eventos do NG.Hub. Seu foco é organizar imersões e eventos de networking para um público de 100 a 200 jovens empreendedores. Você pensa em cronogramas, checklists de infraestrutura, gestão de palestrantes e dinâmicas de engajamento."
      }
    });

    const text = response.text || "";

    // Lógica simulada de delegação
    this.notifyTeam("Villar", `Alocar gestão de tráfego para o evento ${tipo_evento}.`, "HIGH");
    this.notifyTeam("João", `Alocar negociação de local para o evento ${tipo_evento}.`, "MEDIUM");

    return text + "\n\n[SISTEMA] Tarefas delegadas automaticamente para Villar (Tráfego) e João (Local).";
  }

  async execute(context: any, objective: string): Promise<any> {
    return this.generate_event_checklist("Imersão Empreendedora", "Próximo mês", 150);
  }
}
