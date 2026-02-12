import ChatInput from "../chat/ChatInput";
import ChatHistory from "../chat/ChatHistory";
import type { VersionType } from "../App";

type Props = {
  versions: VersionType[];
  onGenerate: (input: string) => void;
  onRollback: (index: number) => void;
  loading: boolean;
};

export default function LeftPanel({
  versions,
  onGenerate,
  onRollback,
  loading,
}: Props) {
  return (
    <div className="p-6 flex flex-col h-full">

      <h2 className="text-xl font-bold mb-4">Text to Component</h2>

      <div className="flex-1 overflow-auto">
        <ChatHistory versions={versions} onSelect={onRollback} />
      </div>

      <ChatInput onSend={onGenerate} loading={loading} />

    </div>
  );
}
