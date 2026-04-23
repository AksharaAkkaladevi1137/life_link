import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import Landing from './pages/Landing';
import FindBlood from './pages/FindBlood';

import DonorLogin from './pages/auth/DonorLogin';
import DonorRegister from './pages/auth/DonorRegister';
import RecipientLogin from './pages/auth/RecipientLogin';
import RecipientRegister from './pages/auth/RecipientRegister';

import DonorDashboard from './pages/donor/DonorDashboard';
import RecipientDashboard from './pages/recipient/RecipientDashboard';
import AdminPanel from './pages/admin/AdmiPanel';

function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/find-blood" element={<FindBlood />} />

      {/* Donor Auth */}
      <Route path="/donor/login" element={<DonorLogin />} />
      <Route path="/donor/register" element={<DonorRegister />} />

      {/* Recipient Auth */}
      <Route path="/recipient/login" element={<RecipientLogin />} />
      <Route path="/recipient/register" element={<RecipientRegister />} />

      {/* Protected Dashboards */}
      <Route
        path="/donor/dashboard"
        element={
          <ProtectedRoute role="donor">
            <DonorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recipient/dashboard"
        element={
          <ProtectedRoute role="recipient">
            <RecipientDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route path="/admin" element={<AdminPanel />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
