import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <section>
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="card stat-card">
          <h3>Total Complaints</h3>
          <p className="stat-num">{stats.totalComplaints}</p>
        </div>
        <div className="card stat-card pending">
          <h3>Pending</h3>
          <p className="stat-num">{stats.pendingComplaints}</p>
        </div>
        <div className="card stat-card progress">
          <h3>In Progress</h3>
          <p className="stat-num">{stats.inProgressComplaints}</p>
        </div>
        <div className="card stat-card resolved">
          <h3>Resolved</h3>
          <p className="stat-num">{stats.resolvedComplaints}</p>
        </div>
      </div>

      <div className="quick-actions">
        <Link className="btn btn-primary" to="/submit">Submit New Complaint</Link>
        <Link className="btn" to="/complaints">Manage Complaints</Link>
      </div>
    </section>
  );
}

export default Dashboard;