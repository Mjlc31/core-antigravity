import express from "express";
import { createServer as createViteServer } from "vite";
import { llmRouter } from "./server/router/llm_router";
import { spawnAgent } from "./server/agents/AgentSpawner";
import { save_interaction, get_client_context } from "./server/memory/memory_core";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.post("/api/v1/command", async (req, res) => {
    try {
      const { transcript, clientId = "default_client" } = req.body;
      if (!transcript) {
        return res.status(400).json({ error: "Transcript is required" });
      }

      console.log(`[C.O.R.E.] Recebido comando: "${transcript}"`);

      // Salva a interação na memória
      save_interaction(clientId, `User: ${transcript}`);

      // Busca o contexto do cliente
      const clientContext = get_client_context(clientId);

      // 1. Route the intent
      const routingResult = await llmRouter(transcript, clientContext);
      console.log(`[C.O.R.E.] Roteamento concluído:`, routingResult);
      
      // 2. Handle the routed intent
      let responseMessage = "";
      let agentData = null;
      let executionResult = null;

      if (routingResult.categoria === "CRIAÇÃO DE AGENTE") {
        const agent = spawnAgent(routingResult.parametros);
        agentData = {
          id: agent.id,
          name: agent.name,
          task: routingResult.parametros.escopo || "Tarefa não definida",
          status: "Active"
        };
        
        // Executa o agente recém-criado
        executionResult = await agent.execute({ clientContext }, transcript);
        responseMessage = `Agente ${agent.name} criado e executado com sucesso.`;
        
        // Salva o resultado na memória
        save_interaction(clientId, `Agent (${agent.name}): ${JSON.stringify(executionResult)}`);

      } else if (routingResult.categoria === "AÇÃO DIRETA") {
        responseMessage = `Ação direta processada: ${JSON.stringify(routingResult.parametros)}`;
      } else if (routingResult.categoria === "CONSULTA DE DADOS") {
        responseMessage = `Consulta de dados processada: ${JSON.stringify(routingResult.parametros)}`;
      } else {
        responseMessage = `Comando não compreendido ou categoria inválida.`;
      }

      res.json({ 
        status: "ok", 
        routing: routingResult,
        message: responseMessage,
        agent: agentData,
        result: executionResult
      });
    } catch (error) {
      console.error("Error processing command:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
