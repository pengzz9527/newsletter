import fetch from "node-fetch";
import fs from "fs";

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

async function runAIUpdate() {
  const prompt = `Rewrite the newsletter landing page content to include fresh AI & Tech insights for this week. Provide both English and Chinese versions.`;

  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const aiContent = data.choices?.[0]?.message?.content || "";

  fs.writeFileSync("content/newsletter.json", JSON.stringify({ updated: new Date(), content: aiContent }, null, 2));
  console.log("✅ Newsletter content updated by DeepSeek AI.");
}

runAIUpdate();