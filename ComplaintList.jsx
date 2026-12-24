import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

const formatDate = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ComplaintList({
  complaints,
  onStatusUpdate,
  onDelete,
  updatingId,
  deletingId,
}) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="empty-state card">
        <div className="empty-icon" aria-hidden="true">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <h3>No complaints found</h3>
        <p>
          Try adjusting your search or filter criteria, or submit a new campus
          facility complaint.
        </p>
        <Link to="/submit" className="btn btn-primary">
          Submit a Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="table-responsive">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll Number</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => {
              const isUpdating = updatingId === complaint._id;
              const isDeleting = deletingId === complaint._id;
              const busy = isUpdating || isDeleting;

              return (
                <tr key={complaint._id}>
                  <td>
                    <div className="student-cell">
                      <span className="student-name">
                        {complaint.studentName}
                      </span>
                      <span className="student-email">{complaint.email}</span>
                    </div>
                  </td>
                  <td>
                    <span className="roll-pill">{complaint.rollNumber}</span>
                  </td>
                  <td>
                    <span className="category-chip">{complaint.category}</span>
                  </td>
                  <td className="location-cell">{complaint.location}</td>
                  <td>
                    <StatusBadge status={complaint.status} />
                  </td>
                  <td className="date-cell">
                    {formatDate(complaint.createdAt)}
                  </td>
                  <td>
                    <div className="row-actions">
                      <select
                        aria-label={`Update status for ${complaint.studentName}`}
                        value={complaint.status}
                        onChange={(e) =>
                          onStatusUpdate(complaint._id, e.target.value)
                        }
                        disabled={busy}
                        className="status-select"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>

                      <Link
                        to={`/complaints/${complaint._id}`}
                        className="btn btn-xs btn-outline"
                      >
                        View
                      </Link>

                      <button
                        type="button"
                        onClick={() => onDelete(complaint._id)}
                        disabled={busy}
                        className="btn btn-xs btn-danger"
                      >
                        {isDeleting ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplaintList;
