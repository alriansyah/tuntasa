import { Outlet } from 'react-router';

export function AuthLayout() {
  return (
    <main className="min-h-[100dvh] flex flex-col justify-center bg-slate-50 py-12 sm:py-0">
      <Outlet />
    </main>
  );
}
