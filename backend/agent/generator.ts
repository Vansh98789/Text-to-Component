export function runGenerator(plan:any) {
  let code = `<> \n`;

  plan.components.forEach((component:any) => {
    const propsString = Object.entries(component.props || {})
      .map(([key, value]) => {
        if (typeof value === "string") {
          return `${key}="${value}"`;
        }
        return `${key}={${JSON.stringify(value)}}`;
      })
      .join(" ");

    code += `<${component.type} ${propsString} />\n`;
  });

  code += `</>`;

  return code;
}
