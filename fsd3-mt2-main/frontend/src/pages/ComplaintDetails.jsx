import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import {
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service';

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const data = await getComplaintById(id);
        setComplaint(data);
        setNewStatus(data.status);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [id]);

  const handleUpdate = async () => {
    setMessage('');
    setError('');
    try {
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaint(updated);
      setMessage('Status updated successfully');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this complaint permanently?')) return;
    try {
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading details...</p>;
  if (error && !complaint) return <p className="error-msg">{error}</p>;
  if (!complaint) return <p>Complaint not found.</p>;

  return (
    <section>
      <div className="details-header">
        <h1>Complaint Details</h1>
        <Link className="btn" to="/complaints">Back to List</Link>
      </div>

      {message && <p className="success-msg">{message}</p>}
      {error && <p className="error-msg">{error}</p>}

      <div className="card details-card">
        <p><strong>Student Name:</strong> {complaint.studentName}</p>
        <p><strong>Roll Number:</strong> {complaint.rollNumber}</p>
        <p><strong>Email:</strong> {complaint.email}</p>
        <p><strong>Category:</strong> {complaint.category}</p>
        <p><strong>Location:</strong> {complaint.location}</p>
        <p><strong>Description:</strong> {complaint.description}</p>
        <p><strong>Current Status:</strong> <StatusBadge status={complaint.status} /></p>
        <p><strong>Created At:</strong> {new Date(complaint.createdAt).toLocaleString()}</p>
        <p><strong>Updated At:</strong> {new Date(complaint.updatedAt).toLocaleString()}</p>

        <div className="status-update-row">
          <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          <button className="btn btn-primary" onClick={handleUpdate}>Update Status</button>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </section>
  );
}

export default ComplaintDetails;