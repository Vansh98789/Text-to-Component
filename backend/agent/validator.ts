const allowedComponents = [
  "Button",
  "Card",
  "Input",
  "Table",
  "Modal",
  "Navbar",
  "Sidebar",
];

export function validatePlan(plan:any) {
  if (!plan.components || !Array.isArray(plan.components)) {
    throw new Error("Invalid plan format");
  }

  plan.components.forEach((c:any) => {
    if (!allowedComponents.includes(c.type)) {
      throw new Error(`Component ${c.type} not allowed`);
    }
  });
}
