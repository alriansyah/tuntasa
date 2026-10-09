import { Outlet } from 'react-router';

export function MarketingLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
