import { runPrompt } from "../config/ai";

export async function runExplainer(plan: any, previousPlan: any) {
  const prompt = `
You are a UI reasoning assistant.

Explain clearly and concisely why these UI components were selected.

Current plan:
${JSON.stringify(plan)}

Previous plan:
${JSON.stringify(previousPlan)}

Keep explanation short and professional.
`;

  const response = await runPrompt(prompt);

  if (!response) {
    throw new Error("Explainer returned empty response");
  }

  return response.trim();
}
