import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SubmitComplaint from './pages/SubmitComplaint.jsx';
import Complaints from './pages/Complaints.jsx';
import ComplaintDetails from './pages/ComplaintDetails.jsx';

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route
            path="*"
            element={
              <section className="card empty-state">
                <h2>Page Not Found</h2>
                <p>The page you are looking for does not exist.</p>
                <Link to="/" className="btn btn-primary">
                  Back to Dashboard
                </Link>
              </section>
            }
          />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-student">
            <p>
              <strong>Developed by:</strong> Aditi Singh
            </p>
            <p>
              <strong>Roll Number:</strong> 2500320100073
            </p>
          </div>
          <div className="footer-college">
            <p>ABES Engineering College, Ghaziabad</p>
            <p className="footer-subtitle">
              Campus Facility Complaint Management System &middot; FSD MT2
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
