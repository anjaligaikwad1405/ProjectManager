import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ userRole }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🎓 Project Tracker
        </Link>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
          </li>
          
          {userRole === 'student' && (
            <li className="nav-item">
              <Link to="/add-project" className="nav-link">Add Project</Link>
            </li>
          )}
          
          {userRole === 'guide' && (
            <li className="nav-item">
              <Link to="/guide-approval" className="nav-link">Approvals</Link>
            </li>
          )}
          
          <li className="nav-item">
            <Link to="/" className="nav-link logout">Logout</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;