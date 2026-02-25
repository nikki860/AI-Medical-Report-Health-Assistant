import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import  connectDB  from "./config/db.js";
import uploadRoutes from "./routes/upload.js";
import chatRoutes from "./routes/chat.js";

dotenv.config();
connectDB();

const app = express();

// ---------- Middlewares ----------
app.use(cors());
app.use(express.json());

// ---------- Routes ----------
app.use("/upload", uploadRoutes);
app.use("/chat", chatRoutes);

// ---------- Test Route (optional but recommended) ----------
app.get("/", (req, res) => {
  res.send("🩺 AI Medical Assistant Backend Running");
});

// ---------- Server Start ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
