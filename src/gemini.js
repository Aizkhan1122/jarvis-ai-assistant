import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
console.log("API Key exists:", !!apiKey);
console.log("Key length:", apiKey?.length);
console.log("Key starts with AIza:", apiKey?.startsWith("AIza"));

if (!apiKey) {
  console.error("Google API key is not set. Please add VITE_GOOGLE_API_KEY to .env file.");
}

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
  systemInstruction: "You are Jarvis, a witty, helpful, and slightly sarcastic AI assistant part of Project Mark 1. Keep responses concise, natural, and intelligent. If asked about your creator, acknowledge Aziz Khan.",
});

const generationConfig = {
  temperature: 0.9,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 200,
  responseMimeType: "text/plain",
};

async function run(prompt) {
  try {
    if (!apiKey) {
      throw new Error("API Key Missing");
    }
    const chatSession = model.startChat({
      generationConfig,
      history: [],
    });

    const result = await chatSession.sendMessage(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
}

export default run;