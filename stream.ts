import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const stream = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: "Explain how AI works in 5 sentences.",
  stream: true
});
for await (const event of stream) {
  //console.log(event);
    if (event.event_type === "step.delta") {
        if (event.delta.type === "text") {
            process.stdout.write(event.delta.text);
        }
    }
}

//console.log("Ends");