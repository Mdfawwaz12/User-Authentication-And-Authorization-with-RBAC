import { Navigate } from 'react-router-dom';
export default ({ user, children }) =>
  user?.role === 'admin' ? children : <Navigate to="/dashboard" />;
