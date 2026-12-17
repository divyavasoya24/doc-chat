import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: "What is an API? Answer in 2 sentences.",
});
console.log(interaction.output_text);