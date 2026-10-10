import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration } from 'react-router';
import { MarketingLayout } from '../layouts/marketing-layout';
import { AuthLayout } from '../layouts/auth-layout';
import { WorkspaceLayout } from '../layouts/workspace-layout';
import LandingPage from '../../pages/marketing/landing-page';
import LoginPage from '../../pages/auth/login-page';
import RegisterPage from '../../pages/auth/register-page';
import NotFoundPage from '../../pages/error/not-found-page';
function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        element: <MarketingLayout />,
        children: [
          { path: "/", element: <LandingPage /> }
        ]
      },
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> }
        ]
      },
      {
        path: "/app/:workspaceSlug",
        element: <WorkspaceLayout />,
        children: [
          { path: "dashboard", element: <div>Dashboard</div> },
          { path: "projects/:projectKey/board", element: <div>Board</div> }
        ]
      },
      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
