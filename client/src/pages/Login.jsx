import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUserRole }) => {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!selected) return;
    setUserRole(selected);
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        {/* Logo mark */}
        <div className="login-logo-mark">✦</div>

        <h1>Project Tracker</h1>
        <p className="subtitle">Choose your role to continue</p>

        {/* Role cards */}
        <div className="role-cards">
          <div
            className={`role-card ${selected === 'student' ? 'active' : ''}`}
            onClick={() => setSelected('student')}
          >
            <div className="role-icon">🎓</div>
            <div className="role-title">Student</div>
            <div className="role-desc">Create & manage projects</div>
          </div>

          <div
            className={`role-card ${selected === 'guide' ? 'active' : ''}`}
            onClick={() => setSelected('guide')}
          >
            <div className="role-icon">📋</div>
            <div className="role-title">Guide</div>
            <div className="role-desc">Review & approve projects</div>
          </div>
        </div>

        <button
          className="btn btn-primary btn-block"
          onClick={handleLogin}
          disabled={!selected}
        >
          Continue
        </button>

        <div className="demo-note">Demo mode · No authentication required</div>
      </div>
    </div>
  );
};

export default Login;