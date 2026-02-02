import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import { projectAPI } from '../services/api';

const GuideApproval = ({ userRole }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [approvalStatus, setApprovalStatus] = useState('Approved');
  const [comments, setComments] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectAPI.getAllProjects();
      setProjects(response.data.filter(p => p.approvalStatus === 'Pending'));
    } catch (err) {
      alert('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (projectId) => {
    try {
      await projectAPI.updateApproval(projectId, {
        approvalStatus,
        guideComments: comments
      });
      alert('Project status updated successfully!');
      setSelectedProject(null);
      setComments('');
      fetchProjects();
    } catch (err) {
      alert('Failed to update approval status');
    }
  };

  return (
    <div>
      <Navbar userRole={userRole} />
      
      <div className="container">
        <h1>Pending Approvals</h1>

        {loading && <div className="loading">Loading...</div>}

        {!loading && projects.length === 0 && (
          <div className="empty-state">
            <p>No pending approvals</p>
          </div>
        )}

        <div className="approval-grid">
          {projects.map(project => (
            <div key={project._id} className="approval-card">
              <div className="card-header">
                <h3>{project.projectTitle}</h3>
                <StatusBadge status={project.phase} type="phase" />
              </div>

              <div className="card-body">
                <p><strong>Student:</strong> {project.studentName} ({project.studentId})</p>
                <p><strong>Branch:</strong> {project.branch}</p>
                <p>{project.description}</p>
              </div>

              <div className="card-footer">
                <button 
                  className="btn btn-primary"
                  onClick={() => setSelectedProject(project)}
                >
                  Review
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Review Project</h2>
              <p><strong>{selectedProject.projectTitle}</strong></p>

              <div className="form-group">
                <label>Decision</label>
                <select
                  value={approvalStatus}
                  onChange={(e) => setApprovalStatus(e.target.value)}
                  className="form-control"
                >
                  <option value="Approved">Approve</option>
                  <option value="Rejected">Reject</option>
                </select>
              </div>

              <div className="form-group">
                <label>Comments (Optional)</label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="form-control"
                  rows="3"
                  maxLength="200"
                  placeholder="Add feedback for student"
                />
              </div>

              <div className="form-actions">
                <button 
                  className="btn btn-outline"
                  onClick={() => {
                    setSelectedProject(null);
                    setComments('');
                  }}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={() => handleApprove(selectedProject._id)}
                >
                  Submit Decision
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuideApproval;