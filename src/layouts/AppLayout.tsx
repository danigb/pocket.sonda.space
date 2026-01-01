import { Outlet, Link } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b px-6 py-4">
        <nav className="flex gap-4">
          <Link to="/" className="font-semibold">
            sonda.space
          </Link>
          <Link to="/files">Files</Link>
        </nav>
      </header>

      {/* Page content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
