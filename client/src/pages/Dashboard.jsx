import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import { projectAPI } from '../services/api';

const Dashboard = ({ userRole }) => {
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
      setError('Failed to fetch projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectAPI.deleteProject(id);
        setProjects(projects.filter(p => p._id !== id));
      } catch (err) {
        alert('Failed to delete project');
      }
    }
  };

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    if (filter === 'pending') return project.approvalStatus === 'Pending';
    if (filter === 'approved') return project.approvalStatus === 'Approved';
    return true;
  });

  return (
    <div>
      <Navbar userRole={userRole} />
      
      <div className="container">
        <div className="dashboard-header">
          <h1>Project Dashboard</h1>
          
          <div className="filter-buttons">
            <button 
              className={filter === 'all' ? 'btn btn-primary' : 'btn btn-outline'}
              onClick={() => setFilter('all')}
            >
              All ({projects.length})
            </button>
            <button 
              className={filter === 'pending' ? 'btn btn-primary' : 'btn btn-outline'}
              onClick={() => setFilter('pending')}
            >
              Pending ({projects.filter(p => p.approvalStatus === 'Pending').length})
            </button>
            <button 
              className={filter === 'approved' ? 'btn btn-primary' : 'btn btn-outline'}
              onClick={() => setFilter('approved')}
            >
              Approved ({projects.filter(p => p.approvalStatus === 'Approved').length})
            </button>
          </div>
        </div>

        {loading && <div className="loading">Loading projects...</div>}
        
        {error && <div className="error-message">{error}</div>}

        {!loading && filteredProjects.length === 0 && (
          <div className="empty-state">
            <p>No projects found.</p>
          </div>
        )}

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard 
              key={project._id} 
              project={project}
              onDelete={handleDelete}
              userRole={userRole}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;