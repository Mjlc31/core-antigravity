import { GoogleGenAI, Type } from "@google/genai";

export async function llmRouter(transcript: string, context: string = "") {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `Contexto do Cliente:\n${context}\n\nComando do Usuário:\n${transcript}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: "Você é o C.O.R.E. Sua missão é ler o comando do usuário (considerando o contexto do cliente) e classificá-lo em uma destas categorias: 1. AÇÃO DIRETA (ex: enviar email), 2. CRIAÇÃO DE AGENTE (ex: crie um agente para...), 3. CONSULTA DE DADOS. Responda apenas com um JSON contendo a categoria, a urgência e os parâmetros extraídos.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          categoria: {
            type: Type.STRING,
            description: "A categoria do comando: 'AÇÃO DIRETA', 'CRIAÇÃO DE AGENTE', ou 'CONSULTA DE DADOS'",
          },
          urgencia: {
            type: Type.STRING,
            description: "A urgência do comando: 'BAIXA', 'MÉDIA', ou 'ALTA'",
          },
          parametros: {
            type: Type.OBJECT,
            description: "Parâmetros extraídos do comando, como escopo, nome do agente, destinatário, etc.",
            properties: {
              escopo: { type: Type.STRING },
              nome_agente: { type: Type.STRING },
              tipo_agente: { type: Type.STRING },
              acao: { type: Type.STRING },
              alvo: { type: Type.STRING }
            }
          }
        },
        required: ["categoria", "urgencia", "parametros"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from LLM router");
  
  return JSON.parse(text);
}
