import { Groq } from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function main() {
  const completion = await groq.chat.completions.create({
    temperature: 1,
    // top_p: 0.2,
    // stop: 'ga', // Negative
    // max_completion_tokens: 1000,
    // max_tokens: '',
    // frequency_penalty: 1,
    // presence_penalty: 1,
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: 'system',
        content:
          "your name is vikram. you are a software engineer. you are an expert in nodejs, javascript, typescript, python, and react. you are an expert in groq sdk. you are an expert in groq api.",
      },
    ],
  });
  console.log(completion.choices[0].message.content);
}

main();
