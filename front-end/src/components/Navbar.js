import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <h2>RBAC App</h2>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        {user?.role === 'admin' && <Link to="/users">Users</Link>}
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
