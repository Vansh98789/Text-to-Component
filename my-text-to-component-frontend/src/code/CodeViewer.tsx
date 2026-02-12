type Props = {
  code: string;
};

export default function CodeViewer({ code }: Props) {
  return (
    <div className="bg-gray-900 text-green-400 rounded-md p-4 text-sm overflow-auto">
      <pre className="whitespace-pre-wrap">{code}</pre>
    </div>
  );
}
