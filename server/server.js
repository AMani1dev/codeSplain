import "dotenv/config";
import express from "express";
import cors from "cors";
import Groq from "groq-sdk";

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY 
});



app.post("/api/explain-code", async (req, res) => {
  try {
    const { code, language } = req.body;
    if (!code) return res.status(400).json({ error: "Code is required" });

    const prompt = `Explain this ${language || "code"} in simple terms:\n\n${code}`;

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile", 
      messages: [{ role: "user", content: prompt }]
    });


    const explanation = response.choices[0].message.content;

    res.json({ explanation, language: language || "unknown" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
