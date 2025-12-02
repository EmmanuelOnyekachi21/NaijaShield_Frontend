import { Navigate } from 'react-router-dom';

/**
 * Protected Route Component
 * 
 * Wraps components that require authentication.
 * If user is not logged in, redirects to /login.
 */
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('access_token');
  
  if (!token) {
    // Redirect to login if no token found
    return <Navigate to="/login" replace />;
  }
  
  // Render the protected component
  return children;
}

export default ProtectedRoute;
