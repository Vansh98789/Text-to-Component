import { useState } from "react";
import MainLayout from "./layout/MainLayout";
import { generateUI } from "./api/agent";

export type VersionType = {
  id: number;
  userInput: string;
  plan: any;
  code: string;
  explanation: string;
};

function App() {
  const [versions, setVersions] = useState<VersionType[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (userInput: string) => {
    setLoading(true);

    const previousPlan =
      currentIndex !== null ? versions[currentIndex].plan : null;

    const result = await generateUI({
      userInput,
      previousPlan,
    });

    const newVersion: VersionType = {
      id: versions.length,
      userInput,
      ...result,
    };

    const updated = [...versions, newVersion];

    setVersions(updated);
    setCurrentIndex(updated.length - 1);
    setLoading(false);
  };

  const handleRollback = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <MainLayout
      versions={versions}
      currentVersion={currentIndex !== null ? versions[currentIndex] : null}
      onGenerate={handleGenerate}
      onRollback={handleRollback}
      loading={loading}
    />
  );
}

export default App;
