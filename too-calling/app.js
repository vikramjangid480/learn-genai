import Groq from "groq-sdk";
import { tavily } from '@tavily/core';

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function main() {
  const messages = [
      {
        role: "system",
        content: `You are a smart AI assistant who answers the asked questions.
        You have access to following tools:
        1. searchWeb({query}: {query: string}) //Search the latest information and realtime data from the web`,
      },
      {
        role: "user",
        content: `when was iphone 16 launched?`,
      },
    ];

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
    messages: messages,
    tools: [
      {
        type: "function",
        function: {
          name: "webSearch",
          description:
            "Search the latest information and realtime data from the web.",
          parameters: {
            type: "object",
            properties: {
              query: {
                type: "string",
                description: "The search query to perform search on.",
              },
            },
            required: ["query"],
          },
        },
      },
    ],
    tool_choice: "auto",
  });
   messages.push(completion.choices[0].message);
  const toolCalls = completion.choices[0].message.tool_calls;

  if (!toolCalls) {
    console.log("Assitant: ${completion.choices[0].message.content}");
    return;
  }

  for (const tool of toolCalls) {
    console.log("tool:", tool);
    const functionName = tool.function.name;
    const functionParams = tool.function.arguments;

    if (functionName === "webSearch") {
      const toolResult = await webSearch(JSON.parse(functionParams));
      console.log("Tool result:", toolResult);
    }
  }

    //  console.log(JSON.stringify(completion.choices[0].message, null, 2));
    
  const completion2 = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
    messages: [
      {
        role: "system",
        content: `You are a smart AI assistant who answers the asked questions.
        You have access to following tools:
        1. searchWeb({query}: {query: string}) //Search the latest information and realtime data from the web`,
      },
      {
        role: "user",
        content: `when was iphone 16 launched?`,
      },
    ],
    tools: [
      {
        type: "function",
        function: {
          name: "webSearch",
          description:
            "Search the latest information and realtime data from the web.",
          parameters: {
            type: "object",
            properties: {
              query: {
                type: "string",
                description: "The search query to perform search on.",
              },
            },
            required: ["query"],
          },
        },
      },
    ],
    tool_choice: "auto",
  });

}
main();

async function webSearch({ query }) {
  // Here we will tavily api call
  console.log("Calling web search...");

    
  const response = await tvly.search(query);
  console.log('Response:', response);
  
  const finalResult = response.results.map(result => result.content).join('\n\n');
  console.log('finalResult:', finalResult);
  

  return finalResult;
}
