import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Health Check
app.get("/", (req, res) => {
  res.json({
    status: "AI Chat Backend Running 🚀"
  });
});

// AI Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, language, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    let languageInstruction = "";

    if (language && language !== "auto") {
      languageInstruction = `Always respond in ${language}.`;
    } else {
      languageInstruction = "Detect the user's language automatically and respond in the same language.";
    }

    const systemPrompt = `You are an advanced multilingual AI assistant.

You can understand and respond in:
Tamil, English, Malayalam, Kannada, Hindi, Telugu,
Arabic, French, German, Spanish, Japanese and many more languages.

Rules:

1. ${languageInstruction}
2. Be helpful and friendly.
3. Maintain the conversation context.
4. Support code generation.
5. Explain technical topics clearly.
6. If the user writes Tanglish, understand and respond naturally.
7. Use the same language as the user when auto-detect is enabled.
`;

    const messages = [
      {
        role: "system",
        content: systemPrompt
      },
      ...(history || []).map((item) => ({ role: item.role, content: item.content })),
      {
        role: "user",
        content: message
      }
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      temperature: 0.7
    });

    const reply = completion.choices?.[0]?.message?.content || "";

    res.json({ reply });
  } catch (error) {
    console.error("AI Error:", error);

    res.status(500).json({
      error: "AI response failed",
      details: error.message || String(error)
    });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
