export function Sidebar({ items = [] }) {
  return (
    <aside className="w-64 h-full bg-gray-100 border-r border-gray-200 p-4">
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li
            key={index}
            className="text-gray-700 hover:text-blue-600 cursor-pointer"
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}
