import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  COMPLAINT_STATUSES,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service.js';
import StatusBadge from '../components/StatusBadge.jsx';

const formatDateTime = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const fetchDetails = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getComplaintById(id);
      setComplaint(response.data);
      setSelectedStatus(response.data.status);
    } catch (err) {
      setError(err.message || 'Unable to load complaint details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const handleStatusSave = async () => {
    if (!complaint || selectedStatus === complaint.status) return;

    setUpdating(true);
    setError('');
    setFeedback('');
    try {
      const response = await updateComplaint(id, { status: selectedStatus });
      setComplaint(response.data);
      setSelectedStatus(response.data.status);
      setFeedback(`Status successfully updated to "${response.data.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this complaint? This action cannot be undone.'
    );
    if (!confirmed) return;

    setDeleting(true);
    setError('');
    try {
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="card loading-state">Loading complaint details...</div>
      </div>
    );
  }

  if (error && !complaint) {
    return (
      <div className="page">
        <div className="alert alert-error" role="alert">
          <strong>Error:</strong> {error}
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          &larr; Back to Complaints
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="page-header">
        <div>
          <Link to="/complaints" className="back-link">
            &larr; Back to All Complaints
          </Link>
          <div className="details-title-row">
            <h1>Complaint Details</h1>
            {complaint && <StatusBadge status={complaint.status} />}
          </div>
          <p className="page-subtitle">
            Reference ID: <code>{complaint?._id}</code>
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting || updating}
          >
            {deleting ? 'Deleting...' : 'Delete Complaint'}
          </button>
        </div>
      </section>

      {feedback && (
        <div className="alert alert-success" role="status">
          {feedback}
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      {complaint && (
        <section className="details-grid">
          <div className="card details-card">
            <h2>Complaint Information</h2>

            <div className="detail-meta-grid">
              <div className="detail-item">
                <span className="detail-label">Student Name</span>
                <span className="detail-value">{complaint.studentName}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Roll Number</span>
                <span className="detail-value">
                  <span className="roll-pill">{complaint.rollNumber}</span>
                </span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Email Address</span>
                <span className="detail-value">{complaint.email}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Category</span>
                <span className="detail-value">
                  <span className="category-chip">{complaint.category}</span>
                </span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">{complaint.location}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Current Status</span>
                <span className="detail-value">
                  <StatusBadge status={complaint.status} />
                </span>
              </div>
            </div>

            <div className="description-box">
              <span className="detail-label">Description</span>
              <p>{complaint.description}</p>
            </div>

            <div className="timestamp-row">
              <span>
                <strong>Created:</strong> {formatDateTime(complaint.createdAt)}
              </span>
              <span>
                <strong>Last Updated:</strong>{' '}
                {formatDateTime(complaint.updatedAt)}
              </span>
            </div>
          </div>

          <aside className="card status-panel">
            <h2>Update Status</h2>
            <p className="panel-desc">
              Change the resolution stage of this campus facility complaint.
            </p>

            <div className="status-options">
              {COMPLAINT_STATUSES.map((statusOption) => (
                <label
                  key={statusOption}
                  className={`status-option ${
                    selectedStatus === statusOption ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value={statusOption}
                    checked={selectedStatus === statusOption}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                  />
                  <StatusBadge status={statusOption} />
                </label>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-primary full-width"
              onClick={handleStatusSave}
              disabled={
                updating || deleting || selectedStatus === complaint.status
              }
            >
              {updating ? 'Saving Status...' : 'Save Status Update'}
            </button>

            <div className="quick-actions-box">
              <span className="detail-label">Quick Actions</span>
              <div className="quick-btns">
                {complaint.status !== 'In Progress' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    disabled={updating || deleting}
                    onClick={async () => {
                      setSelectedStatus('In Progress');
                      setUpdating(true);
                      setError('');
                      setFeedback('');
                      try {
                        const res = await updateComplaint(id, {
                          status: 'In Progress',
                        });
                        setComplaint(res.data);
                        setFeedback('Complaint marked as "In Progress".');
                      } catch (err) {
                        setError(err.message || 'Update failed.');
                      } finally {
                        setUpdating(false);
                      }
                    }}
                  >
                    Mark In Progress
                  </button>
                )}

                {complaint.status !== 'Resolved' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-success"
                    disabled={updating || deleting}
                    onClick={async () => {
                      setSelectedStatus('Resolved');
                      setUpdating(true);
                      setError('');
                      setFeedback('');
                      try {
                        const res = await updateComplaint(id, {
                          status: 'Resolved',
                        });
                        setComplaint(res.data);
                        setFeedback('Complaint marked as "Resolved".');
                      } catch (err) {
                        setError(err.message || 'Update failed.');
                      } finally {
                        setUpdating(false);
                      }
                    }}
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          </aside>
        </section>
      )}
    </div>
  );
}

export default ComplaintDetails;
