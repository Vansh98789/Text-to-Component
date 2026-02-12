type VersionType = {
  id: number;
  userInput: string;
};

type Props = {
  versions: VersionType[];
  onSelect: (index: number) => void;
};

export default function ChatHistory({ versions, onSelect }: Props) {
  return (
    <div className="space-y-2">
      {versions.map((v, index) => (
        <div
          key={v.id}
          onClick={() => onSelect(index)}
          className="p-3 border rounded-md cursor-pointer hover:bg-gray-100 text-sm"
        >
          {v.userInput}
        </div>
      ))}
    </div>
  );
}
