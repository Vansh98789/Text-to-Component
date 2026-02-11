import { getModel } from "../config/ai";

export async function runExplainer(plan:any, previousPlan:any) {
  const model = getModel();

  const prompt = `
Explain why these UI components were selected.

Current plan:
${JSON.stringify(plan)}

Previous plan:
${JSON.stringify(previousPlan)}
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
