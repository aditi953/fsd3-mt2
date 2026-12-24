import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COMPLAINT_CATEGORIES,
  createComplaint,
} from '../services/complaint.service.js';

const INITIAL_FORM_STATE = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: '',
  location: '',
  description: '',
};

function ComplaintForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const validate = () => {
    const newErrors = {};

    if (!formData.studentName.trim() || formData.studentName.trim().length < 2) {
      newErrors.studentName = 'Enter a valid student name (min 2 characters).';
    }
    if (!formData.rollNumber.trim() || formData.rollNumber.trim().length < 3) {
      newErrors.rollNumber = 'Enter a valid roll number (min 3 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (!COMPLAINT_CATEGORIES.includes(formData.category)) {
      newErrors.category = 'Please select a complaint category.';
    }
    if (!formData.location.trim() || formData.location.trim().length < 2) {
      newErrors.location = 'Enter the campus location (e.g., Block B, Room 204).';
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      newErrors.description =
        'Provide a clear description (at least 10 characters).';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSubmittedComplaint(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await createComplaint({
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim(),
        email: formData.email.trim(),
        category: formData.category,
        location: formData.location.trim(),
        description: formData.description.trim(),
      });

      setSubmittedComplaint(response.data);
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
    } catch (error) {
      setServerError(
        error.message || 'Unable to submit complaint. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setServerError('');
    setSubmittedComplaint(null);
  };

  return (
    <div className="form-container">
      {submittedComplaint && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong>
            <p>
              Your complaint for{' '}
              <strong>{submittedComplaint.category}</strong> at{' '}
              <strong>{submittedComplaint.location}</strong> has been logged
              with status <strong>{submittedComplaint.status}</strong>.
            </p>
            <div className="alert-actions">
              <Link
                to={`/complaints/${submittedComplaint._id}`}
                className="btn btn-sm btn-primary"
              >
                View Details
              </Link>
              <Link to="/complaints" className="btn btn-sm btn-secondary">
                All Complaints
              </Link>
            </div>
          </div>
        </div>
      )}

      {serverError && (
        <div className="alert alert-error" role="alert">
          <strong>Submission Failed:</strong> {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="complaint-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="studentName">
              Student Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              placeholder="e.g. Aditi Singh"
              value={formData.studentName}
              onChange={handleChange}
              className={errors.studentName ? 'input-error' : ''}
            />
            {errors.studentName && (
              <span className="field-error">{errors.studentName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">
              Roll Number <span className="required">*</span>
            </label>
            <input
              type="text"
              id="rollNumber"
              name="rollNumber"
              placeholder="e.g. 2500320100073"
              value={formData.rollNumber}
              onChange={handleChange}
              className={errors.rollNumber ? 'input-error' : ''}
            />
            {errors.rollNumber && (
              <span className="field-error">{errors.rollNumber}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="e.g. aditi@abes.ac.in"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="category">
              Facility Category <span className="required">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? 'input-error' : ''}
            >
              <option value="">-- Select Category --</option>
              {COMPLAINT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <span className="field-error">{errors.category}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="location">
            Location <span className="required">*</span>
          </label>
          <input
            type="text"
            id="location"
            name="location"
            placeholder="e.g. Aryabhatta Block, Room 302"
            value={formData.location}
            onChange={handleChange}
            className={errors.location ? 'input-error' : ''}
          />
          {errors.location && (
            <span className="field-error">{errors.location}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="description">
            Complaint Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Describe the facility issue in detail..."
            value={formData.description}
            onChange={handleChange}
            maxLength={1000}
            className={errors.description ? 'input-error' : ''}
          />
          <div className="field-meta">
            {errors.description ? (
              <span className="field-error">{errors.description}</span>
            ) : (
              <span className="field-hint">
                Minimum 10 characters required.
              </span>
            )}
            <span className="char-count">
              {formData.description.length}/1000
            </span>
          </div>
        </div>

        <div className="form-notice">
          <span className="notice-dot" aria-hidden="true" />
          New complaints are automatically assigned the initial status{' '}
          <strong>Pending</strong>.
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={submitting}
          >
            Clear Form
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ComplaintForm;
