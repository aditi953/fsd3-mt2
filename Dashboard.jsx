import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service.js';
import StatusBadge from '../components/StatusBadge.jsx';

const formatDate = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function Dashboard() {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0,
    categoryBreakdown: [],
    recentComplaints: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(
        err.message ||
          'Failed to connect to the backend API. Make sure the server is running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const maxCategoryCount = Math.max(
    1,
    ...(stats.categoryBreakdown || []).map((item) => item.count)
  );

  const resolutionRate =
    stats.totalComplaints > 0
      ? Math.round((stats.resolvedComplaints / stats.totalComplaints) * 100)
      : 0;

  return (
    <div className="page">
      <section className="page-header">
        <div>
          <span className="eyebrow">Campus Facility Overview</span>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Monitor and track campus facility complaints submitted by students
            in real time.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchStats}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <strong>Error loading dashboard:</strong> {error}
          </div>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={fetchStats}
          >
            Retry
          </button>
        </div>
      )}

      <section className="stats-grid" aria-label="Complaint statistics">
        <article className="stat-card stat-total">
          <div className="stat-top">
            <span className="stat-label">Total Complaints</span>
            <span className="stat-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
              </svg>
            </span>
          </div>
          <div className="stat-value">
            {loading ? '—' : stats.totalComplaints}
          </div>
          <p className="stat-meta">All logged facility issues</p>
        </article>

        <article className="stat-card stat-pending">
          <div className="stat-top">
            <span className="stat-label">Pending Complaints</span>
            <span className="stat-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
          </div>
          <div className="stat-value">
            {loading ? '—' : stats.pendingComplaints}
          </div>
          <p className="stat-meta">Awaiting staff review</p>
        </article>

        <article className="stat-card stat-progress">
          <div className="stat-top">
            <span className="stat-label">In Progress Complaints</span>
            <span className="stat-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </span>
          </div>
          <div className="stat-value">
            {loading ? '—' : stats.inProgressComplaints}
          </div>
          <p className="stat-meta">Currently being addressed</p>
        </article>

        <article className="stat-card stat-resolved">
          <div className="stat-top">
            <span className="stat-label">Resolved Complaints</span>
            <span className="stat-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </span>
          </div>
          <div className="stat-value">
            {loading ? '—' : stats.resolvedComplaints}
          </div>
          <p className="stat-meta">{resolutionRate}% resolution rate</p>
        </article>
      </section>

      <section className="dashboard-grid">
        <div className="card panel-card">
          <div className="panel-header">
            <div>
              <h2>Recent Complaints</h2>
              <p>Latest facility complaints recorded in the system</p>
            </div>
            <Link to="/complaints" className="btn btn-sm btn-outline">
              View All
            </Link>
          </div>

          {loading ? (
            <div className="loading-state">Loading recent complaints...</div>
          ) : stats.recentComplaints && stats.recentComplaints.length > 0 ? (
            <div className="table-responsive">
              <table className="complaints-table compact-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {stats.recentComplaints.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <div className="student-cell">
                          <span className="student-name">
                            {item.studentName}
                          </span>
                          <span className="student-email">
                            {item.rollNumber}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="category-chip">{item.category}</span>
                      </td>
                      <td className="location-cell">{item.location}</td>
                      <td>
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="date-cell">
                        {formatDate(item.createdAt)}
                      </td>
                      <td>
                        <Link
                          to={`/complaints/${item._id}`}
                          className="btn btn-xs btn-outline"
                        >
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-inline">
              <p>No complaints have been submitted yet.</p>
              <Link to="/submit" className="btn btn-sm btn-primary">
                Submit First Complaint
              </Link>
            </div>
          )}
        </div>

        <div className="card panel-card">
          <div className="panel-header">
            <div>
              <h2>By Category</h2>
              <p>Distribution across campus facilities</p>
            </div>
          </div>

          {loading ? (
            <div className="loading-state">Loading breakdown...</div>
          ) : (
            <div className="category-bars">
              {(stats.categoryBreakdown || []).map((item) => {
                const widthPercent =
                  item.count > 0
                    ? Math.max(8, Math.round((item.count / maxCategoryCount) * 100))
                    : 0;

                return (
                  <div key={item.category} className="bar-row">
                    <div className="bar-labels">
                      <span>{item.category}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
