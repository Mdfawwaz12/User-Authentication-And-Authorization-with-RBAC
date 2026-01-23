import { Navigate } from 'react-router-dom';
export default ({ user, children }) =>
  user ? children : <Navigate to="/login" />;
