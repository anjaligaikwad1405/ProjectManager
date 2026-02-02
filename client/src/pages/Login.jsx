import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUserRole }) => {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setUserRole(role);
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🎓 Student Project Tracker</h1>
        <p className="subtitle">Login to continue</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Select Role:</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="form-control"
            >
              <option value="student">Student</option>
              <option value="guide">Guide/Admin</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Login
          </button>
        </form>

        <div className="demo-note">
          <small>Demo Mode: No authentication required</small>
        </div>
      </div>
    </div>
  );
};

export default Login;