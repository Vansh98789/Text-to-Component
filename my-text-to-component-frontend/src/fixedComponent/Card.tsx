export function Card({ title, children }:any) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200">
      {title && (
        <h3 className="text-lg font-semibold mb-2 text-gray-800">
          {title}
        </h3>
      )}
      <div>{children}</div>
    </div>
  );
}
