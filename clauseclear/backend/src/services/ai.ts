import Anthropic from "@anthropic-ai/sdk";
import { getActivePrompt, TaskType } from "./prompts";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-4-6";

export interface RedFlagResult {
  clauseText: string;
  issue: string;
  explanation: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  recommendation: string;
  clauseLocation?: string;
}

export interface AnalysisResult {
  summary: string;
  overallRisk: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  keyTerms: { term: string; explanation: string }[];
}

type Msg = { role: "user" | "assistant"; content: string };

// LLM_BASE_URL selects any OpenAI-compatible provider (Gemini, Groq); otherwise Anthropic.
async function complete(system: string, messages: Msg[], maxTokens: number): Promise<string> {
  const base = process.env.LLM_BASE_URL;
  if (base) {
    const res = await fetch(`${base.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.LLM_API_KEY}` },
      body: JSON.stringify({ model: process.env.LLM_MODEL, max_tokens: maxTokens, messages: [{ role: "system", content: system }, ...messages] }),
    });
    if (!res.ok) throw new Error(`LLM request failed (${res.status}): ${await res.text()}`);
    const data: any = await res.json();
    const text = data.choices?.[0]?.message?.content;
    if (!text) throw new Error("No text response from the model");
    return text;
  }
  const response = await anthropic.messages.create({ model: MODEL, max_tokens: maxTokens, system, messages });
  const block = response.content.find((b) => b.type === "text");
  if (!block || block.type !== "text") throw new Error("No text response from Claude");
  return block.text;
}

async function callClaude(taskType: TaskType, userContent: string): Promise<string> {
  const prompt = getActivePrompt(taskType);

  return complete(prompt.systemPrompt, [{ role: "user", content: userContent }], 8192);
}

function extractJson<T>(raw: string): T {
  // Claude may wrap JSON in markdown fences despite instructions — strip them.
  const cleaned = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
  return JSON.parse(cleaned) as T;
}

export async function analyzeContract(contractText: string): Promise<AnalysisResult> {
  const userContent = `Analyze this contract. Respond with ONLY valid JSON, no preamble, matching this shape:
{
  "summary": string,
  "overallRisk": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
  "keyTerms": [{ "term": string, "explanation": string }]
}

CONTRACT TEXT:
${contractText}`;

  const raw = await callClaude("analysis", userContent);
  return extractJson<AnalysisResult>(raw);
}

export async function detectRedFlags(contractText: string): Promise<RedFlagResult[]> {
  const userContent = `Scan this contract for red flags. Respond with ONLY valid JSON, no preamble, matching this shape:
{
  "redFlags": [
    {
      "clauseText": string,
      "issue": string,
      "explanation": string,
      "riskLevel": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
      "recommendation": string,
      "clauseLocation": string
    }
  ]
}

CONTRACT TEXT:
${contractText}`;

  const raw = await callClaude("red_flags", userContent);
  const parsed = extractJson<{ redFlags: RedFlagResult[] }>(raw);
  return parsed.redFlags;
}

export async function chatAboutContract(
  contractText: string,
  history: { role: "user" | "assistant"; content: string }[],
  question: string
): Promise<string> {
  const prompt = getActivePrompt("chat");

  return complete(`${prompt.systemPrompt}\n\nCONTRACT TEXT:\n${contractText}`, [...history, { role: "user", content: question }], 2048);
}
