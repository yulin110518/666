import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;
  app.use(express.json());

  // API routes
  app.post("/api/assistant", async (req, res) => {
    const { message, context } = req.body;
    
    // In a real app, integrate Gemini API here.
    // For now, returning a placeholder response consistent with the role.
    res.json({ 
      response: `[课堂小助手回复]: 收到您关于“${message}”的提问。作为您的副驾驶，我建议从多维度进行分析... (Gemini integration would be here)` 
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
