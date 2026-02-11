import { getModel } from "../config/ai"

export async function runPlanner(userInput:any, previousPlan:any) {
  const model = getModel();

  const prompt = `
You are a UI planner.

Allowed components:
Button, Card, Input, Table, Modal, Navbar, Sidebar

You MUST return valid JSON only.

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

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  return JSON.parse(text);
}
