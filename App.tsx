
import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
// Fix: Use a value import for UserRole enum as it's used for value comparisons.
import { UserRole } from './types';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import StaffDashboard from './pages/StaffDashboard';
import CoursesPage from './pages/CoursesPage';
import PaymentPage from './pages/PaymentPage';
import ResultsPage from './pages/ResultsPage';
import NotFoundPage from './pages/NotFoundPage';
import Layout from './components/Layout';


const ProtectedRoute: React.FC<{ allowedRoles: UserRole[] }> = ({ allowedRoles }) => {
    const { isAuthenticated, user } = useAuth();
    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }
    return allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/unauthorized" replace />;
};

const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  
  switch(user.role) {
    case UserRole.ADMIN:
      return <Navigate to="/admin/dashboard" />;
    case UserRole.STAFF:
      return <Navigate to="/staff/dashboard" />;
    case UserRole.STUDENT:
      return <Navigate to="/student/dashboard" />;
    default:
      return <Navigate to="/login" />;
  }
}

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/" element={<DashboardRedirect />} />

          {/* Admin Routes */}
          <Route element={<Layout><ProtectedRoute allowedRoles={[UserRole.ADMIN]} /></Layout>}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/courses" element={<CoursesPage />} />
            <Route path="/admin/results" element={<ResultsPage />} />
          </Route>

          {/* Staff Routes */}
          <Route element={<Layout><ProtectedRoute allowedRoles={[UserRole.STAFF]} /></Layout>}>
            <Route path="/staff/dashboard" element={<StaffDashboard />} />
            <Route path="/staff/courses" element={<CoursesPage />} />
            <Route path="/staff/results" element={<ResultsPage />} />
          </Route>

          {/* Student Routes */}
          <Route element={<Layout><ProtectedRoute allowedRoles={[UserRole.STUDENT]} /></Layout>}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/courses" element={<CoursesPage />} />
            <Route path="/student/payment" element={<PaymentPage />} />
            <Route path="/student/results" element={<ResultsPage />} />
          </Route>
          
          <Route path="/unauthorized" element={
            <div className="flex items-center justify-center h-screen text-red-500">
              403: Unauthorized Access
            </div>
          }/>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;