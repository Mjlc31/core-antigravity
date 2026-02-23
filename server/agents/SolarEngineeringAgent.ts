import { BaseAgent } from "./BaseAgent";
import { GoogleGenAI } from "@google/genai";

export class SolarEngineeringAgent extends BaseAgent {
  constructor(name: string = "Engenheiro Solar Sênior", scope: string = "Dimensionamento Fotovoltaico Quark") {
    super(name, scope, ["notify_team_member"]);
  }

  async calculate_system(consumo_mensal_kwh: number, hsp: number, potencia_painel_w: number): Promise<any> {
    const eficiencia = 0.80;
    const potencia_kwp = consumo_mensal_kwh / (hsp * 30 * eficiencia);
    const quantidade_paineis = Math.ceil((potencia_kwp * 1000) / potencia_painel_w);

    const dados_tecnicos = {
      consumo_mensal_kwh,
      hsp,
      potencia_painel_w,
      potencia_kwp_necessaria: potencia_kwp.toFixed(2),
      quantidade_paineis
    };

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = `Gere um parecer técnico curto (1 parágrafo) sugerindo o melhor arranjo para um sistema fotovoltaico com os seguintes dados: ${JSON.stringify(dados_tecnicos)}. Fale como um Engenheiro de Energia Sênior da Quark Energia.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "Você é um Engenheiro de Energia Sênior da Quark Energia. Sua função é receber dados brutos de consumo e localização, e realizar o dimensionamento preciso de sistemas fotovoltaicos. Você é rigoroso com perdas técnicas (eficiência padrão de 80%) e entende profundamente de inversores e painéis."
      }
    });

    return {
      dados_tecnicos,
      parecer_tecnico: response.text
    };
  }

  async execute(context: any, objective: string): Promise<any> {
    // Extrai parâmetros do objetivo (mock simples para o exemplo)
    // Em um cenário real, usaríamos o LLM para extrair esses números do 'objective'
    const consumo = 1000; // kWh
    const hsp = 5.0; // horas de sol pleno
    const potencia_painel = 550; // W
    return this.calculate_system(consumo, hsp, potencia_painel);
  }
}
