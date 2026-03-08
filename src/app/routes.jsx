import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import Loader from '../components/common/Loader';

/* Layouts */
import AppLayout from './AppLayout';

/* Public pages */
import Login from '../modules/auth/pages/Login';
import Register from '../modules/auth/pages/Register';

/* Protected pages — lazy loaded */
const Dashboard      = lazy(() => import('../modules/task/pages/Dashboard'));
const TasksPage      = lazy(() => import('../modules/task/pages/TasksPage'));
const StatsPage      = lazy(() => import('../modules/stats/pages/StatsPage'));
const AdminDashboard = lazy(() => import('../modules/admin/pages/AdminDashboard'));

const AppRoutes = () => (
  <Suspense fallback={<Loader />}>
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
  </Suspense>
);

export default AppRoutes;
