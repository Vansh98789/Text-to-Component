import * as UI from "../fixedComponent/index";

export default function PreviewRenderer({ plan }: { plan: any }) {
  if (!plan) return null;

  return (
    <div className="border p-4 rounded-md bg-white space-y-4">
      {plan.components.map((comp: any, index: number) => {
        const Component = (UI as any)[comp.type];
        if (!Component) return null;

        return <Component key={index} {...comp.props} />;
      })}
    </div>
  );
}
