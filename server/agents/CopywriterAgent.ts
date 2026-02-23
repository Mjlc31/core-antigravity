import { BaseAgent } from "./BaseAgent";
import { GoogleGenAI } from "@google/genai";

export class CopywriterAgent extends BaseAgent {
  constructor(name: string = "Copywriter Sênior", scope: string = "Comunicação e Copywriting") {
    super(name, scope, ["notify_team_member"]);
  }

  async generate_copy(contexto: string, objetivo: string): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `Contexto: ${contexto}\nObjetivo: ${objetivo}\n\nEscreva o copy solicitado.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "Você é um Copywriter Sênior. Sua escrita é afiada, direta, sem jargões corporativos chatos e focada em conversão. Você utiliza técnicas de copywriting focadas no estilo de Ícaro de Carvalho: textos que parecem conversas reais, gatilhos de prova social fortes, chamadas para ação claras e uma postura de autoridade."
      }
    });

    const text = response.text;
    if (!text) throw new Error("Falha ao gerar copy.");
    
    // Simula uma decisão autônoma do agente de notificar alguém após terminar
    if (objetivo.toLowerCase().includes("vendas") || objetivo.toLowerCase().includes("comercial")) {
      this.notifyTeam("Anderson", `Copy gerado para: ${objetivo}`, "MEDIUM");
    }

    return text;
  }

  async execute(context: any, objective: string): Promise<any> {
    return this.generate_copy(JSON.stringify(context), objective);
  }
}
