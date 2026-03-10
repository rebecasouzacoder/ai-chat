const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let conversation = [
  {
    role: "system",
    content: "Você é um assistente útil e responde de forma clara."
  }
];

app.post("/chat", async (req, res) => {
  try {

    const { message } = req.body;

    conversation.push({
      role: "user",
      content: message
    });

    const ollamaResponse = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3",
        messages: conversation,
        stream: true
      })
    });

    const reader = ollamaResponse.body.getReader();
    const decoder = new TextDecoder();

    res.setHeader("Content-Type", "text/plain");

    let fullResponse = "";

    while (true) {

      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value);

      const lines = chunk.split("\n").filter(Boolean);

      for (const line of lines) {

        try {

          const parsed = JSON.parse(line);

          if (parsed.message && parsed.message.content) {

            const token = parsed.message.content;

            fullResponse += token;

            res.write(token);

          }

        } catch {
          // ignora linhas quebradas do stream
        }

      }

    }

    conversation.push({
      role: "assistant",
      content: fullResponse
    });

    res.end();

  } catch (error) {

    console.error(error);
    res.status(500).end();

  }
});

app.listen(3001, () => {
  console.log("Servidor rodando em http://localhost:3001");
});