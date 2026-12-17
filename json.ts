import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});
const schema = 
  {
    type: "object",
    properties: {
      service: {type: "string" },
      visitsPerYear: {type: "number" },
      copayDollars: {type: "number" },
      referralRequired: {type: "boolean" }
    },
    required: ["service", "visitsPerYear", "copayDollars", "referralRequired"]
  }
const prompt = `
Please extract the service, visitsPerYear, copayDollars, referralRequired from the following text.
Acme Health Plus covers physical therapy for up to 20 visits per year. 
The copay is $30 per visit. A referral is required.`;

const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: prompt,
  response_format: {
    type: 'text',
    mime_type: 'application/json',
    schema: schema
  },
});

const data = JSON.parse(interaction.output_text);
console.log(data);
console.log("visitsPerYear + 5 = "+ (data.visitsPerYear+5));