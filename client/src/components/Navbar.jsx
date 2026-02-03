import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ userRole, setUserRole }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUserRole(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/dashboard" className="nav-logo">
          ✦ Project Tracker
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
          </li>

          {userRole === 'student' && (
            <li className="nav-item">
              <Link to="/add-project" className="nav-link">New Project</Link>
            </li>
          )}

          {userRole === 'guide' && (
            <li className="nav-item">
              <Link to="/guide-approval" className="nav-link">Approvals</Link>
            </li>
          )}

          <li className="nav-item">
            <span className="nav-role-tag">{userRole}</span>
          </li>

          <li className="nav-item">
            <button className="nav-link logout" onClick={handleLogout}>Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;