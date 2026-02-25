import Document from "../models/Document.js";
import { cosineSimilarity } from "./similarity.js";

export const retrieveTopChunks = async (queryEmbedding, topK = 3) => {
  const docs = await Document.find();
  const scored = docs.map(doc => ({
    text: doc.text,
    score: cosineSimilarity(queryEmbedding, doc.embedding)
  }));

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map(d => d.text);
};
