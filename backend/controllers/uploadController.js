import fs from "fs";
import Document from "../models/Document.js";
import { parsePDF } from "../utils/pdfParser.js";
import chunkText from "../rag/chunker.js";
import { getEmbedding } from "../config/ollama.js";

export const uploadReport = async (req, res) => {
  try {
    // 🔹 1. PDF → Text
    const text = await parsePDF(req.file.path);

    // 🔹 2. Text → Chunks
    const chunks = chunkText(text);

    // 🔹 3. Chunk → Embedding → MongoDB
    for (const chunk of chunks) {
      const embedding = await getEmbedding(chunk);
      await new Document({
        text: chunk,
        embedding
      }).save();
    }

    // 🔹 4. Delete uploaded PDF
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      message: "Report processed & stored",
      chunksStored: chunks.length
    });

  } catch (error) {
    console.error("❌ Upload Controller Error:", error);
    res.status(500).json({ error: "Report processing failed" });
  }
};
