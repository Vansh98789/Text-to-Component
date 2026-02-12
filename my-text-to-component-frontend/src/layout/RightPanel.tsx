import CodeViewer from "../code/CodeViewer";
import PreviewRenderer from "../preview/PreviewRenderer";
import type { VersionType } from "../App";

type Props = {
  currentVersion: VersionType | null;
};

export default function RightPanel({ currentVersion }: Props) {
  if (!currentVersion) {
    return (
      <div className="p-6 text-gray-500">
        Generate a UI to see preview.
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 overflow-auto h-full">

      <div>
        <h2 className="text-lg font-bold mb-2">Live Preview</h2>
        <PreviewRenderer plan={currentVersion.plan} />
      </div>

      <div>
        <h2 className="text-lg font-bold mb-2">Generated Code</h2>
        <CodeViewer code={currentVersion.code} />
      </div>

      <div>
        <h2 className="text-lg font-bold mb-2">Explanation</h2>
        <div className="text-sm text-gray-700 whitespace-pre-wrap">
          {currentVersion.explanation}
        </div>
      </div>

    </div>
  );
}
