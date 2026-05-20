// OpenAI client initialization
// Only creates the client if an API key is available

import OpenAI from "openai";

// Returns an OpenAI client instance, or null if no API key is set
export function getOpenAIClient(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  return new OpenAI({ apiKey });
}
