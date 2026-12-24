import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-brand">Campus Complaint System</div>
      <nav className="nav-links">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/submit">Submit Complaint</NavLink>
        <NavLink to="/complaints">All Complaints</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;