import { Outlet } from 'react-router';

export function WorkspaceLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar placeholder */}
      <aside className="w-64 border-r border-slate-200 bg-white hidden md:block" />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
