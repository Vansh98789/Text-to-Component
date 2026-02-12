import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import type { VersionType } from "../App";

type Props = {
  versions: VersionType[];
  currentVersion: VersionType | null;
  onGenerate: (input: string) => void;
  onRollback: (index: number) => void;
  loading: boolean;
};

export default function MainLayout({
  versions,
  currentVersion,
  onGenerate,
  onRollback,
  loading,
}: Props) {
  return (
    <div className="flex h-screen bg-gray-50">

      <div className="w-2/5 border-r border-gray-200">
        <LeftPanel
          versions={versions}
          onGenerate={onGenerate}
          onRollback={onRollback}
          loading={loading}
        />
      </div>

      <div className="w-3/5">
        <RightPanel currentVersion={currentVersion} />
      </div>
    </div>
  );
}
