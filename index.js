require("dotenv").config();
const OpenAI = require("openai");
const tools = require("./tools");

const client = new OpenAI();

async function run() {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: "Open example.com" }],
    tools: [
      {
        type: "function",
        function: {
          name: "open_page",
          parameters: {
            type: "object",
            properties: {
              url: { type: "string" }
            },
            required: ["url"]
          }
        }
      }
    ]
  });

  const toolCall = response.choices[0].message.tool_calls?.[0];

  if (toolCall) {
    const args = JSON.parse(toolCall.function.arguments);
    const result = await tools.open_page(args);
    console.log(result);
  }
}

run();