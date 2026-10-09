import { BrowserRouter, Routes, Route } from 'react-router';
import { MarketingLayout } from '../layouts/marketing-layout';
import { AuthLayout } from '../layouts/auth-layout';
import { WorkspaceLayout } from '../layouts/workspace-layout';
import LandingPage from '../../pages/marketing/landing-page';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<LandingPage />} />
        </Route>
        
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/register" element={<div>Register Page</div>} />
        </Route>

        <Route path="/app/:workspaceSlug" element={<WorkspaceLayout />}>
          <Route path="dashboard" element={<div>Dashboard</div>} />
          <Route path="projects/:projectKey/board" element={<div>Board</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
