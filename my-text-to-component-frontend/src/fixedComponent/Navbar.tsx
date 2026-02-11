export function Navbar({ title }:any) {
  return (
    <nav className="w-full bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <span className="font-bold text-lg">{title || "Dashboard"}</span>
    </nav>
  );
}
