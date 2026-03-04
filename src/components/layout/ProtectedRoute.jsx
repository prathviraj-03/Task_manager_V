import { Navigate } from 'react-router-dom';
import { useAuth } from '../../modules/auth/hooks/useAuth';

/**
 * Wrap any route that requires authentication.
 * Pass `adminOnly` to restrict to admin role.
 */
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;

  return children;
};

export default ProtectedRoute;
