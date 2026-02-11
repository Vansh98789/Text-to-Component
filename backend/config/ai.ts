import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.GEMINI_KEY) {
  throw new Error("Missing GEMINI_KEY in environment variables");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);

export function getModel() {
  return genAI.getGenerativeModel({
    model: "gemini-1.5-pro",
  });
}
