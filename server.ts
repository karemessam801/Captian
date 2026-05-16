import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/quote", async (req, res) => {
  try {
    const quote = req.body;
    console.log("Received Quote Request:", JSON.stringify(quote, null, 2));

    // Here you would typically save to a DB or send an email
    // For now, we simulate success
    res.status(201).json({ 
      success: true, 
      message: "تم استلام طلبك بنجاح. سنتواصل معك قريباً.",
      reference: Math.random().toString(36).substring(7).toUpperCase()
    });
  } catch (error) {
    console.error("Quote Error:", error);
    res.status(500).json({ error: "خطأ في معالجة الطلب" });
  }
});

// AI Helper for SEO descriptions or search (Internal use)
app.post("/api/generate-description", async (req, res) => {
  try {
    const { productName } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `اكتب وصف تسويقي جذاب واحترافي لموديل حذاء حريمي اسمه "${productName}" لمصنع أحذية في مصر. ركز على الجودة والراحة وتجار الجملة.`,
    });
    res.json({ description: response.text });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate AI content" });
  }
});

async function startServer() {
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
