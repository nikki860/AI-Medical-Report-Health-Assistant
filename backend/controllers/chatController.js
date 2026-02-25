import { getEmbedding, askOllama } from "../config/ollama.js";
import { retrieveTopChunks } from "../rag/retriever.js";
import Chat from "../models/Report.js";

export const chatWithAI = async (req, res) => {
  const { question } = req.body;

  const queryEmbedding = await getEmbedding(question);
  const contextChunks = await retrieveTopChunks(queryEmbedding);

  const prompt = `
You are a medical report assistant.
Use ONLY the context below.

Context:
${contextChunks.join("\n")}

Question:
${question}

Explain in simple language.
Add disclaimer: Not medical advice.
`;

  const answer = await askOllama(prompt);
  await Chat.create({ question, answer });

  res.json({ answer });
};
