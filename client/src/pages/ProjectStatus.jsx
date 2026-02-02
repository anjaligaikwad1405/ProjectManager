import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import { projectAPI } from '../services/api';

const ProjectStatus = ({ userRole }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newPhase, setNewPhase] = useState('');

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const response = await projectAPI.getProject(id);
      setProject(response.data);
      setNewPhase(response.data.phase);
    } catch (err) {
      alert('Failed to fetch project details');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePhase = async () => {
    try {
      setUpdating(true);
      await projectAPI.updatePhase(id, newPhase);
      alert('Phase updated successfully!');
      fetchProject();
    } catch (err) {
      alert('Failed to update phase');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!project) return <div className="error-message">Project not found</div>;

  return (
    <div>
      <Navbar userRole={userRole} />
      
      <div className="container">
        <div className="detail-container">
          <div className="detail-header">
            <h1>{project.projectTitle}</h1>
            <div>
              <StatusBadge status={project.phase} type="phase" />
              <StatusBadge status={project.approvalStatus} type="approval" />
            </div>
          </div>

          <div className="detail-section">
            <h3>Student Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Student ID:</span>
                <span className="value">{project.studentId}</span>
              </div>
              <div className="info-item">
                <span className="label">Name:</span>
                <span className="value">{project.studentName}</span>
              </div>
              <div className="info-item">
                <span className="label">Branch:</span>
                <span className="value">{project.branch}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Project Details</h3>
            <p>{project.description}</p>
          </div>

          {project.guideComments && (
            <div className="detail-section guide-section">
              <h3>Guide Comments</h3>
              <p>{project.guideComments}</p>
            </div>
          )}

          {userRole === 'student' && project.approvalStatus !== 'Rejected' && (
            <div className="detail-section">
              <h3>Update Project Phase</h3>
              <div className="phase-update">
                <select
                  value={newPhase}
                  onChange={(e) => setNewPhase(e.target.value)}
                  className="form-control"
                >
                  <option value="Design">Design</option>
                  <option value="Development">Development</option>
                  <option value="Testing">Testing</option>
                  <option value="Completed">Completed</option>
                </select>
                <button 
                  className="btn btn-primary"
                  onClick={handleUpdatePhase}
                  disabled={updating || newPhase === project.phase}
                >
                  {updating ? 'Updating...' : 'Update Phase'}
                </button>
              </div>
            </div>
          )}

          <div className="form-actions">
            <button 
              className="btn btn-outline"
              onClick={() => navigate('/dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectStatus;