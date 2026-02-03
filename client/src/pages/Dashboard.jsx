import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import { projectAPI } from '../services/api';

const Dashboard = ({ userRole, setUserRole }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectAPI.getAllProjects();
      setProjects(response.data);
      setError(null);
    } catch (err) {
      setError('Could not fetch projects. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await projectAPI.deleteProject(id);
      setProjects(prev => prev.filter(p => p._id !== id));
    } catch {
      alert('Failed to delete project');
    }
  };

  // ── derived counts ──
  const total       = projects.length;
  const pending     = projects.filter(p => p.approvalStatus === 'Pending').length;
  const approved    = projects.filter(p => p.approvalStatus === 'Approved').length;
  const completed   = projects.filter(p => p.phase === 'Completed').length;

  // ── filter logic ──
  const filtered = projects.filter(p => {
    if (filter === 'pending')  return p.approvalStatus === 'Pending';
    if (filter === 'approved') return p.approvalStatus === 'Approved';
    if (filter === 'completed') return p.phase === 'Completed';
    return true;
  });

  return (
    <div>
      <Navbar userRole={userRole} setUserRole={setUserRole} />

      <div className="container">

        {/* ── Stats row ── */}
        <div className="stats-grid">
          <div className="stat-card purple">
            <div className="stat-value">{total}</div>
            <div className="stat-label">Total Projects</div>
          </div>
          <div className="stat-card pink">
            <div className="stat-value">{pending}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card blue">
            <div className="stat-value">{approved}</div>
            <div className="stat-label">Approved</div>
          </div>
          <div className="stat-card green">
            <div className="stat-value">{completed}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        {/* ── Header row ── */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Projects</h1>

          <div className="filter-buttons">
            {['all','pending','approved','completed'].map(f => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* ── States ── */}
        {error && <div className="error-message">{error}</div>}

        {loading && <div className="loading">Loading</div>}

        {!loading && filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">✦</div>
            <p>No projects found</p>
            {userRole === 'student' && (
              <button className="btn btn-primary" onClick={() => window.location.href = '/add-project'}>
                Create a Project
              </button>
            )}
          </div>
        )}

        {/* ── Cards grid ── */}
        {!loading && (
          <div className="projects-grid">
            {filtered.map(project => (
              <ProjectCard
                key={project._id}
                project={project}
                onDelete={handleDelete}
                userRole={userRole}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;