import { runPrompt } from "../config/ai";

export async function runPlanner(userInput: any, previousPlan: any) {
  const prompt = `
You are a UI planner.

Allowed components:
Button, Card, Input, Table, Modal, Navbar, Sidebar

You MUST return valid JSON only.
Do NOT include markdown.
Do NOT include explanations.
Return ONLY raw JSON.

User request:
${userInput}

Previous plan:
${JSON.stringify(previousPlan)}

Output format:
{
  "layout": "string",
  "components": [
    {
      "type": "ComponentName",
      "props": {}
    }
  ]
}
`;

  const raw = await runPrompt(prompt);

  if (!raw) {
    throw new Error("Planner returned empty response");
  }

  const cleaned = raw
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("Planner raw output:", raw);
    throw new Error("Planner returned invalid JSON");
  }
}
