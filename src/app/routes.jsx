import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/layout/ProtectedRoute';

/* Layouts */
import AppLayout from './AppLayout';

/* Public pages */
import Login from '../modules/auth/pages/Login';
import Register from '../modules/auth/pages/Register';

/* Protected pages */
import Dashboard from '../modules/task/pages/Dashboard';
import TasksPage from '../modules/task/pages/TasksPage';
import StatsPage from '../modules/stats/pages/StatsPage';
import AdminDashboard from '../modules/admin/pages/AdminDashboard';

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    {/* Protected shell (sidebar + navbar wrapper) */}
    <Route
      element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/stats" element={<StatsPage />} />

      {/* Admin */}
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/tasks"
        element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Route>

    {/* Catch-all */}
    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);

export default AppRoutes;
