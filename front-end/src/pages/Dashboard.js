import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name} 👋</h1>
          <p>Here’s what’s happening with your account</p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Profile</h3>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
          </div>

          <div className="dashboard-card role-card">
            <h3>Access Level</h3>
            <span className={`role-badge ${user?.role}`}>
              {user?.role?.toUpperCase()}
            </span>
            <p>
              {user?.role === 'admin'
                ? 'You have full administrative access.'
                : 'You have standard user access.'}
            </p>
          </div>

          <div className="dashboard-card">
            <h3>Status</h3>
            <p className="status-active">🟢 Active</p>
            <p>Your account is in good standing.</p>
          </div>
        </div>
      </div>
    </>
  );
}
