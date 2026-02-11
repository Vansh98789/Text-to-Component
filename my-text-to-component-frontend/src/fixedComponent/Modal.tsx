export function Modal({ title, children }:any) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        <div className="mb-4">{children}</div>
        <div className="flex justify-end">
          <button className="px-3 py-1 bg-gray-200 rounded-md">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
