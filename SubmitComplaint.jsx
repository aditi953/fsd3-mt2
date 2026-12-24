import React from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm.jsx';

function SubmitComplaint() {
  return (
    <div className="page">
      <section className="page-header">
        <div>
          <span className="eyebrow">Module 1 &middot; Complaint Management</span>
          <h1>Submit a Complaint</h1>
          <p className="page-subtitle">
            Report issues related to classrooms, laboratories, library,
            washrooms, electricity, internet, or other campus facilities.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
          </Link>
        </div>
      </section>

      <section className="card form-card">
        <ComplaintForm />
      </section>
    </div>
  );
}

export default SubmitComplaint;
