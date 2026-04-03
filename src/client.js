import OpenAI from "openai";

let cachedClient;

export function getClient() {
  if (cachedClient) {
    return cachedClient;
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY is required because apparently local computation is beneath us.",
    );
  }

  cachedClient = new OpenAI({ apiKey });
  return cachedClient;
}

export function getModel() {
  return process.env.OPENAI_MODEL || "gpt-4.1-mini";
}
