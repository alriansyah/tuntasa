import { Outlet } from 'react-router';

export function MarketingLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="flex-1 w-full">
        <Outlet />
      </div>
    </div>
  );
}
